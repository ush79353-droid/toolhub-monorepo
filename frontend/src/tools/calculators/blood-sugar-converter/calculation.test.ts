import assert from 'node:assert/strict';
import { fromMgDl, MGDL_PER_MMOLL, toMgDl } from './calculation';
import { validateBloodSugarInput } from './validation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(MGDL_PER_MMOLL, 18.018);
const mg = toMgDl(5.55, 'mmol/L');
assert.ok(Math.abs(mg - 5.55 * 18.018) < 1e-9);
assert.ok(Math.abs(fromMgDl(100, 'mmol/L') - 100 / 18.018) < 1e-9);
// ≈ 5.55 mmol/L for 100 mg/dL
assert.ok(Math.abs(fromMgDl(100, 'mmol/L') - 5.55) < 0.01);

const forward = validateBloodSugarInput({
  ...createDefaultInput(),
  glucoseValue: '5.55',
  glucoseUnit: 'mmol/L',
  convertedUnit: 'mg/dL',
  driver: 'glucose',
});
assert.equal(forward.isValid, true);
assert.ok(forward.result);
assert.ok(Math.abs(forward.result!.glucoseMgDl - 5.55 * 18.018) < 1e-9);

const reverse = validateBloodSugarInput({
  ...createDefaultInput(),
  convertedValue: '100',
  convertedUnit: 'mg/dL',
  glucoseUnit: 'mmol/L',
  driver: 'converted',
});
assert.equal(reverse.isValid, true);
assert.ok(reverse.synced.glucoseValue);

const blank = validateBloodSugarInput(createDefaultInput());
assert.equal(blank.result, null);

const neg = validateBloodSugarInput({
  ...createDefaultInput(),
  glucoseValue: '-1',
  driver: 'glucose',
});
assert.equal(neg.isValid, false);

{
  const worked = toMgDl(
    WORKED_EXAMPLE.inputs.value,
    WORKED_EXAMPLE.inputs.unit,
  );
  assert.ok(Math.abs(worked - WORKED_EXAMPLE.outputs.mgDl) < 1e-6);
}

console.log('blood-sugar-converter calculation.test.ts: ok');
