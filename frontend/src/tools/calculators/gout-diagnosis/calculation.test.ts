import assert from 'node:assert/strict';
import {
  calculateGoutDiagnosis,
  classifyGoutScore,
  computeBreakdown,
  femaleAllNoFixture,
  formatClinicalScore,
  maleAllYesFixture,
  sumBreakdown,
} from './calculation';
import type { GoutDiagnosisInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

const zero = calculateGoutDiagnosis(femaleAllNoFixture());
assert.ok(zero);
assert.equal(zero.score, 0);
assert.equal(zero.band, 'unlikely');
assert.equal(zero.cohortPrevalencePercent, 2.2);
assert.equal(formatClinicalScore(0), '0');

const max = calculateGoutDiagnosis(maleAllYesFixture());
assert.ok(max);
assert.equal(max.score, 13);
assert.equal(max.band, 'veryLikely');
assert.equal(max.cohortPrevalencePercent, 80.4);

assert.equal(classifyGoutScore(4), 'unlikely');
assert.equal(classifyGoutScore(4.5), 'intermediate');
assert.equal(classifyGoutScore(7.5), 'intermediate');
assert.equal(classifyGoutScore(8), 'veryLikely');
assert.equal(classifyGoutScore(12.5), 'veryLikely');

const onsetOnly: GoutDiagnosisInput = {
  ...femaleAllNoFixture(),
  onsetWithinOneDay: 'yes',
};
const onsetResult = calculateGoutDiagnosis(onsetOnly);
assert.ok(onsetResult);
assert.equal(onsetResult.score, 0.5);
assert.equal(onsetResult.formattedScore, '0.5');
assert.equal(onsetResult.band, 'unlikely');

const atFour: GoutDiagnosisInput = {
  sex: 'male',
  previousArthritisAttack: 'yes',
  onsetWithinOneDay: 'no',
  jointRedness: 'no',
  firstMtpInvolved: 'no',
  hypertensionOrCvd: 'no',
  serumUricAcidAboveThreshold: 'no',
};
const four = calculateGoutDiagnosis(atFour);
assert.ok(four);
assert.equal(four.score, 4);
assert.equal(four.band, 'unlikely');

const justAboveFour: GoutDiagnosisInput = {
  ...atFour,
  onsetWithinOneDay: 'yes',
};
const fourFive = calculateGoutDiagnosis(justAboveFour);
assert.ok(fourFive);
assert.equal(fourFive.score, 4.5);
assert.equal(fourFive.band, 'intermediate');

const sevenFive: GoutDiagnosisInput = {
  sex: 'male',
  previousArthritisAttack: 'no',
  onsetWithinOneDay: 'yes',
  jointRedness: 'yes',
  firstMtpInvolved: 'yes',
  hypertensionOrCvd: 'yes',
  serumUricAcidAboveThreshold: 'no',
};
const mid = calculateGoutDiagnosis(sevenFive);
assert.ok(mid);
assert.equal(mid.score, 7.5);
assert.equal(mid.band, 'intermediate');

const atEight: GoutDiagnosisInput = {
  sex: 'male',
  previousArthritisAttack: 'yes',
  onsetWithinOneDay: 'no',
  jointRedness: 'no',
  firstMtpInvolved: 'yes',
  hypertensionOrCvd: 'yes',
  serumUricAcidAboveThreshold: 'no',
};
const eight = calculateGoutDiagnosis(atEight);
assert.ok(eight);
assert.equal(eight.score, 8);
assert.equal(eight.band, 'veryLikely');

const weights = computeBreakdown(maleAllYesFixture());
assert.equal(weights.sex, 2);
assert.equal(weights.previousArthritisAttack, 2);
assert.equal(weights.onsetWithinOneDay, 0.5);
assert.equal(weights.jointRedness, 1);
assert.equal(weights.firstMtpInvolved, 2.5);
assert.equal(weights.hypertensionOrCvd, 1.5);
assert.equal(weights.serumUricAcidAboveThreshold, 3.5);
assert.equal(sumBreakdown(weights), 13);

const femaleMaleDiff: GoutDiagnosisInput = {
  ...femaleAllNoFixture(),
  sex: 'male',
};
const maleNo = calculateGoutDiagnosis(femaleMaleDiff);
assert.ok(maleNo);
assert.equal(maleNo.score, 2);
assert.equal(maleNo.band, 'unlikely');

assert.equal(calculateGoutDiagnosis(createPartial()), null);

function createPartial(): GoutDiagnosisInput {
  return {
    sex: 'female',
    previousArthritisAttack: 'no',
    onsetWithinOneDay: '',
    jointRedness: '',
    firstMtpInvolved: '',
    hypertensionOrCvd: '',
    serumUricAcidAboveThreshold: '',
  };
}

{
  const example = calculateGoutDiagnosis({ ...WORKED_EXAMPLE.inputs });
  assert.ok(example);
  assert.equal(example.score, WORKED_EXAMPLE.outputs.score);
  assert.equal(example.formattedScore, WORKED_EXAMPLE.outputs.formattedScore);
  assert.equal(example.band, WORKED_EXAMPLE.outputs.band);
  assert.equal(example.bandLabel, WORKED_EXAMPLE.outputs.bandLabel);
  assert.ok(
    Math.abs(
      example.cohortPrevalencePercent -
        WORKED_EXAMPLE.outputs.cohortPrevalencePercent,
    ) < 1e-6,
  );
}

console.log('gout-diagnosis calculation.test.ts: ok');