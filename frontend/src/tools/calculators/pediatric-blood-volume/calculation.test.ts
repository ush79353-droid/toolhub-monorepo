import assert from 'node:assert/strict';
import {
  AGE_GROUP_FACTORS,
  calculatePediatricBloodVolume,
  lbToKg,
} from './calculation';
import { validatePediatricBloodVolumeInput } from './validation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(AGE_GROUP_FACTORS.premature.mlPerKg, 100);
assert.equal(AGE_GROUP_FACTORS.infant_lt_3mo.mlPerKg, 85);
assert.equal(AGE_GROUP_FACTORS.child_gt_3mo.mlPerKg, 75);
assert.equal(AGE_GROUP_FACTORS.adolescent_male.mlPerKg, 70);
assert.equal(AGE_GROUP_FACTORS.adolescent_female.mlPerKg, 65);

assert.equal(calculatePediatricBloodVolume(10, 'child_gt_3mo').volumeMl, 750);
assert.equal(calculatePediatricBloodVolume(10, 'premature').volumeMl, 1000);
assert.equal(
  calculatePediatricBloodVolume(20, 'child_gt_3mo').volumeMl,
  1500,
); // doubled weight

const sixteenLb = lbToKg(16);
const faq = calculatePediatricBloodVolume(sixteenLb, 'child_gt_3mo');
assert.ok(Math.abs(faq.volumeMl - 544) < 1);

assert.equal(createDefaultInput().ageGroup, 'child_gt_3mo');
assert.equal(
  validatePediatricBloodVolumeInput(createDefaultInput()).result,
  null,
);

const switched = validatePediatricBloodVolumeInput({
  weightRaw: '10',
  weightUnit: 'kg',
  ageGroup: 'adolescent_male',
});
assert.equal(switched.result?.volumeMl, 700);

{
  const example = calculatePediatricBloodVolume(
    WORKED_EXAMPLE.inputs.weightKg,
    WORKED_EXAMPLE.inputs.ageGroup,
  );
  assert.equal(example.volumeMl, WORKED_EXAMPLE.outputs.volumeMl);
  assert.equal(example.mlPerKg, WORKED_EXAMPLE.outputs.mlPerKg);
  assert.equal(example.ageGroupLabel, WORKED_EXAMPLE.outputs.ageGroupLabel);
}

console.log('pediatric-blood-volume calculation.test.ts: ok');
