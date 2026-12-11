/**
 * Self-check for GMAT score estimation.
 * Run: npx tsx --test src/tools/calculators/gmat-score/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  compareAttempts,
  estimateTotalLinear,
  findScoreCombinations,
  isValidSectionScore,
  isValidTotalScore,
  lookupTotalPercentile,
  PERCENTILE_DATASET,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateGmatScore, validateGmatScoreInputs } from './validation';

// Test 1 — Minimum
assert.equal(estimateTotalLinear(60, 60, 60), 205);

// Test 2 — Maximum
assert.equal(estimateTotalLinear(90, 90, 90), 805);

// Test 3 — Reference example 82/81/80 → 625
assert.equal(estimateTotalLinear(82, 81, 80), 625);

// Test 4 — Equal 80s → 605
assert.equal(estimateTotalLinear(80, 80, 80), 605);

// Test 5 — Invalid high
{
  const input = createEmptyInput();
  input.quant = '95';
  assert.equal(validateGmatScoreInputs(input).ok, false);
}

// Test 6 — Invalid low
{
  const input = createEmptyInput();
  input.verbal = '55';
  assert.equal(validateGmatScoreInputs(input).ok, false);
}

// Test 7 — Decimal
{
  const input = createEmptyInput();
  input.dataInsights = '82.5';
  assert.equal(validateGmatScoreInputs(input).ok, false);
}

// Test 8 — Missing
{
  const input = createEmptyInput();
  input.quant = '';
  const { ok, errors } = validateGmatScoreInputs(input);
  assert.equal(ok, false);
  assert.ok(errors.quant);
  assert.equal(evaluateGmatScore(input).result, null);
}

// Test 9 — Valid totals end in 5 / step 10
assert.ok(isValidTotalScore(205));
assert.ok(isValidTotalScore(625));
assert.ok(isValidTotalScore(805));
assert.equal(isValidTotalScore(630), false);
assert.equal(isValidTotalScore(900), false);
assert.equal(estimateTotalLinear(82, 81, 80) % 10, 5);

// Test 10 — Score comparison
{
  const c = compareAttempts(80, 80, 80, 85, 82, 83);
  assert.equal(c.a.estimated, 605);
  assert.equal(c.b.estimated, estimateTotalLinear(85, 82, 83));
  assert.equal(c.deltaQuant, 5);
  assert.equal(c.deltaVerbal, 2);
  assert.equal(c.deltaData, 3);
  assert.equal(c.deltaTotal, c.b.estimated - c.a.estimated);
}

// Test 11 — Target gap 625 → 705 = 80
{
  const input = createEmptyInput();
  input.quant = '82';
  input.verbal = '81';
  input.dataInsights = '80';
  input.showTarget = true;
  input.targetTotal = '705';
  const { result } = evaluateGmatScore(input);
  assert.ok(result);
  assert.equal(result!.estimatedTotal, 625);
  assert.equal(result!.scoreGap, 80);
}

// Test 12 — Combinations in range
{
  const combos = findScoreCombinations(605, 60, 60, 60);
  assert.ok(combos.length > 0);
  for (const c of combos) {
    assert.ok(isValidSectionScore(c.quant));
    assert.ok(isValidSectionScore(c.verbal));
    assert.ok(isValidSectionScore(c.dataInsights));
    assert.equal(c.estimatedTotal, 605);
  }
}

// Test 13 — Percentiles from official dataset only
assert.ok(PERCENTILE_DATASET.published.includes('2026'));
assert.equal(lookupTotalPercentile(625), 78.2);
assert.equal(lookupTotalPercentile(605), 69.4);
assert.equal(lookupTotalPercentile(805), 100.0);
assert.equal(lookupTotalPercentile(630), null); // invalid total
assert.equal(lookupTotalPercentile(999), null);

// Test 14 — Official score not overwritten
{
  const input = createEmptyInput();
  input.mode = 'official';
  input.quant = '82';
  input.verbal = '81';
  input.dataInsights = '80';
  input.officialTotal = '655';
  const { result } = evaluateGmatScore(input);
  assert.ok(result);
  assert.equal(result!.isOfficialReported, true);
  assert.equal(result!.displayedTotal, 655);
  assert.equal(result!.estimatedTotal, 625); // still computed, not displayed as official
}

// Test 15 — Reset defaults
{
  const d = createEmptyInput(new Date('2026-11-30T12:00:00'));
  assert.equal(d.quant, '82');
  assert.equal(d.verbal, '81');
  assert.equal(d.dataInsights, '80');
  assert.equal(d.mode, 'estimate');
}

// Fixture evaluate
{
  const { result, errors } = evaluateGmatScore(createEmptyInput());
  assert.equal(Object.keys(errors).length, 0);
  assert.ok(result);
  assert.equal(result!.estimatedTotal, 625);
  assert.equal(result!.averageSection, (82 + 81 + 80) / 3);
}

import { WORKED_EXAMPLE } from './worked-example';

assert.equal(
  estimateTotalLinear(
    WORKED_EXAMPLE.inputs.quant,
    WORKED_EXAMPLE.inputs.verbal,
    WORKED_EXAMPLE.inputs.dataInsights,
  ),
  WORKED_EXAMPLE.outputs.estimatedTotal,
);
assert.ok(
  Math.abs(
    (lookupTotalPercentile(WORKED_EXAMPLE.outputs.estimatedTotal) ?? NaN) -
      WORKED_EXAMPLE.outputs.percentile,
  ) < 1e-6,
);

console.log('gmat-score calculation.test.ts: ok');
