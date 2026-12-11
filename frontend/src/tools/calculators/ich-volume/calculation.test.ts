/**
 * ICH Volume — assert-based engine check.
 * Run: npx tsx src/tools/calculators/ich-volume/calculation.test.ts
 */
import assert from 'node:assert/strict';
import { calculateIchVolume, weightedSliceSum } from './calculation';
import { validateIchVolumeInput } from './validation';
import { createExampleInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

{
  const r = calculateIchVolume({
    lengthCm: 4,
    widthCm: 3,
    sliceThicknessMm: 5,
    shape: 'ellipsoid',
    numberOfSlices: 10,
    slicesGe75: null,
    slices25to75: null,
    slicesLt25: null,
    usedWeightedSlices: false,
  });
  assert.equal(r.volumeMl, 30);
  assert.equal(r.divisor, 2);
}

{
  const r = calculateIchVolume({
    lengthCm: 4,
    widthCm: 3,
    sliceThicknessMm: 5,
    shape: 'irregular',
    numberOfSlices: 10,
    slicesGe75: null,
    slices25to75: null,
    slicesLt25: null,
    usedWeightedSlices: false,
  });
  assert.equal(r.volumeMl, 20);
}

assert.equal(weightedSliceSum(3, 2, 1), 4);

{
  const r = calculateIchVolume({
    lengthCm: 4,
    widthCm: 3,
    sliceThicknessMm: 5,
    shape: 'ellipsoid',
    numberOfSlices: null,
    slicesGe75: 10,
    slices25to75: 0,
    slicesLt25: 0,
    usedWeightedSlices: true,
  });
  assert.equal(r.volumeMl, 30);
}

{
  const v = validateIchVolumeInput(createExampleInput());
  assert.ok(v.isValid && v.result?.volumeMl === 30);
}

{
  const v = validateIchVolumeInput({
    ...createExampleInput(),
    slicesGe75: '8',
    slices25to75: '2',
    slicesLt25: '0',
    numberOfSlices: '9',
  });
  assert.ok(!v.isValid && v.errors.numberOfSlices);
}

{
  const example = calculateIchVolume({ ...WORKED_EXAMPLE.inputs });
  assert.equal(example.volumeMl, WORKED_EXAMPLE.outputs.volumeMl);
  assert.equal(
    example.formattedVolumeMl,
    WORKED_EXAMPLE.outputs.formattedVolumeMl,
  );
  assert.ok(Math.abs(example.cCm - WORKED_EXAMPLE.outputs.cCm) < 1e-6);
  assert.equal(
    example.weightedSliceCount,
    WORKED_EXAMPLE.outputs.weightedSliceCount,
  );
  assert.equal(
    example.usedWeightedSlices,
    WORKED_EXAMPLE.outputs.usedWeightedSlices,
  );
  assert.equal(example.divisor, WORKED_EXAMPLE.outputs.divisor);
  assert.equal(example.formulaLabel, WORKED_EXAMPLE.outputs.formulaLabel);
  assert.equal(example.explanation, WORKED_EXAMPLE.outputs.explanation);
}

console.log('ich-volume calculation.test.ts: ok');
