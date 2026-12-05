import assert from 'node:assert/strict';
import { calculateWarsawMethod } from './calculation';
import { createDefaultInput } from './types';
import { validateWarsawMethodInput } from './validation';

// 20 g fat + 30 g protein = 180+120=300 kcal; CE=30; FPU=3; IC=10 → 3 U; over 5 h
const r = calculateWarsawMethod({
  fatGrams: 20,
  proteinGrams: 30,
  icRatio: 10,
});
assert.equal(r.totalCalories, 300);
assert.equal(r.carbEquivalentGrams, 30);
assert.equal(r.fpu, 3);
assert.equal(r.insulinUnits, 3);
assert.equal(r.extendedBolusLabel, 'Over 5 hours');

// 1.7 FPU → ceil to 2 → over 4 h
const frac = calculateWarsawMethod({
  fatGrams: 10,
  proteinGrams: 20,
  icRatio: 10,
});
assert.equal(frac.totalCalories, 170);
assert.equal(frac.fpu, 1.7);
assert.equal(frac.extendedBolusLabel, 'Over 4 hours');

// >4 FPU — no extrapolation
const big = calculateWarsawMethod({
  fatGrams: 100,
  proteinGrams: 100,
  icRatio: 10,
});
assert.ok(big.fpu > 4);
assert.equal(big.extendedBolusLabel, null);

assert.equal(validateWarsawMethodInput(createDefaultInput()).result, null);

const badIc = validateWarsawMethodInput({
  fatGrams: '10',
  proteinGrams: '10',
  icRatio: '0',
});
assert.equal(badIc.isValid, false);

const ok = validateWarsawMethodInput({
  fatGrams: '20',
  proteinGrams: '30',
  icRatio: '10',
});
assert.equal(ok.isValid, true);
assert.equal(ok.result!.insulinUnits, 3);

console.log('warsaw-method calculation.test.ts: ok');
