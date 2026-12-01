import assert from 'node:assert/strict';
import { calculatePackYears } from './calculation';

assert.equal(calculatePackYears(10, 20, 20).packYears, 10);
assert.equal(calculatePackYears(0, 20, 20).packYears, 0);
assert.equal(calculatePackYears(10, 0.5, 20).packYears, 0.25);

console.log('pack-year calculation.test.ts: ok');
