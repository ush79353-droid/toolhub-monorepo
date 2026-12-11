import assert from 'node:assert/strict';
import {
  calculateCostOfDoingBusiness,
  calculateCostPerBillableDay,
  formatResultSummary,
} from './calculation';
import { createDefaultInput } from './types';
import { validateCostOfDoingBusiness } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

// Reference: 1,200,000 / 240 → 5,000
{
  assert.equal(calculateCostPerBillableDay(1_200_000, 240), 5_000);
  const result = calculateCostOfDoingBusiness({
    totalAnnualCost: 1_200_000,
    billableDays: 240,
    currency: 'PKR',
  });
  assert.ok(result);
  assert.equal(result!.costPerBillableDay, 5_000);
  assert.equal(result!.costDisplay, '5,000.00');
}

// Zero / negative days → NaN
{
  assert.ok(Number.isNaN(calculateCostPerBillableDay(100, 0)));
  assert.ok(Number.isNaN(calculateCostPerBillableDay(100, -1)));
}

// Non-finite → NaN
{
  assert.ok(Number.isNaN(calculateCostPerBillableDay(Number.NaN, 10)));
  assert.ok(Number.isNaN(calculateCostPerBillableDay(10, Number.POSITIVE_INFINITY)));
}

// Defaults blank
{
  const d = createDefaultInput();
  assert.ok(Number.isNaN(d.totalAnnualCost));
  assert.ok(Number.isNaN(d.billableDays));
}

// Negative cost rejected
{
  const v = validateCostOfDoingBusiness({
    totalAnnualCost: -1,
    billableDays: 200,
    currency: 'PKR',
  });
  assert.equal(v.isValid, false);
  assert.ok(v.errors.totalAnnualCost);
}

// Zero days rejected
{
  const v = validateCostOfDoingBusiness({
    totalAnnualCost: 100,
    billableDays: 0,
    currency: 'PKR',
  });
  assert.equal(v.isValid, false);
  assert.ok(v.errors.billableDays);
}

// Summary text
{
  assert.equal(formatResultSummary('Cost of Doing Business Calculator', null, ''), '');
  const r = calculateCostOfDoingBusiness({
    totalAnnualCost: 1_200_000,
    billableDays: 240,
    currency: 'PKR',
  });
  const summary = formatResultSummary(
    'Cost of Doing Business Calculator',
    r,
    'https://example.com/tools/cost-of-doing-business',
  );
  assert.ok(summary.startsWith('Cost of Doing Business Calculator | Omega Calculators'));
  assert.match(summary, /Total annual cost: PKR/);
  assert.match(summary, /240 days/);
  assert.match(summary, /per billable day/);
}

{
  const result = calculateCostOfDoingBusiness({ ...WORKED_EXAMPLE.inputs });
  assert.ok(result);
  assert.equal(
    result.costPerBillableDay,
    WORKED_EXAMPLE.outputs.costPerBillableDay
  );
  assert.equal(result.costDisplay, WORKED_EXAMPLE.outputs.costDisplay);
  assert.equal(result.shareCost, WORKED_EXAMPLE.outputs.shareCost);
}

console.log('cost-of-doing-business calculation.test.ts: ok');
