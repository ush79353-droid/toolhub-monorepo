import assert from 'node:assert/strict';
import {
  calculateTidalVolume,
  chulaEttDepthCm,
  heightToCm,
  idealBodyWeightKg,
} from './calculation';
import { createDefaultInput, createExampleInput } from './types';
import { validateTidalVolumeInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(heightToCm(1.67, 'm'), 167);
assert.ok(Math.abs(heightToCm(65.748, 'in') - 167) < 0.05);

assert.equal(chulaEttDepthCm(167), 20.7);

const ibw = idealBodyWeightKg(167, 'female');
assert.ok(Math.abs(ibw - 58.73) < 0.05);

const blank = calculateTidalVolume(createDefaultInput());
assert.equal(blank.vtMinMl, null);
assert.equal(blank.ettDepthCm, null);

const example = calculateTidalVolume(createExampleInput());
assert.ok(example.ibwKg != null && Math.abs(example.ibwKg - 58.73) < 0.05);
assert.ok(example.vtMinMl != null && Math.abs(example.vtMinMl - 6 * 58.73) < 0.5);
assert.ok(example.vtMaxMl != null && Math.abs(example.vtMaxMl - 8 * 58.73) < 0.5);
assert.equal(example.ettDepthCm, 20.7);

const male = calculateTidalVolume({
  ...createExampleInput(),
  sex: 'male',
});
assert.ok(male.ibwKg != null && Math.abs(male.ibwKg - 63.23) < 0.05);

const invalid = validateTidalVolumeInput({
  ...createDefaultInput(),
  height: 50,
  heightUnit: 'cm',
});
assert.ok(invalid.errors.height);
assert.equal(invalid.result, null);

{
  const example = calculateTidalVolume(WORKED_EXAMPLE.inputs);
  assert.equal(example.heightCm, WORKED_EXAMPLE.outputs.heightCm);
  assert.ok(Math.abs((example.ibwKg ?? NaN) - WORKED_EXAMPLE.outputs.ibwKg) < 1e-6);
  assert.ok(Math.abs((example.vtMinMl ?? NaN) - WORKED_EXAMPLE.outputs.vtMinMl) < 1e-6);
  assert.ok(Math.abs((example.vtMaxMl ?? NaN) - WORKED_EXAMPLE.outputs.vtMaxMl) < 1e-6);
  assert.equal(example.ettDepthCm, WORKED_EXAMPLE.outputs.ettDepthCm);
  assert.equal(example.formattedIbw, WORKED_EXAMPLE.outputs.formattedIbw);
  assert.equal(example.formattedVtMin, WORKED_EXAMPLE.outputs.formattedVtMin);
  assert.equal(example.formattedVtMax, WORKED_EXAMPLE.outputs.formattedVtMax);
  assert.equal(example.formattedEttDepth, WORKED_EXAMPLE.outputs.formattedEttDepth);
}

console.log('tidal-volume calculation.test.ts: ok');
