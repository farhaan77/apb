import assert from 'node:assert/strict';
import { remainingTime } from '../src/lib/countdown.ts';
const opening=Date.parse('2027-02-06T09:00:00+05:30');
assert.equal(new Date(opening).toISOString(),'2027-02-06T03:30:00.000Z');
assert.deepEqual(remainingTime(opening-90061000,opening),{ values:[1,1,1,1], expired:false });
assert.deepEqual(remainingTime(opening-1000,opening),{ values:[0,0,0,1], expired:false });
assert.deepEqual(remainingTime(opening,opening),{ values:[0,0,0,0], expired:true });
assert.deepEqual(remainingTime(opening+86400000,opening),{ values:[0,0,0,0], expired:true });
console.log('PASS: IST conversion, day/hour/minute rollover, last second, opening instant and expired state.');
