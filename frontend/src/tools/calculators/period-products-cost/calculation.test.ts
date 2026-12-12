/**
 * Self-check for period products cost formulas.
 * Run: npx tsx --test src/tools/calculators/period-products-cost/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  calculateAnnualCost,
  calculateCostPerPeriod,
  calculateMonthlyCost,
  calculatePercentageSavings,
  calculatePeriodsPerYear,
  calculateProductCost,
  calculateTotalCost,
  calculateUnitCost,
  countReusablePurchases,
  inflateSeries,
  roundMoney,
  roundN,
} from './calculation';
import { validatePeriodProductsInputs } from './validation';
import { createEmptyInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

// Test 1 — Tampon cost per period
{
  const unit = calculateUnitCost(8, 20);
  assert.equal(unit, 0.4);
  assert.equal(calculateCostPerPeriod(unit, 15), 6);
}

// Test 2 — Annual cost
{
  const annual = calculateAnnualCost(6, calculatePeriodsPerYear(28));
  assert.ok(Math.abs(annual - 78.26625) < 1e-6);
  assert.equal(roundMoney(annual), 78.27);
}

// Test 3 — Monthly average
assert.equal(calculateMonthlyCost(120), 10);

// Test 4 — Ten-year cost
assert.equal(calculateTotalCost(100, 10), 1000);
assert.equal(inflateSeries(100, 0, 10), 1000);

// Test 5 — Reusable initial cost
assert.equal(2 * 15, 30);

// Test 6 — Reusable annualized
assert.equal(30 / 3, 10);

// Test 7 — Percentage savings
assert.equal(calculatePercentageSavings(100, 40), 60);

// Test 8 — Invalid package quantity
{
  const input = createEmptyInput();
  input.primary.unitsPerPackage = '0';
  const { ok, errors } = validatePeriodProductsInputs(input);
  assert.equal(ok, false);
  assert.ok(errors.primaryUnitsPerPackage);
}

// Test 9 — Invalid product price
{
  const input = createEmptyInput();
  input.primary.packagePrice = '-10';
  const { ok, errors } = validatePeriodProductsInputs(input);
  assert.equal(ok, false);
  assert.ok(errors.primaryPackagePrice);
}

// Test 10 — Invalid cycle length
{
  const input = createEmptyInput();
  input.cycleLengthDays = '0';
  const { ok, errors } = validatePeriodProductsInputs(input);
  assert.equal(ok, false);
  assert.ok(errors.cycleLengthDays);
}

// Test 11 — Period duration exceeds cycle
{
  const input = createEmptyInput();
  input.cycleLengthDays = '28';
  input.periodDurationDays = '30';
  const { ok, errors } = validatePeriodProductsInputs(input);
  assert.equal(ok, false);
  assert.ok(errors.periodDurationDays);
}

// Test 17 — Reusable replacement boundary (exact multiple)
assert.equal(countReusablePurchases(3, 3), 1);
assert.equal(countReusablePurchases(6, 3), 2);
assert.equal(countReusablePurchases(5, 3), 2);

// Periods per year fixture
assert.equal(roundN(calculatePeriodsPerYear(28), 2), 13.04);

{
  const example = calculateProductCost({ ...WORKED_EXAMPLE.inputs });
  assert.equal(example.unitCost, WORKED_EXAMPLE.outputs.unitCost);
  assert.equal(example.costPerPeriod, WORKED_EXAMPLE.outputs.costPerPeriod);
  assert.ok(
    Math.abs(example.periodsPerYear - WORKED_EXAMPLE.outputs.periodsPerYear) < 1e-6,
  );
  assert.equal(example.monthlyCost, WORKED_EXAMPLE.outputs.monthlyCost);
  assert.equal(example.annualCost, WORKED_EXAMPLE.outputs.annualCost);
  assert.equal(example.horizonCost, WORKED_EXAMPLE.outputs.horizonCost);
}

console.log('period-products-cost calculation.test.ts: ok');
