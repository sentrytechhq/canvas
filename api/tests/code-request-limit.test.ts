import {expect,it} from 'vitest';
import {codeRequestLimit,recoveryRequestPolicy} from '../src/core/code-request-limit';
it('separates login from other email-code budgets',()=>{
 expect(codeRequestLimit('login')).toBe(10);
 for(const purpose of ['registration','recovery','email_change','password_change']) expect(codeRequestLimit(purpose)).toBe(3);
 expect(recoveryRequestPolicy('tester@example.test')).toEqual({accountLimit:3,ipLimit:5,ipBucket:'recovery'});
});
