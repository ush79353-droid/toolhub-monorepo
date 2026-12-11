import assert from 'node:assert/strict';
import { calculateContributionMargin } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

{
  const r = calculateContributionMargin({ ...WORKED_EXAMPLE.inputs });
  assert.ok(r);
  assert.equal(r.contributionMargin, WORKED_EXAMPLE.outputs.contributionMargin);
  assert.equal(
    r.contributionMarginRatioPercent,
    WORKED_EXAMPLE.outputs.contributionMarginRatioPercent,
  );
  assert.equal(r.profitGenerated, WORKED_EXAMPLE.outputs.profitGenerated);
}

console.log('contribution-margin/calculation.test.ts: ok');
