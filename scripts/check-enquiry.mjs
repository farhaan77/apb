import assert from 'node:assert/strict';
import { validateEnquiry } from '../src/lib/enquiry.ts';
assert.deepEqual(Object.keys(validateEnquiry({})),['name','company','email','interest','consent']);
const valid={name:'Sample Designer',company:'Example Studio',email:'demo@example.com',interest:'Company team',consent:'on'};
assert.deepEqual(validateEnquiry(valid),{});
assert.deepEqual(validateEnquiry({...valid,name:'  ',company:' ',email:'broken',phone:'abc'}),{
  name:'Enter your name (at least 2 characters).',company:'Enter your company or studio name.',email:'Enter a valid email address.',phone:'Enter 7–15 digits or leave this optional field empty.'
});
assert.deepEqual(validateEnquiry({...valid,name:'अनन्या',phone:'+91 (90000) 12345'}),{});
assert.deepEqual(validateEnquiry({...valid,phone:''}),{});
assert.ok(validateEnquiry({...valid,phone:'12345'}).phone);
assert.ok(validateEnquiry({...valid,phone:'1234567890123456'}).phone);
console.log('PASS: required fields, blank text, malformed email, optional phone, international phone and non-Latin names.');
