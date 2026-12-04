import {afterEach, beforeEach, expect, it, vi} from 'vitest';
const mocks = vi.hoisted(() => ({send:vi.fn(),create:vi.fn()}));
vi.mock('nodemailer',()=>({default:{createTransport:mocks.create}}));
import {emailConfigured,sendVerificationEmail} from '../src/services/email';
import {issue} from '../src/services/challenges';
beforeEach(()=>{
  for(const key of ['BREVO_API_KEY','BREVO_SENDER_EMAIL','BREVO_SENDER_NAME','GMAIL_USER','GMAIL_APP_PASSWORD']) vi.stubEnv(key,'');
  vi.stubEnv('BREVO_API_KEY','test-api-key');vi.stubEnv('BREVO_SENDER_EMAIL','sender@example.invalid');
  mocks.create.mockReturnValue({sendMail:mocks.send});
});
afterEach(()=>{vi.unstubAllEnvs();vi.unstubAllGlobals();vi.clearAllMocks();});
it('sends HTTPS request with existing OTP text and provider credentials',async()=>{
  const fetch=vi.fn().mockResolvedValue(new Response(JSON.stringify({messageId:'receipt'}),{status:201}));vi.stubGlobal('fetch',fetch);
  await sendVerificationEmail('buyer@example.invalid','123456');
  const [url,options]=fetch.mock.calls[0];expect(url).toBe('https://api.brevo.com/v3/smtp/email');
  expect(options.headers['api-key']).toBe('test-api-key');
  expect(JSON.parse(options.body)).toMatchObject({sender:{email:'sender@example.invalid',name:'CANVAS'},to:[{email:'buyer@example.invalid'}],textContent:'Your Canvas code is 123456. It expires in five minutes.'});
  expect(options.signal).toBeInstanceOf(AbortSignal);expect(mocks.create).not.toHaveBeenCalled();
});
it.each([401,403,429,500])('fails closed on HTTP %s without SMTP fallback',async status=>{
  vi.stubEnv('GMAIL_USER','local');vi.stubEnv('GMAIL_APP_PASSWORD','local-password');
  vi.stubGlobal('fetch',vi.fn().mockResolvedValue(new Response('provider-sensitive-details',{status})));
  await expect(sendVerificationEmail('buyer@example.invalid','123456')).rejects.toMatchObject({code:'MAIL_UNAVAILABLE'});
  expect(mocks.create).not.toHaveBeenCalled();
});
it('rejects incomplete Brevo settings even when Gmail exists',async()=>{
  vi.stubEnv('BREVO_API_KEY','');vi.stubEnv('GMAIL_USER','local');vi.stubEnv('GMAIL_APP_PASSWORD','local-password');
  expect(emailConfigured()).toBe(false);
  await expect(sendVerificationEmail('buyer@example.invalid','123456')).rejects.toMatchObject({code:'MAIL_UNAVAILABLE'});
  expect(mocks.create).not.toHaveBeenCalled();
});
it('handles network timeout and missing receipt as unavailable',async()=>{
  vi.stubGlobal('fetch',vi.fn().mockRejectedValue(new DOMException('timeout','TimeoutError')));
  await expect(sendVerificationEmail('buyer@example.invalid','123456')).rejects.toMatchObject({code:'MAIL_UNAVAILABLE'});
  vi.stubGlobal('fetch',vi.fn().mockResolvedValue(new Response('{}',{status:201})));
  await expect(sendVerificationEmail('buyer@example.invalid','123456')).rejects.toMatchObject({code:'MAIL_UNAVAILABLE'});
});
it('keeps Gmail transport available for existing local configuration',async()=>{
  vi.stubEnv('BREVO_API_KEY','');vi.stubEnv('BREVO_SENDER_EMAIL','');vi.stubEnv('GMAIL_USER','sender@example.invalid');vi.stubEnv('GMAIL_APP_PASSWORD','local-password');
  mocks.send.mockResolvedValue({accepted:['buyer@example.invalid']});expect(emailConfigured()).toBe(true);
  await sendVerificationEmail('buyer@example.invalid','123456');expect(mocks.send).toHaveBeenCalledOnce();
});
it('does not mark a challenge delivered after provider rejection',async()=>{
  vi.stubEnv('CANVAS_CODE_SECRET','test-only-secret-with-at-least-32-bytes');
  vi.stubGlobal('fetch',vi.fn().mockResolvedValue(new Response('{}',{status:403})));
  const query=vi.fn(async()=>({rows:[{sends:0,recent:false,cooling:false}]}));
  const pool={query,connect:async()=>({query,release:vi.fn()})};
  await expect(issue(pool as any,'user','session','login','buyer@example.invalid')).rejects.toMatchObject({code:'MAIL_UNAVAILABLE'});
  expect(query.mock.calls.some(([sql]:any)=>sql.includes('set delivered_at'))).toBe(false);
});
