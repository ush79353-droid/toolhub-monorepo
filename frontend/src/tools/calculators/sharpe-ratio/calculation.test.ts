import assert from 'node:assert/strict';
import { calculateSharpeRatio } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

// Example: 12% return, 4% Rf, 8% σ → premium 8%, Sharpe 1.00
{
  const r = calculateSharpeRatio({
    investmentReturnPercent: 12,
    riskFreeReturnPercent: 4,
    standardDeviationPercent: 8,
  });
  assert.ok(r);
  assert.equal(r.riskPremiumPercent, 8);
  assert.equal(r.sharpeRatio, 1);
  assert.equal(r.formattedSharpeRatio, '1');
}

// Negative Sharpe when return < Rf
{
  const r = calculateSharpeRatio({
    investmentReturnPercent: 2,
    riskFreeReturnPercent: 5,
    standardDeviationPercent: 10,
  });
  assert.ok(r);
  assert.equal(r.riskPremiumPercent, -3);
  assert.equal(r.sharpeRatio, -0.3);
}

// σ ≤ 0 rejected
assert.equal(
  calculateSharpeRatio({
    investmentReturnPercent: 12,
    riskFreeReturnPercent: 4,
    standardDeviationPercent: 0,
  }),
  null
);

{
  const example = calculateSharpeRatio({ ...WORKED_EXAMPLE.inputs });
  assert.ok(example);
  assert.equal(example.riskPremiumPercent, WORKED_EXAMPLE.outputs.riskPremiumPercent);
  assert.equal(example.sharpeRatio, WORKED_EXAMPLE.outputs.sharpeRatio);
  assert.equal(example.formattedRiskPremium, WORKED_EXAMPLE.outputs.formattedRiskPremium);
  assert.equal(example.formattedSharpeRatio, WORKED_EXAMPLE.outputs.formattedSharpeRatio);
}

console.log('sharpe-ratio calculation.test.ts: ok');
