import { expect, it } from 'vitest';
import {codeRequestLimit,recoveryRequestPolicy} from '../src/core/code-request-limit';
it('uses ordinary limits even with the old development settings',()=>{
 const env={NODE_ENV:'development',CANVAS_DEV_CODE_LIMIT_ENABLED:'true',CANVAS_DEV_CODE_TEST_EMAILS:'tester@example.test'};
 expect(codeRequestLimit('tester@example.test',env)).toBe(3);
 expect(recoveryRequestPolicy('tester@example.test',env)).toEqual({accountLimit:3,ipLimit:5,ipBucket:'recovery'});
});
