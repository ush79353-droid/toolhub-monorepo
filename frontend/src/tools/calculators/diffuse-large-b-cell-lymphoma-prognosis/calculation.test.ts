/**
 * Run: npx tsx calculation.test.ts
 */
import assert from 'node:assert/strict';
import {
  AGE_THRESHOLD_YEARS,
  calculateDlbclPrognosis,
  computeRipiScore,
  formatResultSummary,
} from './calculation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

function check(cond: unknown, msg: string): asserts cond {
  if (!cond) throw new Error(msg);
}

{
  const r = calculateDlbclPrognosis(createDefaultInput());
  check(r.score === 0, 'default favorable 0');
  check(r.fourYearOverallSurvivalPercent === 94, '0 pts OS 94');
  check(r.fourYearProgressionFreeSurvivalPercent === 94, '0 pts PFS 94');
}

{
  const r = calculateDlbclPrognosis({
    ...createDefaultInput(),
    ageYearsText: '45',
  });
  check(r.score === 0, 'age 45 low');
}

{
  const r = calculateDlbclPrognosis({
    ...createDefaultInput(),
    ageYearsText: '61',
  });
  check(r.score === 1, 'age 61 adds 1');
}

{
  const r = calculateDlbclPrognosis({
    ageYearsText: '61',
    stage: 'stage_3_4',
    extranodalSites: 'more_than_one',
    ldh: 'elevated',
    ecog: 'two_four',
  });
  check(r.score === 5, 'max score 5');
  check(r.fourYearOverallSurvivalPercent === 26, 'high risk OS');
}

check(computeRipiScore(60, createDefaultInput()) === 0, 'age 60 no point');
check(computeRipiScore(61, createDefaultInput()) === 1, 'age 61 point');
check(AGE_THRESHOLD_YEARS === 60, 'threshold 60');

check(
  formatResultSummary('DLBCL R-IPI', createDefaultInput(), null) === '',
  'null result summary empty',
);

{
  const r = calculateDlbclPrognosis(createDefaultInput());
  const summary = formatResultSummary('DLBCL R-IPI', createDefaultInput(), r);
  check(summary.includes('R-IPI total points: 0'), 'summary includes score');
  check(summary.includes('94%'), 'summary includes survival');
}

{
  const actual = calculateDlbclPrognosis(WORKED_EXAMPLE.inputs);
  assert.equal(actual.score, WORKED_EXAMPLE.outputs.score);
  assert.equal(actual.formattedScore, WORKED_EXAMPLE.outputs.formattedScore);
  assert.equal(actual.riskGroup, WORKED_EXAMPLE.outputs.riskGroup);
  assert.equal(actual.riskGroupLabel, WORKED_EXAMPLE.outputs.riskGroupLabel);
  assert.equal(
    actual.fourYearProgressionFreeSurvivalPercent,
    WORKED_EXAMPLE.outputs.fourYearProgressionFreeSurvivalPercent
  );
  assert.equal(
    actual.fourYearOverallSurvivalPercent,
    WORKED_EXAMPLE.outputs.fourYearOverallSurvivalPercent
  );
  assert.equal(actual.statusHeadline, WORKED_EXAMPLE.outputs.statusHeadline);
}

console.log('diffuse-large-b-cell-lymphoma-prognosis calculation.test.ts: ok');
