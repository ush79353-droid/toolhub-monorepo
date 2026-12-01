import assert from 'node:assert/strict';
import { applyEfficacy, calculateVaccineEfficacy } from './calculation';
import { createDefaultInput, VACCINE_BRANDS } from './types';

const r = calculateVaccineEfficacy(createDefaultInput());
assert.ok(r);
assert.equal(r.beforeVaccination, 100);
assert.equal(r.afterVaccination, 8);
assert.equal(r.peopleSaved, 92);
assert.equal(r.efficacyPercent, 92);

assert.deepEqual(applyEfficacy(100, 0), { after: 100, saved: 0 });
assert.deepEqual(applyEfficacy(100, 1), { after: 0, saved: 100 });

assert.ok(VACCINE_BRANDS.some((b) => b.id === 'pfizer' && b.efficacy === 0.92));

assert.equal(
  calculateVaccineEfficacy({ ...createDefaultInput(), populationRaw: '-1' }),
  null,
);

console.log('vaccine-efficacy calculation.test.ts: ok');
