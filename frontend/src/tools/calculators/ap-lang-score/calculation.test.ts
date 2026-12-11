/**
 * AP® Lang Score Calculator fixtures.
 * Run: npx tsx src/tools/calculators/ap-lang-score/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  buildApLangScoreResult,
  calculateCompositeScore,
  calculateFreeResponseTotal,
  convertCompositeToAPLangScore,
  validateArgumentScore,
  validateReadingScore,
  validateRhetoricalAnalysisScore,
  validateSynthesisScore,
} from './calculation';
import { COMPOSITE_MAX, FRQ_MAX, MC_MAX } from './types';
import { evaluateApLangScore } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(validateReadingScore(0), true);
assert.equal(validateReadingScore(45), true);
assert.equal(validateReadingScore(-1), false);
assert.equal(validateReadingScore(46), false);
assert.equal(validateReadingScore(1.5), false);

assert.equal(validateSynthesisScore(6), true);
assert.equal(validateSynthesisScore(7), false);
assert.equal(validateRhetoricalAnalysisScore(0), true);
assert.equal(validateRhetoricalAnalysisScore(7), false);
assert.equal(validateArgumentScore(6), true);
assert.equal(validateArgumentScore(-1), false);

assert.equal(MC_MAX, 45);
assert.equal(FRQ_MAX, 18);
assert.equal(COMPOSITE_MAX, 100);

assert.equal(calculateFreeResponseTotal(6, 6, 6), 18);
assert.equal(calculateFreeResponseTotal(0, 0, 0), 0);

// Perfect: 45 + 18×(55/18) = 45 + 55 = 100
{
  const w = calculateCompositeScore(45, 18);
  assert.equal(w.composite, 100);
  assert.equal(w.mcWeighted, 45);
  assert.equal(w.frqWeighted, 55);
}

{
  const w = calculateCompositeScore(0, 0);
  assert.equal(w.composite, 0);
}

// 30 MC + 12 FRQ → 30 + 36.667 → 67
{
  const w = calculateCompositeScore(30, 12);
  assert.equal(w.mcWeighted, 30);
  assert.equal(w.composite, 67);
}

assert.equal(convertCompositeToAPLangScore(100), 5);
assert.equal(convertCompositeToAPLangScore(75), 5);
assert.equal(convertCompositeToAPLangScore(74), 4);
assert.equal(convertCompositeToAPLangScore(65), 4);
assert.equal(convertCompositeToAPLangScore(64), 3);
assert.equal(convertCompositeToAPLangScore(53), 3);
assert.equal(convertCompositeToAPLangScore(52), 2);
assert.equal(convertCompositeToAPLangScore(35), 2);
assert.equal(convertCompositeToAPLangScore(34), 1);
assert.equal(convertCompositeToAPLangScore(0), 1);
assert.equal(convertCompositeToAPLangScore(-1), null);
assert.equal(convertCompositeToAPLangScore(101), null);

{
  const r = buildApLangScoreResult({
    reading: 45,
    synthesis: 6,
    rhetorical: 6,
    argument: 6,
  });
  assert.ok(r);
  assert.equal(r!.composite, 100);
  assert.equal(r!.apScore, 5);
  assert.equal(r!.frqTotal, 18);
}

{
  // 36 MC + 4+4+4 = 12 FRQ → 36 + 36.667 → 73 → AP 4
  const r = buildApLangScoreResult({
    reading: 36,
    synthesis: 4,
    rhetorical: 4,
    argument: 4,
  });
  assert.ok(r);
  assert.equal(r!.frqTotal, 12);
  assert.equal(r!.composite, 73);
  assert.equal(r!.apScore, 4);
}

{
  const incomplete = evaluateApLangScore({
    reading: '30',
    synthesis: '4',
    rhetorical: '',
    argument: '4',
  });
  assert.equal(incomplete.result, null);
  assert.equal(incomplete.incomplete, true);
}

{
  const bad = evaluateApLangScore({
    reading: '46',
    synthesis: '0',
    rhetorical: '0',
    argument: '0',
  });
  assert.ok(bad.errors.reading);
  assert.equal(bad.result, null);
}

{
  const example = buildApLangScoreResult({ ...WORKED_EXAMPLE.inputs });
  assert.ok(example);
  assert.equal(example.reading, WORKED_EXAMPLE.outputs.reading);
  assert.equal(example.synthesis, WORKED_EXAMPLE.outputs.synthesis);
  assert.equal(example.rhetorical, WORKED_EXAMPLE.outputs.rhetorical);
  assert.equal(example.argument, WORKED_EXAMPLE.outputs.argument);
  assert.equal(example.frqTotal, WORKED_EXAMPLE.outputs.frqTotal);
  assert.equal(example.mcWeighted, WORKED_EXAMPLE.outputs.mcWeighted);
  assert.equal(example.frqWeighted, WORKED_EXAMPLE.outputs.frqWeighted);
  assert.equal(example.composite, WORKED_EXAMPLE.outputs.composite);
  assert.equal(example.apScore, WORKED_EXAMPLE.outputs.apScore);
  assert.equal(example.qualification, WORKED_EXAMPLE.outputs.qualification);
  assert.equal(example.summaryText, WORKED_EXAMPLE.outputs.summaryText);
}

console.log('ap-lang-score calculation.test.ts: all fixtures passed');
