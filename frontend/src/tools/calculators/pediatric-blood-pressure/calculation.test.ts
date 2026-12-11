import assert from 'node:assert/strict';
import {
  ADOLESCENT_AGE_MONTHS,
  ageToMonths,
  calculatePediatricBloodPressure,
  inchesToCm,
  nearestHeightBin,
} from './calculation';
import { validatePediatricBloodPressureInput } from './validation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(ageToMonths(120, 'mos'), 120);
assert.equal(ageToMonths(10, 'years'), 120);
assert.ok(Math.abs(inchesToCm(55) - 139.7) < 0.01);
assert.equal(nearestHeightBin(48), 50);
assert.equal(nearestHeightBin(8), 10);
assert.equal(nearestHeightBin(3), 5);
assert.equal(nearestHeightBin(96), 95);

// Exact table age: 10y boy ~140 cm → nearest height column 50th (mega-calc example).
const boy10 = calculatePediatricBloodPressure({
  ageMonths: 120,
  sex: 'male',
  heightCm: 140,
  systolic: 115,
  diastolic: 75,
});
assert.equal(boy10.heightBin, 50);
assert.ok(boy10.systolic.p90 >= 110 && boy10.systolic.p90 <= 114);
assert.ok(boy10.systolic.p95 >= 114 && boy10.systolic.p95 <= 118);
assert.ok(boy10.diastolic.p90 >= 72 && boy10.diastolic.p90 <= 76);
assert.ok(boy10.systolic.percentile > 50);
assert.equal(boy10.classificationMethod, 'percentile');

// Boundary age 12 months exact row.
const infantBoundary = calculatePediatricBloodPressure({
  ageMonths: 12,
  sex: 'female',
  heightCm: 74,
  systolic: 90,
  diastolic: 50,
});
assert.ok(infantBoundary.systolic.percentile >= 0);
assert.ok(infantBoundary.systolic.percentile <= 100);

// Adolescent absolute rules (≥13 y).
assert.equal(ADOLESCENT_AGE_MONTHS, 156);
const teen = calculatePediatricBloodPressure({
  ageMonths: 156,
  sex: 'male',
  heightCm: 165,
  systolic: 125,
  diastolic: 75,
});
assert.equal(teen.classificationMethod, 'absolute');
assert.equal(teen.overallCategory, 'elevated');

const teenStage2 = calculatePediatricBloodPressure({
  ageMonths: 168,
  sex: 'female',
  heightCm: 160,
  systolic: 142,
  diastolic: 70,
});
assert.equal(teenStage2.overallCategory, 'stage2');

// Validation: blank → no result; out-of-range infant; SBP/DBP pairing.
assert.equal(validatePediatricBloodPressureInput(createDefaultInput()).result, null);

const infant = validatePediatricBloodPressureInput({
  ...createDefaultInput(),
  ageRaw: '6',
  ageUnit: 'mos',
  sex: 'male',
  heightRaw: '65',
  systolicRaw: '80',
  diastolicRaw: '45',
});
assert.equal(infant.result, null);
assert.match(infant.errors.ageRaw ?? '', /12 months/i);

const swapped = validatePediatricBloodPressureInput({
  ...createDefaultInput(),
  ageRaw: '10',
  ageUnit: 'years',
  sex: 'female',
  heightRaw: '140',
  systolicRaw: '70',
  diastolicRaw: '90',
});
assert.equal(swapped.result, null);
assert.ok(swapped.errors.systolicRaw);

const ok = validatePediatricBloodPressureInput({
  ...createDefaultInput(),
  ageRaw: '10',
  ageUnit: 'years',
  sex: 'male',
  heightRaw: '140',
  systolicRaw: '115',
  diastolicRaw: '75',
});
assert.ok(ok.result);
assert.equal(Object.keys(ok.errors).length, 0);

{
  const example = calculatePediatricBloodPressure({
    ageMonths: WORKED_EXAMPLE.inputs.ageMonths,
    sex: WORKED_EXAMPLE.inputs.sex,
    heightCm: WORKED_EXAMPLE.inputs.heightCm,
    systolic: WORKED_EXAMPLE.inputs.systolic,
    diastolic: WORKED_EXAMPLE.inputs.diastolic,
  });
  assert.equal(example.heightBin, WORKED_EXAMPLE.outputs.heightBin);
  assert.ok(
    Math.abs(example.heightPercentile - WORKED_EXAMPLE.outputs.heightPercentile) < 1e-6,
  );
  assert.ok(
    Math.abs(example.systolic.percentile - WORKED_EXAMPLE.outputs.systolicPercentile) < 1e-6,
  );
  assert.ok(
    Math.abs(example.diastolic.percentile - WORKED_EXAMPLE.outputs.diastolicPercentile) < 1e-6,
  );
  assert.equal(example.overallCategory, WORKED_EXAMPLE.outputs.overallCategory);
  assert.equal(
    example.classificationMethod,
    WORKED_EXAMPLE.outputs.classificationMethod,
  );
}

console.log('pediatric-blood-pressure calculation.test.ts: ok');
