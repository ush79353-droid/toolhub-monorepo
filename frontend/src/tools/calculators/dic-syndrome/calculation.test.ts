/**
 * Run: npx tsx calculation.test.ts
 */
import assert from 'node:assert/strict';
import {
  calculateDicSyndrome,
  computeIsthDicScore,
  formatResultSummary,
  OVERT_DIC_THRESHOLD,
} from './calculation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

function check(cond: unknown, msg: string): asserts cond {
  if (!cond) throw new Error(msg);
}

{
  const r = calculateDicSyndrome(createDefaultInput());
  check(r.score === 0, 'screenshot defaults score 0');
  check(!r.meetsOvertThreshold, 'score 0 not overt');
}

{
  const score = computeIsthDicScore({
    platelets: 'lt50',
    fibrinMarkers: 'strong_increase',
    ptProlongation: 'gt6',
    fibrinogen: 'lt1',
  });
  check(score === 2 + 3 + 2 + 1, 'max component sum 8');
}

{
  const r = calculateDicSyndrome({
    platelets: '50to100',
    fibrinMarkers: 'moderate_increase',
    ptProlongation: '3to6',
    fibrinogen: 'lt1',
  });
  check(r.score === 5, '1+2+1+1 = 5 overt');
  check(r.meetsOvertThreshold, 'meets threshold at 5');
  check(r.score >= OVERT_DIC_THRESHOLD, 'threshold constant');
}

{
  check(formatResultSummary('DIC Syndrome Calculator', createDefaultInput(), null, '') === '', 'null result');
  const r = calculateDicSyndrome(createDefaultInput());
  const summary = formatResultSummary(
    'DIC Syndrome Calculator',
    createDefaultInput(),
    r,
    'https://example.com/tools/dic-syndrome-calculator',
  );
  check(summary.startsWith('DIC Syndrome Calculator | Omega Calculators'), 'summary title');
  check(summary.includes('Result: 0'), 'summary score');
}

{
  const actual = calculateDicSyndrome(WORKED_EXAMPLE.inputs);
  assert.equal(actual.score, WORKED_EXAMPLE.outputs.score);
  assert.equal(actual.formattedScore, WORKED_EXAMPLE.outputs.formattedScore);
  assert.equal(
    actual.meetsOvertThreshold,
    WORKED_EXAMPLE.outputs.meetsOvertThreshold
  );
  assert.equal(actual.statusHeadline, WORKED_EXAMPLE.outputs.statusHeadline);
  assert.equal(actual.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}

console.log('dic-syndrome calculation.test.ts: ok');
