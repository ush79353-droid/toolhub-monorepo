import assert from 'node:assert/strict';
import { calculateShockIndex, meanArterialPressure } from './calculation';
import { validateShockIndexInput } from './validation';
import { createDefaultInput } from './types';

assert.equal(meanArterialPressure(100, 70), 80);

const fix = calculateShockIndex({
  hr: 100,
  sbp: 100,
  dbp: 70,
  ageYears: null,
});
assert.equal(fix.si, 1);
assert.equal(fix.map, 80);
assert.equal(fix.msi, 1.25);

const basic = calculateShockIndex({
  hr: 100,
  sbp: 100,
  dbp: null,
  ageYears: null,
});
assert.equal(basic.si, 1);
assert.equal(basic.msi, null);

assert.equal(
  calculateShockIndex({ hr: 100, sbp: 100, dbp: null, ageYears: 40 }).ageSi,
  40,
);

assert.equal(validateShockIndexInput(createDefaultInput()).result, null);

const bad = validateShockIndexInput({
  ...createDefaultInput(),
  hrRaw: '80',
  sbpRaw: '0',
});
assert.equal(bad.result, null);

console.log('shock-index calculation.test.ts: ok');
