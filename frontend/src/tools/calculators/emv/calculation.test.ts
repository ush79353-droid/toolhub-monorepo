import assert from 'node:assert/strict';
import {
  buildEmvResult,
  calculateRiskEmv,
  calculateTotalEmv,
  formatResultSummary,
} from './calculation';
import { createDefaultDraft } from './types';
import { resizeRisks, validateEmvDraft } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

// Reference: 10,000×30% + 5,000×20% = 4,000
{
  assert.equal(calculateRiskEmv(10_000, 30), 3_000);
  assert.equal(calculateRiskEmv(5_000, 20), 1_000);
  const risks = [
    { impact: 10_000, probability: 30, riskEmv: 3_000 },
    { impact: 5_000, probability: 20, riskEmv: 1_000 },
  ];
  assert.equal(calculateTotalEmv(risks), 4_000);
  const result = buildEmvResult(risks, 'PKR');
  assert.ok(result);
  assert.equal(result!.totalEmv, 4_000);
}

// Signed opportunity (negative impact)
{
  assert.equal(calculateRiskEmv(-8_000, 25), -2_000);
}

// Invalid probability
{
  assert.ok(Number.isNaN(calculateRiskEmv(100, -1)));
  assert.ok(Number.isNaN(calculateRiskEmv(100, 101)));
}

// Defaults: one blank risk
{
  const d = createDefaultDraft();
  assert.equal(d.riskCount, 1);
  assert.equal(d.risks.length, 1);
  assert.equal(d.risks[0].impact, '');
}

// Resize preserves prior risk
{
  const grown = resizeRisks(
    {
      riskCount: 1,
      risks: [{ impact: '100', probability: '10' }],
      currency: 'PKR',
    },
    2
  );
  assert.equal(grown.riskCount, 2);
  assert.equal(grown.risks[0].impact, '100');
  assert.equal(grown.risks[1].impact, '');
}

// Draft validation
{
  const v = validateEmvDraft({
    riskCount: 2,
    currency: 'PKR',
    risks: [
      { impact: '10000', probability: '30' },
      { impact: '5000', probability: '20' },
    ],
  });
  assert.equal(v.isValid, true);
  assert.equal(v.result!.totalEmv, 4_000);
}

// formatResultSummary
{
  assert.equal(formatResultSummary('EMV Calculator', null, 'https://example.com'), '');
  const result = buildEmvResult(
    [
      { impact: 10_000, probability: 30, riskEmv: 3_000 },
      { impact: 5_000, probability: 20, riskEmv: 1_000 },
    ],
    'PKR',
  );
  const summary = formatResultSummary('EMV Calculator', result, '/tools/emv-calculator');
  assert.equal(summary.split('\n')[0], 'EMV Calculator | Omega Calculators');
  assert.ok(summary.includes('EMV: PKR'));
}

// WORKED_EXAMPLE locked to engine output
{
  const result = buildEmvResult(
    WORKED_EXAMPLE.inputs.risks.map((r) => ({ ...r })),
    WORKED_EXAMPLE.inputs.currency,
  );
  assert.ok(result);
  assert.equal(result!.totalEmv, WORKED_EXAMPLE.outputs.totalEmv);
  assert.equal(result!.currency, WORKED_EXAMPLE.outputs.currency);
  assert.equal(result!.emvDisplay, WORKED_EXAMPLE.outputs.emvDisplay);
  assert.equal(result!.shareEmv, WORKED_EXAMPLE.outputs.shareEmv);
}

console.log('emv calculation.test.ts: ok');
