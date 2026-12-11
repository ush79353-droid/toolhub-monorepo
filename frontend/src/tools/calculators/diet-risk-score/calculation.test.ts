/**
 * Run: npx tsx calculation.test.ts
 */
import assert from 'node:assert/strict';
import {
  calculateDietRiskScore,
  formatResultSummary,
  maximumDrsTotal,
  minimumDrsTotal,
  scoreForItem,
} from './calculation';
import { createDefaultInput } from './types';
import { validateDietRiskScoreInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function check(cond: unknown, msg: string): asserts cond {
  if (!cond) throw new Error(msg);
}

{
  const r = calculateDietRiskScore(createDefaultInput());
  check(!r.complete, 'all null incomplete');
  check(r.totalScore === null, 'no score when incomplete');
}

{
  const input = {
    fast_food: 'never' as const,
    breads: 'never' as const,
    snacks: 'never' as const,
    processed_meats: 'never' as const,
    sweet_drinks: 'never' as const,
    nuts: 'daily' as const,
    fish: 'daily' as const,
    vegetables: 'daily' as const,
    fruit: 'daily' as const,
  };
  const r = calculateDietRiskScore(input);
  check(r.totalScore === minimumDrsTotal(), 'published min profile');
  check(r.riskBand === 'low', 'min is low risk');
}

{
  const input = {
    fast_food: 'daily' as const,
    breads: 'daily' as const,
    snacks: 'daily' as const,
    processed_meats: 'daily' as const,
    sweet_drinks: 'daily' as const,
    nuts: 'never' as const,
    fish: 'never' as const,
    vegetables: 'never' as const,
    fruit: 'never' as const,
  };
  const r = calculateDietRiskScore(input);
  check(r.totalScore === maximumDrsTotal(), 'published max profile');
  check(r.riskBand === 'high', 'max is high risk');
}

check(scoreForItem('vegetables', 'daily') === 0, 'daily veg 0 risk pts');
check(scoreForItem('fruit', 'never') === 3, 'never fruit 3 risk pts');
check(scoreForItem('processed_meats', 'once_week') === 3, 'processed meat any freq except never = 3');

{
  const v = validateDietRiskScoreInput({
    ...createDefaultInput(),
    fast_food: 'daily',
  });
  check(v.errors.form, 'one answered still incomplete');
}

check(formatResultSummary('Diet Risk Score Calculator', createDefaultInput(), null, '') === '', 'empty when incomplete');

{
  const actual = calculateDietRiskScore(WORKED_EXAMPLE.inputs);
  assert.equal(actual.totalScore, WORKED_EXAMPLE.outputs.totalScore);
  assert.equal(actual.formattedScore, WORKED_EXAMPLE.outputs.formattedScore);
  assert.equal(actual.riskBand, WORKED_EXAMPLE.outputs.riskBand);
  assert.equal(actual.riskLabel, WORKED_EXAMPLE.outputs.riskLabel);
  assert.equal(actual.complete, WORKED_EXAMPLE.outputs.complete);
  assert.equal(actual.statusHeadline, WORKED_EXAMPLE.outputs.statusHeadline);
  assert.equal(actual.statusDetail, WORKED_EXAMPLE.outputs.statusDetail);
}

console.log('diet-risk-score calculation.test.ts: ok');
