/**
 * Self-check for pool salt formulas.
 * Run: npx tsx --test src/tools/calculators/pool-salt/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  applySaltPurity,
  calculateCircularVolumeLiters,
  calculateExactBags,
  calculatePoolSalt,
  calculateRectangularVolumeLiters,
  calculateReplacementFraction,
  calculateSaltNeededKg,
  calculateWholeBagsToPurchase,
  convertVolumeToLiters,
  kgToLb,
  roundN,
} from './calculation';
import { validatePoolSaltInputs } from './validation';
import { createEmptyInput, L_PER_US_GAL } from './types';
import { WORKED_EXAMPLE } from './worked-example';

// Test 1 — Basic salt requirement
assert.equal(calculateSaltNeededKg(10000, 1000, 3200), 22);

// Test 2 — No salt needed
assert.equal(calculateSaltNeededKg(10000, 3200, 3200), 0);

// Test 3 — High salt
assert.equal(calculateSaltNeededKg(10000, 4000, 3200), 0);

// Test 4 — US gallon conversion
{
  const liters = convertVolumeToLiters(10000, 'gal-us');
  assert.equal(liters, 10000 * L_PER_US_GAL);
  const salt = calculateSaltNeededKg(liters, 0, 3200);
  assert.ok(Math.abs(salt - 121.133177) < 1e-5);
}

// Test 5 — kg to lb
assert.ok(Math.abs(kgToLb(25) - 55.115565546) < 1e-6);

// Test 6 — Salt bags
assert.equal(calculateExactBags(55, 25), 2.2);
assert.equal(calculateWholeBagsToPurchase(55, 25), 3);

// Test 7 — Invalid volume
{
  const input = createEmptyInput();
  input.volume = '-100';
  const { ok, errors } = validatePoolSaltInputs(input);
  assert.equal(ok, false);
  assert.ok(errors.volume);
}

// Test 8 — Invalid concentration
{
  const input = createEmptyInput();
  input.currentConc = '-100';
  const { ok, errors } = validatePoolSaltInputs(input);
  assert.equal(ok, false);
  assert.ok(errors.currentConc);
}

// Test 11 — Salt purity
assert.equal(applySaltPurity(99, 99), 100);

// Test 12 — High salt dilution
{
  const frac = calculateReplacementFraction(4000, 3200, 0);
  assert.equal(frac, 0.2);
}

// Test 13 — Rectangular pool volume
assert.equal(calculateRectangularVolumeLiters(10, 5, 2, 'm'), 100000);

// Test 14 — Circular pool volume
{
  const v = calculateCircularVolumeLiters(4, 2, 'm');
  assert.ok(Math.abs(v - 25132.7412287) < 0.01);
  assert.equal(roundN(v, 2), 25132.74);
}

{
  const example = calculatePoolSalt(WORKED_EXAMPLE.inputs);
  assert.equal(example.breakdown.pureSaltKg, WORKED_EXAMPLE.outputs.pureSaltKg);
  assert.equal(
    example.breakdown.productSaltKg,
    WORKED_EXAMPLE.outputs.productSaltKg,
  );
  assert.ok(
    Math.abs(example.breakdown.saltPounds - WORKED_EXAMPLE.outputs.saltPounds) <
      1e-6,
  );
  assert.ok(
    Math.abs(example.breakdown.exactBags - WORKED_EXAMPLE.outputs.exactBags) <
      1e-6,
  );
  assert.equal(
    example.breakdown.wholeBagsToPurchase,
    WORKED_EXAMPLE.outputs.wholeBagsToPurchase,
  );
  assert.equal(example.breakdown.status, WORKED_EXAMPLE.outputs.status);
  assert.equal(example.breakdown.deltaPpm, WORKED_EXAMPLE.outputs.deltaPpm);
}

console.log('pool-salt calculation.test.ts: ok');
