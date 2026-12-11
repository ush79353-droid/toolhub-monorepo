/**
 * Run: npx tsx src/tools/calculators/fetal-weight-percentile/calculation.test.ts
 */
import assert from 'node:assert/strict';
import {
  calculateFetalWeightPercentile,
  hadlockEfwGrams,
  shareFetalWeightPercentileText,
  thresholdsAtDay,
} from './calculation';
import { createExampleInput } from './types';
import { validateFetalWeightPercentileInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

const efw = hadlockEfwGrams({
  hcCm: 18,
  acCm: 15.4,
  bpdCm: 5.62,
  flCm: 3,
});
assert.ok(Math.abs(efw - 334.37) < 0.01);

const fixture = validateFetalWeightPercentileInput(createExampleInput());
assert.ok(fixture.isValid && fixture.result);
assert.ok(Math.abs(fixture.result!.efwGrams - 334.37) < 0.01);
assert.equal(fixture.result!.bandKind, 'between');
assert.equal(fixture.result!.lowerPercentile, 25);
assert.equal(fixture.result!.upperPercentile, 50);
assert.equal(fixture.result!.normalRange, true);

const t = thresholdsAtDay(20 * 7);
assert.ok(t && t[50] === 346);

const blank = validateFetalWeightPercentileInput({
  ...createExampleInput(),
  weeks: '',
  ac: '',
});
assert.ok(blank.incomplete);

const share = shareFetalWeightPercentileText(
  'https://example.com/tools/fetal-weight-percentile-calculator',
);
assert.ok(!share.includes('334'));

{
  const worked = calculateFetalWeightPercentile({ ...WORKED_EXAMPLE.inputs });
  assert.ok(worked);
  assert.ok(
    Math.abs(worked.efwGrams - WORKED_EXAMPLE.outputs.efwGrams) < 1e-6,
  );
  assert.equal(worked.efwDisplay, WORKED_EXAMPLE.outputs.efwDisplay);
  assert.equal(worked.gestationalDay, WORKED_EXAMPLE.outputs.gestationalDay);
  assert.equal(worked.bandKind, WORKED_EXAMPLE.outputs.bandKind);
  assert.equal(worked.lowerPercentile, WORKED_EXAMPLE.outputs.lowerPercentile);
  assert.equal(worked.upperPercentile, WORKED_EXAMPLE.outputs.upperPercentile);
  assert.equal(worked.headline, WORKED_EXAMPLE.outputs.headline);
  assert.equal(worked.normalRange, WORKED_EXAMPLE.outputs.normalRange);
  assert.equal(worked.normalRangeText, WORKED_EXAMPLE.outputs.normalRangeText);
}

console.log('fetal-weight-percentile calculation.test.ts: ok');
