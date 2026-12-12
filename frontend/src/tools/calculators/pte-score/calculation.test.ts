/**
 * PTE Score Calculator fixtures.
 * Run: npx tsx src/tools/calculators/pte-score/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  CEFR_ALIGNMENT,
  COMPARISON_TABLE_ROWS,
  IELTS_OVERALL_CONCORDANCE,
  buildPteScoreResult,
  formatResultSummary,
  getCEFRComparison,
  getIELTSComparison,
  getPTEBand,
  getTOEFLComparison,
  interpretPTEScore,
  parsePteScore,
  validatePTEScore,
} from './calculation';
import { createBlankInput, createDefaultInput } from './types';
import {
  clearPteScoreCalculator,
  evaluatePteScore,
  resetPTECalculator,
} from './validation';
import { WORKED_EXAMPLE } from './worked-example';

// TEST 1 — empty input
{
  const empty = evaluatePteScore({ score: '' });
  assert.equal(empty.result, null);
  assert.equal(empty.incomplete, true);
  assert.equal(Object.keys(empty.errors).length, 0);
}

// TEST 2 — minimum valid score 10
{
  const check = validatePTEScore('10');
  assert.equal(check.ok, true);
  assert.equal(check.value, 10);
  const result = buildPteScoreResult(10);
  assert.ok(result);
  assert.equal(result!.cefrLevel, 'A1 or below');
  assert.equal(result!.ieltsBand, null);
}

// TEST 3 — maximum valid score 90
{
  const check = validatePTEScore('90');
  assert.equal(check.ok, true);
  assert.equal(check.value, 90);
  const result = buildPteScoreResult(90);
  assert.ok(result);
  assert.equal(result!.cefrLevel, 'C2');
  assert.equal(result!.ieltsBand, 9.0);
}

// TEST 4 — below minimum
{
  const check = validatePTEScore('9');
  assert.equal(check.ok, false);
  assert.ok(check.error);
  const evaled = evaluatePteScore({ score: '9' });
  assert.equal(evaled.result, null);
  assert.ok(evaled.errors.score);
}

// TEST 5 — above maximum
{
  const check = validatePTEScore('91');
  assert.equal(check.ok, false);
  const evaled = evaluatePteScore({ score: '91' });
  assert.equal(evaled.result, null);
  assert.ok(evaled.errors.score);
}

// TEST 6 — decimal input
{
  assert.equal(parsePteScore('65.5'), 65.5);
  const result = buildPteScoreResult(65.5);
  assert.ok(result);
  assert.equal(result!.scoreDisplay, '65.5');
  assert.equal(result!.ieltsBand, 7.0);
  assert.equal(validatePTEScore('65.55').ok, false);
}

// TEST 7 — invalid input
{
  assert.equal(validatePTEScore('-5').ok, false);
  assert.equal(validatePTEScore('abc').ok, false);
  assert.equal(validatePTEScore('65.12').ok, false);
  assert.equal(parsePteScore(''), null);
}

// TEST 8 — score interpretation (65 → B2 / Upper Intermediate / IELTS 7.0)
{
  const result = buildPteScoreResult(65);
  assert.ok(result);
  assert.equal(result!.proficiencyLabel, 'Upper Intermediate');
  assert.equal(result!.cefrLevel, 'B2');
  assert.equal(result!.ieltsBand, 7.0);
  assert.ok(interpretPTEScore(65).includes('B2'));
  const band = getPTEBand(65);
  assert.ok(band);
  assert.equal(band!.toefl?.toeflMin, 87);
  assert.equal(band!.toefl?.toeflMax, 109);
}

// TEST 9 — comparison table matches source data
{
  for (const row of IELTS_OVERALL_CONCORDANCE) {
    const mid = (row.pteMin + row.pteMax) / 2;
    const ielts = getIELTSComparison(mid);
    assert.ok(ielts);
    assert.equal(ielts!.ieltsBand, row.ieltsBand);
  }

  assert.equal(getCEFRComparison(20)?.level, 'A1 or below');
  assert.equal(getCEFRComparison(35)?.level, 'A2');
  assert.equal(getCEFRComparison(50)?.level, 'B1');
  assert.equal(getCEFRComparison(70)?.level, 'B2');
  assert.equal(getCEFRComparison(80)?.level, 'C1');
  assert.equal(getCEFRComparison(88)?.level, 'C2');

  assert.equal(getTOEFLComparison(50)?.toeflMin, 57);
  assert.equal(getTOEFLComparison(70)?.toeflMin, 87);
  assert.equal(getTOEFLComparison(80)?.toeflMin, 110);
  assert.equal(getTOEFLComparison(20), null);
  assert.equal(getTOEFLComparison(88), null);

  assert.ok(COMPARISON_TABLE_ROWS.length >= 10);
  assert.equal(CEFR_ALIGNMENT.length, 6);

  // Spot-check table row for PTE 65
  const row65 = COMPARISON_TABLE_ROWS.find(
    (r) => 65 >= r.pteMin && 65 <= r.pteMax,
  );
  assert.ok(row65);
  assert.equal(row65!.ielts, '7.0');
  assert.equal(row65!.cefr, 'B2');
}

// TEST 10 — reset / clear
{
  const reset = resetPTECalculator();
  assert.deepEqual(reset, createDefaultInput());
  const cleared = clearPteScoreCalculator();
  assert.deepEqual(cleared, createBlankInput());
  assert.equal(evaluatePteScore(cleared).result, null);
}

// TEST 11 — share result content
{
  const result = buildPteScoreResult(75);
  assert.ok(result);
  const summary = formatResultSummary(result!, 'https://example.com/tools/pte');
  assert.ok(summary.includes('PTE'));
  assert.ok(summary.includes('75'));
  assert.ok(summary.includes('B2'));
  assert.ok(summary.includes('https://example.com/tools/pte'));
  assert.ok(result!.summaryText.includes('Upper Intermediate'));
}

{
  const example = buildPteScoreResult(WORKED_EXAMPLE.inputs.score);
  assert.ok(example);
  assert.equal(example.score, WORKED_EXAMPLE.outputs.score);
  assert.equal(example.scoreDisplay, WORKED_EXAMPLE.outputs.scoreDisplay);
  assert.equal(example.proficiencyLabel, WORKED_EXAMPLE.outputs.proficiencyLabel);
  assert.equal(example.cefrLevel, WORKED_EXAMPLE.outputs.cefrLevel);
  assert.equal(example.ieltsBand, WORKED_EXAMPLE.outputs.ieltsBand);
  assert.equal(example.ieltsDisplay, WORKED_EXAMPLE.outputs.ieltsDisplay);
  assert.equal(example.toeflMin, WORKED_EXAMPLE.outputs.toeflMin);
  assert.equal(example.toeflMax, WORKED_EXAMPLE.outputs.toeflMax);
  assert.equal(example.toeflDisplay, WORKED_EXAMPLE.outputs.toeflDisplay);
  assert.equal(example.summaryText, WORKED_EXAMPLE.outputs.summaryText);
}

console.log('pte-score calculation.test.ts: all tests passed');
