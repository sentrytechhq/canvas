import nodemailer from 'nodemailer';
import {ApiError} from '../core/errors';

let transport: ReturnType<typeof nodemailer.createTransport> | undefined;
// Any Brevo setting selects HTTPS exclusively; incomplete settings must not fall back to SMTP.
function usesBrevo() {
  return Boolean(process.env.BREVO_API_KEY || process.env.BREVO_SENDER_EMAIL || process.env.BREVO_SENDER_NAME);
}
export function emailConfigured(): boolean {
  return usesBrevo()
    ? Boolean(process.env.BREVO_API_KEY?.trim() && process.env.BREVO_SENDER_EMAIL?.trim())
    : Boolean(process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD);
}
export async function sendVerificationEmail(email: string, code: string): Promise<void> {
  await sendEmail(email, 'Canvas verification code', `Your Canvas code is ${code}. It expires in five minutes.`);
}
export async function sendEmailChangeNotice(email: string): Promise<void> {
  await sendEmail(email, 'Your Canvas email changed', 'The email address on your Canvas account has changed. Contact Canvas support if you did not request this.');
}
async function sendEmail(email: string, subject: string, text: string): Promise<void> {
  try {
    if (!emailConfigured()) throw new Error('Mail configuration missing.');
    if (usesBrevo()) {
      const response = await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: {'api-key': process.env.BREVO_API_KEY!.trim(), 'Content-Type': 'application/json', Accept: 'application/json'},
        body: JSON.stringify({sender: {email: process.env.BREVO_SENDER_EMAIL!.trim(), name: process.env.BREVO_SENDER_NAME?.trim() || 'CANVAS'}, to: [{email}], subject, textContent: text}),
        signal: AbortSignal.timeout(15000),
      });
      if (response.status !== 201) throw new Error('Provider rejected email.');
      const receipt = await response.json() as {messageId?: unknown};
      if (typeof receipt.messageId !== 'string' || !receipt.messageId.trim()) throw new Error('Missing provider receipt.');
    } else {
      transport ??= nodemailer.createTransport({pool: true, maxConnections: 2, maxMessages: 100, service: 'gmail', connectionTimeout: 15000, greetingTimeout: 15000, socketTimeout: 20000, auth: {user: process.env.GMAIL_USER, pass: process.env.GMAIL_APP_PASSWORD}});
      const sent = await transport.sendMail({from: process.env.GMAIL_USER, to: email, subject, text});
      if (!sent.accepted?.some((recipient: string | {address: string}) => (typeof recipient === 'string' ? recipient : recipient.address).toLowerCase() === email.toLowerCase())) throw new Error('Recipient rejected.');
    }
  } catch {
    // Never expose provider bodies, API keys or OTPs in errors/logs; never retry with SMTP.
    throw new ApiError(503, 'MAIL_UNAVAILABLE', 'Email could not be sent; no business access has been granted.');
  }
}
