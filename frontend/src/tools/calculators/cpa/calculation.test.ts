import assert from 'node:assert/strict';
import {
  calculateCpa,
  calculateCpaResult,
  calculateTotalAdSpend,
  formatResultSummary,
} from './calculation';
import { createDefaultInput } from './types';
import { validateCpa } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

// Reference: 1,000 × 20 → 20,000; / 50 → 400
{
  assert.equal(calculateTotalAdSpend(1_000, 20), 20_000);
  assert.equal(calculateCpa(20_000, 50), 400);
  const result = calculateCpaResult({
    numberOfClicks: 1_000,
    averageCpc: 20,
    totalConversions: 50,
    currency: 'PKR',
  });
  assert.ok(result);
  assert.equal(result!.totalAdSpend, 20_000);
  assert.equal(result!.cpa, 400);
}

// Zero spend allowed; CPA still finite
{
  assert.equal(calculateTotalAdSpend(0, 20), 0);
  assert.equal(calculateCpa(0, 10), 0);
}

// Division by zero / negatives → NaN
{
  assert.ok(Number.isNaN(calculateCpa(100, 0)));
  assert.ok(Number.isNaN(calculateTotalAdSpend(-1, 10)));
  assert.ok(Number.isNaN(calculateTotalAdSpend(10, -1)));
}

// Blank defaults
{
  const d = createDefaultInput();
  assert.ok(Number.isNaN(d.numberOfClicks));
  assert.ok(Number.isNaN(d.averageCpc));
  assert.ok(Number.isNaN(d.totalConversions));
}

// Spend without conversions → CPA blank
{
  const v = validateCpa({
    numberOfClicks: 100,
    averageCpc: 2,
    totalConversions: Number.NaN,
    currency: 'PKR',
  });
  assert.equal(v.isValid, true);
  assert.ok(v.result);
  assert.equal(v.result!.totalAdSpend, 200);
  assert.equal(v.result!.cpa, null);
}

// Zero conversions rejected
{
  const v = validateCpa({
    numberOfClicks: 100,
    averageCpc: 2,
    totalConversions: 0,
    currency: 'PKR',
  });
  assert.equal(v.isValid, false);
  assert.ok(v.errors.totalConversions);
}

// Copy/share summary
{
  assert.equal(formatResultSummary('CPA Calculator', null), '');
  const r = calculateCpaResult({
    numberOfClicks: 1_000,
    averageCpc: 20,
    totalConversions: 50,
    currency: 'PKR',
  });
  const s = formatResultSummary('CPA Calculator', r!);
  assert.ok(s.includes('Number of clicks: 1000'));
  assert.ok(s.includes('CPA:'));
}

{
  const result = calculateCpaResult({ ...WORKED_EXAMPLE.inputs });
  assert.ok(result);
  assert.equal(result.totalAdSpend, WORKED_EXAMPLE.outputs.totalAdSpend);
  assert.equal(result.cpa, WORKED_EXAMPLE.outputs.cpa);
  assert.equal(result.adSpendDisplay, WORKED_EXAMPLE.outputs.adSpendDisplay);
  assert.equal(result.cpaDisplay, WORKED_EXAMPLE.outputs.cpaDisplay);
}

console.log('cpa calculation.test.ts: ok');
