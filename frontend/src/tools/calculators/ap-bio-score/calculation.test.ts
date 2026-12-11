/**
 * AP® Bio Score Calculator fixtures.
 * Run: npx tsx src/tools/calculators/ap-bio-score/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  buildApBioScoreResult,
  calculateFreeResponseTotal,
  calculateWeightedComposite,
  convertCompositeToAPScore,
  validateFreeResponseScore,
  validateMultipleChoiceScore,
} from './calculation';
import {
  COMPOSITE_MAX,
  FRQ_MAX,
  MC_MAX,
  Q1_MAX,
  Q2_MAX,
  Q3_MAX,
  Q4_MAX,
  Q5_MAX,
} from './types';
import { evaluateApBioScore } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(validateMultipleChoiceScore(0), true);
assert.equal(validateMultipleChoiceScore(60), true);
assert.equal(validateMultipleChoiceScore(-1), false);
assert.equal(validateMultipleChoiceScore(61), false);
assert.equal(validateMultipleChoiceScore(1.5), false);
assert.equal(validateMultipleChoiceScore(NaN), false);

assert.equal(validateFreeResponseScore(10, Q1_MAX), true);
assert.equal(validateFreeResponseScore(10, Q2_MAX), true);
assert.equal(validateFreeResponseScore(4, Q3_MAX), true);
assert.equal(validateFreeResponseScore(4, Q4_MAX), true);
assert.equal(validateFreeResponseScore(4, Q5_MAX), true);
assert.equal(validateFreeResponseScore(11, Q1_MAX), false);
assert.equal(validateFreeResponseScore(5, Q3_MAX), false);

assert.equal(MC_MAX, 60);
assert.equal(FRQ_MAX, 32);
assert.equal(COMPOSITE_MAX, 120);

assert.equal(calculateFreeResponseTotal(10, 10, 4, 4, 4), 32);
assert.equal(calculateFreeResponseTotal(0, 0, 0, 0, 0), 0);
assert.equal(calculateFreeResponseTotal(5, 5, 2, 2, 2), 16);

// Perfect: 60 + 32×(60/32) = 60 + 60 = 120
{
  const w = calculateWeightedComposite(60, 32);
  assert.equal(w.composite, 120);
  assert.equal(w.mcWeighted, 60);
  assert.equal(w.frqWeighted, 60);
}

// Zero
{
  const w = calculateWeightedComposite(0, 0);
  assert.equal(w.composite, 0);
}

// Half MC only → 30
{
  const w = calculateWeightedComposite(30, 0);
  assert.equal(w.composite, 30);
}

// FRQ half (16) → 30
{
  const w = calculateWeightedComposite(0, 16);
  assert.equal(w.composite, 30);
}

assert.equal(convertCompositeToAPScore(120), 5);
assert.equal(convertCompositeToAPScore(92), 5);
assert.equal(convertCompositeToAPScore(91), 4);
assert.equal(convertCompositeToAPScore(72), 4);
assert.equal(convertCompositeToAPScore(71), 3);
assert.equal(convertCompositeToAPScore(52), 3);
assert.equal(convertCompositeToAPScore(51), 2);
assert.equal(convertCompositeToAPScore(31), 2);
assert.equal(convertCompositeToAPScore(30), 1);
assert.equal(convertCompositeToAPScore(0), 1);
assert.equal(convertCompositeToAPScore(-1), null);
assert.equal(convertCompositeToAPScore(121), null);

{
  const r = buildApBioScoreResult({
    multipleChoice: 60,
    q1: 10,
    q2: 10,
    q3: 4,
    q4: 4,
    q5: 4,
  });
  assert.ok(r);
  assert.equal(r!.composite, 120);
  assert.equal(r!.apScore, 5);
  assert.equal(r!.frqTotal, 32);
}

{
  const r = buildApBioScoreResult({
    multipleChoice: 40,
    q1: 6,
    q2: 6,
    q3: 2,
    q4: 2,
    q5: 2,
  });
  assert.ok(r);
  // MC 40 + FRQ 18 × 1.875 = 40 + 33.75 = 73.75 → 74 → AP 4
  assert.equal(r!.frqTotal, 18);
  assert.equal(r!.composite, 74);
  assert.equal(r!.apScore, 4);
}

{
  const incomplete = evaluateApBioScore({
    multipleChoice: '40',
    q1: '6',
    q2: '',
    q3: '2',
    q4: '2',
    q5: '2',
  });
  assert.equal(incomplete.result, null);
  assert.equal(incomplete.incomplete, true);
}

{
  const bad = evaluateApBioScore({
    multipleChoice: '61',
    q1: '0',
    q2: '0',
    q3: '0',
    q4: '0',
    q5: '0',
  });
  assert.ok(bad.errors.multipleChoice);
  assert.equal(bad.result, null);
}

{
  const example = buildApBioScoreResult({ ...WORKED_EXAMPLE.inputs });
  assert.ok(example);
  assert.equal(example.multipleChoice, WORKED_EXAMPLE.outputs.multipleChoice);
  assert.equal(example.q1, WORKED_EXAMPLE.outputs.q1);
  assert.equal(example.q2, WORKED_EXAMPLE.outputs.q2);
  assert.equal(example.q3, WORKED_EXAMPLE.outputs.q3);
  assert.equal(example.q4, WORKED_EXAMPLE.outputs.q4);
  assert.equal(example.q5, WORKED_EXAMPLE.outputs.q5);
  assert.equal(example.frqTotal, WORKED_EXAMPLE.outputs.frqTotal);
  assert.equal(example.mcWeighted, WORKED_EXAMPLE.outputs.mcWeighted);
  assert.equal(example.frqWeighted, WORKED_EXAMPLE.outputs.frqWeighted);
  assert.equal(example.composite, WORKED_EXAMPLE.outputs.composite);
  assert.equal(example.apScore, WORKED_EXAMPLE.outputs.apScore);
  assert.equal(example.qualification, WORKED_EXAMPLE.outputs.qualification);
  assert.equal(example.summaryText, WORKED_EXAMPLE.outputs.summaryText);
}

console.log('ap-bio-score calculation.test.ts: all fixtures passed');
