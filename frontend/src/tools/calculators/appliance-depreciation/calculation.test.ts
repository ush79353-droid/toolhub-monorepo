/**
 * Appliance Depreciation Calculator — assert-based self-check.
 * Run: npx tsx src/tools/calculators/appliance-depreciation/calculation.test.ts
 */

import {
  ageToYears,
  calculateAccumulatedDepreciation,
  calculateDecliningBalance,
  calculateRemainingPercentage,
  calculateStraightLine,
  generateDepreciationSchedule,
} from './calculation';
import { getApplianceDefault } from './chart-data';
import { createEmptyInput } from './types';
import { validateApplianceDepreciationInputs } from './validation';

function assert(cond: boolean, msg: string): void {
  if (!cond) throw new Error(msg);
}

function approx(a: number, b: number, eps = 1e-9): boolean {
  return Math.abs(a - b) <= eps;
}

// Test 1 — declining 1000 @10% 4yr → 656.10
{
  const v = calculateDecliningBalance(1000, 0.1, 4, 0);
  assert(approx(v, 656.1, 1e-9), `V=${v}`);
}

// Test 2 — accumulated 343.90
{
  const v = calculateDecliningBalance(1000, 0.1, 4, 0);
  assert(approx(calculateAccumulatedDepreciation(1000, v), 343.9, 1e-9), 'D');
}

// Test 3 — remaining 65.61%
{
  const v = calculateDecliningBalance(1000, 0.1, 4, 0);
  assert(approx(calculateRemainingPercentage(1000, v), 65.61, 1e-9), 'pct');
}

// Test 4 — straight line 640
{
  assert(approx(calculateStraightLine(1000, 100, 10, 4), 640), 'sl');
}

// Test 5 — age zero
{
  assert(approx(calculateDecliningBalance(1000, 0.1, 0, 0), 1000), 'age0');
}

// Test 6 — zero rate
{
  assert(approx(calculateDecliningBalance(1000, 0, 4, 0), 1000), 'r0');
}

// Test 7 — negative cost
{
  const v = validateApplianceDepreciationInputs({
    ...createEmptyInput(),
    replacementCost: '-1000',
  });
  assert(v.result == null && !!v.errors.replacementCost, 'neg cost');
}

// Test 8 — negative age
{
  const v = validateApplianceDepreciationInputs({
    ...createEmptyInput(),
    age: '-1',
  });
  assert(v.result == null && !!v.errors.age, 'neg age');
}

// Test 9 — invalid rate
{
  const v = validateApplianceDepreciationInputs({
    ...createEmptyInput(),
    annualRatePercent: '150',
  });
  assert(v.result == null && !!v.errors.annualRatePercent, 'rate');
}

// Test 10 — residual floor declining
{
  const v = calculateDecliningBalance(1000, 0.5, 20, 50);
  assert(approx(v, 50), `floor ${v}`);
}

// Test 11 — age > life straight line → residual
{
  assert(approx(calculateStraightLine(1000, 100, 10, 15), 100), 'life+');
}

// Test 12 — appliance defaults
{
  const d = getApplianceDefault('refrigerator');
  assert(d.annualRatePercent === 10 && d.usefulLifeYears === 10, 'fridge');
  const m = getApplianceDefault('microwave-oven');
  assert(m.annualRatePercent === 15, 'micro');
}

// Test 13 — method switch via validation
{
  const db = validateApplianceDepreciationInputs({
    ...createEmptyInput(),
    method: 'declining-balance',
  });
  const sl = validateApplianceDepreciationInputs({
    ...createEmptyInput(),
    method: 'straight-line',
    residualValue: '100',
    usefulLifeYears: '10',
    showAdvanced: true,
  });
  assert(db.result != null && approx(db.result.currentValue, 656.1), 'db');
  assert(sl.result != null && approx(sl.result.currentValue, 640), 'slv');
}

// Test 14 — 24 months = 2 years
{
  assert(approx(ageToYears(24, 'months'), 2), 'mo');
  const v = validateApplianceDepreciationInputs({
    ...createEmptyInput(),
    age: '24',
    ageUnit: 'months',
    annualRatePercent: '10',
    replacementCost: '1000',
  });
  assert(v.result != null && approx(v.result.ageYears, 2), 'ageY');
  assert(approx(v.result!.currentValue, 810), '2yr');
}

// Test 15 — fractional year 0.5
{
  const v = calculateDecliningBalance(1000, 0.1, 0.5, 0);
  assert(approx(v, 1000 * Math.sqrt(0.9), 1e-9), 'half');
}

// Test 16 — schedule reconciles
{
  const rows = generateDepreciationSchedule({
    method: 'declining-balance',
    cost: 1000,
    rate: 0.1,
    residual: 0,
    usefulLifeYears: 10,
    ageYears: 4,
  });
  assert(rows.length >= 4, 'len');
  const y4 = rows[3]!;
  assert(approx(y4.closingValue, 656.1, 1e-6), `y4 ${y4.closingValue}`);
  assert(
    approx(y4.accumulatedDepreciation, 1000 - y4.closingValue, 1e-6),
    'acc',
  );
}

// Defaults validate
{
  const v = validateApplianceDepreciationInputs(createEmptyInput());
  assert(v.result != null, 'defaults');
}

console.log('appliance-depreciation calculation.test.ts: ok');
