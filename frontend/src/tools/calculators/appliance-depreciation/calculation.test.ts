/**
 * Appliance Depreciation Calculator — assert-based self-check.
 * Run: npx tsx src/tools/calculators/appliance-depreciation/calculation.test.ts
 */

import nodeAssert from 'node:assert/strict';
import {
  ageToYears,
  calculateAccumulatedDepreciation,
  calculateApplianceDepreciation,
  calculateDecliningBalance,
  calculateRemainingPercentage,
  calculateStraightLine,
  generateDepreciationSchedule,
} from './calculation';
import { getApplianceDefault } from './chart-data';
import { createEmptyInput } from './types';
import { validateApplianceDepreciationInputs } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function check(cond: boolean, msg: string): void {
  if (!cond) throw new Error(msg);
}

function approx(a: number, b: number, eps = 1e-9): boolean {
  return Math.abs(a - b) <= eps;
}

// Test 1 — declining 1000 @10% 4yr → 656.10
{
  const v = calculateDecliningBalance(1000, 0.1, 4, 0);
  check(approx(v, 656.1, 1e-9), `V=${v}`);
}

// Test 2 — accumulated 343.90
{
  const v = calculateDecliningBalance(1000, 0.1, 4, 0);
  check(approx(calculateAccumulatedDepreciation(1000, v), 343.9, 1e-9), 'D');
}

// Test 3 — remaining 65.61%
{
  const v = calculateDecliningBalance(1000, 0.1, 4, 0);
  check(approx(calculateRemainingPercentage(1000, v), 65.61, 1e-9), 'pct');
}

// Test 4 — straight line 640
{
  check(approx(calculateStraightLine(1000, 100, 10, 4), 640), 'sl');
}

// Test 5 — age zero
{
  check(approx(calculateDecliningBalance(1000, 0.1, 0, 0), 1000), 'age0');
}

// Test 6 — zero rate
{
  check(approx(calculateDecliningBalance(1000, 0, 4, 0), 1000), 'r0');
}

// Test 7 — negative cost
{
  const v = validateApplianceDepreciationInputs({
    ...createEmptyInput(),
    replacementCost: '-1000',
  });
  check(v.result == null && !!v.errors.replacementCost, 'neg cost');
}

// Test 8 — negative age
{
  const v = validateApplianceDepreciationInputs({
    ...createEmptyInput(),
    age: '-1',
  });
  check(v.result == null && !!v.errors.age, 'neg age');
}

// Test 9 — invalid rate
{
  const v = validateApplianceDepreciationInputs({
    ...createEmptyInput(),
    annualRatePercent: '150',
  });
  check(v.result == null && !!v.errors.annualRatePercent, 'rate');
}

// Test 10 — residual floor declining
{
  const v = calculateDecliningBalance(1000, 0.5, 20, 50);
  check(approx(v, 50), `floor ${v}`);
}

// Test 11 — age > life straight line → residual
{
  check(approx(calculateStraightLine(1000, 100, 10, 15), 100), 'life+');
}

// Test 12 — appliance defaults
{
  const d = getApplianceDefault('refrigerator');
  check(d.annualRatePercent === 10 && d.usefulLifeYears === 10, 'fridge');
  const m = getApplianceDefault('microwave-oven');
  check(m.annualRatePercent === 15, 'micro');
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
  check(db.result != null && approx(db.result.currentValue, 656.1), 'db');
  check(sl.result != null && approx(sl.result.currentValue, 640), 'slv');
}

// Test 14 — 24 months = 2 years
{
  check(approx(ageToYears(24, 'months'), 2), 'mo');
  const v = validateApplianceDepreciationInputs({
    ...createEmptyInput(),
    age: '24',
    ageUnit: 'months',
    annualRatePercent: '10',
    replacementCost: '1000',
  });
  check(v.result != null && approx(v.result.ageYears, 2), 'ageY');
  check(approx(v.result!.currentValue, 810), '2yr');
}

// Test 15 — fractional year 0.5
{
  const v = calculateDecliningBalance(1000, 0.1, 0.5, 0);
  check(approx(v, 1000 * Math.sqrt(0.9), 1e-9), 'half');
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
  check(rows.length >= 4, 'len');
  const y4 = rows[3]!;
  check(approx(y4.closingValue, 656.1, 1e-6), `y4 ${y4.closingValue}`);
  check(
    approx(y4.accumulatedDepreciation, 1000 - y4.closingValue, 1e-6),
    'acc',
  );
}

// Defaults validate
{
  const v = validateApplianceDepreciationInputs(createEmptyInput());
  check(v.result != null, 'defaults');
}

{
  const example = calculateApplianceDepreciation(WORKED_EXAMPLE.inputs);
  nodeAssert.ok(
    Math.abs(example.currentValue - WORKED_EXAMPLE.outputs.currentValue) <
      1e-6,
  );
  nodeAssert.ok(
    Math.abs(
      example.accumulatedDepreciation -
        WORKED_EXAMPLE.outputs.accumulatedDepreciation,
    ) < 1e-6,
  );
  nodeAssert.ok(
    Math.abs(
      example.remainingPercentage - WORKED_EXAMPLE.outputs.remainingPercentage,
    ) < 1e-6,
  );
  nodeAssert.ok(
    Math.abs(
      example.depreciatedPercentage -
        WORKED_EXAMPLE.outputs.depreciatedPercentage,
    ) < 1e-6,
  );
}

console.log('appliance-depreciation calculation.test.ts: ok');
