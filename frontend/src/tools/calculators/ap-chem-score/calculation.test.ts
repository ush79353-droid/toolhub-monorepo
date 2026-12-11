/**
 * AP® Chem Score Calculator fixtures.
 * Run: npx tsx src/tools/calculators/ap-chem-score/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  buildApChemScoreResult,
  calculateFreeResponseTotal,
  calculateWeightedComposite,
  convertCompositeToAPChemScore,
  validateLongQuestionScore,
  validateMultipleChoiceScore,
  validateShortQuestionScore,
} from './calculation';
import { COMPOSITE_MAX, FRQ_MAX, MC_MAX } from './types';
import { evaluateApChemScore } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(validateMultipleChoiceScore(0), true);
assert.equal(validateMultipleChoiceScore(60), true);
assert.equal(validateMultipleChoiceScore(-1), false);
assert.equal(validateMultipleChoiceScore(61), false);
assert.equal(validateMultipleChoiceScore(1.5), false);

assert.equal(validateLongQuestionScore(10), true);
assert.equal(validateLongQuestionScore(11), false);
assert.equal(validateShortQuestionScore(4), true);
assert.equal(validateShortQuestionScore(5), false);

assert.equal(MC_MAX, 60);
assert.equal(FRQ_MAX, 46);
assert.equal(COMPOSITE_MAX, 100);

assert.equal(calculateFreeResponseTotal(10, 10, 10, 4, 4, 4, 4), 46);
assert.equal(calculateFreeResponseTotal(0, 0, 0, 0, 0, 0, 0), 0);

// Perfect: 60×50/60 + 46×50/46 = 50 + 50 = 100
{
  const w = calculateWeightedComposite(60, 46);
  assert.equal(w.composite, 100);
  assert.equal(w.mcWeighted, 50);
  assert.equal(w.frqWeighted, 50);
}

{
  const w = calculateWeightedComposite(0, 0);
  assert.equal(w.composite, 0);
}

// 42 MC + 26 FRQ → 35 + ~28.26 = 63.26 → 63
{
  const w = calculateWeightedComposite(42, 26);
  assert.equal(Math.round(w.mcWeighted * 100) / 100, 35);
  assert.equal(w.composite, 63);
}

assert.equal(convertCompositeToAPChemScore(100), 5);
assert.equal(convertCompositeToAPChemScore(72), 5);
assert.equal(convertCompositeToAPChemScore(71), 4);
assert.equal(convertCompositeToAPChemScore(58), 4);
assert.equal(convertCompositeToAPChemScore(57), 3);
assert.equal(convertCompositeToAPChemScore(42), 3);
assert.equal(convertCompositeToAPChemScore(41), 2);
assert.equal(convertCompositeToAPChemScore(27), 2);
assert.equal(convertCompositeToAPChemScore(26), 1);
assert.equal(convertCompositeToAPChemScore(0), 1);
assert.equal(convertCompositeToAPChemScore(-1), null);
assert.equal(convertCompositeToAPChemScore(101), null);

{
  const r = buildApChemScoreResult({
    multipleChoice: 60,
    lq1: 10,
    lq2: 10,
    lq3: 10,
    sq1: 4,
    sq2: 4,
    sq3: 4,
    sq4: 4,
  });
  assert.ok(r);
  assert.equal(r!.composite, 100);
  assert.equal(r!.apScore, 5);
  assert.equal(r!.frqTotal, 46);
}

{
  // 50 MC + LQ 7+6+6 + SQ 3+2+3+2 = 50 + 29 FRQ
  // MC 41.667 + FRQ 31.522 → 73.19 → 73 → AP 5
  const r = buildApChemScoreResult({
    multipleChoice: 50,
    lq1: 7,
    lq2: 6,
    lq3: 6,
    sq1: 3,
    sq2: 2,
    sq3: 3,
    sq4: 2,
  });
  assert.ok(r);
  assert.equal(r!.frqTotal, 29);
  assert.equal(r!.composite, 73);
  assert.equal(r!.apScore, 5);
}

{
  const incomplete = evaluateApChemScore({
    multipleChoice: '40',
    lq1: '6',
    lq2: '',
    lq3: '5',
    sq1: '2',
    sq2: '2',
    sq3: '2',
    sq4: '2',
  });
  assert.equal(incomplete.result, null);
  assert.equal(incomplete.incomplete, true);
}

{
  const bad = evaluateApChemScore({
    multipleChoice: '61',
    lq1: '0',
    lq2: '0',
    lq3: '0',
    sq1: '0',
    sq2: '0',
    sq3: '0',
    sq4: '0',
  });
  assert.ok(bad.errors.multipleChoice);
  assert.equal(bad.result, null);
}

{
  const example = buildApChemScoreResult({ ...WORKED_EXAMPLE.inputs });
  assert.ok(example);
  assert.equal(example.multipleChoice, WORKED_EXAMPLE.outputs.multipleChoice);
  assert.equal(example.lq1, WORKED_EXAMPLE.outputs.lq1);
  assert.equal(example.lq2, WORKED_EXAMPLE.outputs.lq2);
  assert.equal(example.lq3, WORKED_EXAMPLE.outputs.lq3);
  assert.equal(example.sq1, WORKED_EXAMPLE.outputs.sq1);
  assert.equal(example.sq2, WORKED_EXAMPLE.outputs.sq2);
  assert.equal(example.sq3, WORKED_EXAMPLE.outputs.sq3);
  assert.equal(example.sq4, WORKED_EXAMPLE.outputs.sq4);
  assert.equal(example.frqTotal, WORKED_EXAMPLE.outputs.frqTotal);
  assert.equal(example.mcWeighted, WORKED_EXAMPLE.outputs.mcWeighted);
  assert.equal(example.frqWeighted, WORKED_EXAMPLE.outputs.frqWeighted);
  assert.equal(example.composite, WORKED_EXAMPLE.outputs.composite);
  assert.equal(example.apScore, WORKED_EXAMPLE.outputs.apScore);
  assert.equal(example.qualification, WORKED_EXAMPLE.outputs.qualification);
  assert.equal(example.summaryText, WORKED_EXAMPLE.outputs.summaryText);
}

console.log('ap-chem-score calculation.test.ts: all fixtures passed');
