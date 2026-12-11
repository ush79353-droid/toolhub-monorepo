import assert from 'node:assert/strict';
import {
  annualMaintenanceCost,
  buildDurationInMonths,
  calculateBuildVsBuy,
  effectiveMonthlyEmployeeCost,
} from './calculation';
import { createDefaultInput, WEEKS_PER_MONTH } from './types';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(effectiveMonthlyEmployeeCost(10_000, 25), 12_500);
assert.ok(Math.abs(buildDurationInMonths(12, 'weeks') - 12 / WEEKS_PER_MONTH) < 1e-12);
assert.ok(Math.abs(annualMaintenanceCost(1, 12_500) - (1 / 22) * 12_500 * 12) < 1e-9);

{
  const input = createDefaultInput();
  input.buyCostAnnual = 120_000;
  input.employees = 1;
  input.buildTime = 12;
  input.buildTimeUnit = 'weeks';
  input.salaryMonthly = 10_000;
  input.overheadPercent = 25;
  input.maintenanceDaysPerMonth = 1;
  const result = calculateBuildVsBuy(input);
  assert.ok(result);
  assert.equal(result.hasPayback, true);
  assert.ok(result.yearsToProfit !== null && result.yearsToProfit > 0);
}

{
  const input = createDefaultInput();
  input.buyCostAnnual = 1000;
  input.employees = 1;
  input.buildTime = 12;
  input.buildTimeUnit = 'months';
  input.salaryMonthly = 10_000;
  input.overheadPercent = 0;
  input.maintenanceDaysPerMonth = 22;
  const result = calculateBuildVsBuy(input);
  assert.ok(result);
  assert.equal(result.hasPayback, false);
  assert.equal(result.paybackDisplay, 'No payback');
}

{
  const result = calculateBuildVsBuy({ ...WORKED_EXAMPLE.inputs });
  assert.ok(result);
  assert.equal(result.hasPayback, WORKED_EXAMPLE.outputs.hasPayback);
  assert.equal(result.effectiveMonthlyCost, WORKED_EXAMPLE.outputs.effectiveMonthlyCost);
  assert.ok(Math.abs(result.costToBuild - WORKED_EXAMPLE.outputs.costToBuild) < 1e-6);
  assert.ok(Math.abs(result.annualMaintenance - WORKED_EXAMPLE.outputs.annualMaintenance) < 1e-6);
  assert.ok(Math.abs(result.annualSavings - WORKED_EXAMPLE.outputs.annualSavings) < 1e-6);
  assert.ok(
    result.yearsToProfit !== null &&
      Math.abs(result.yearsToProfit - WORKED_EXAMPLE.outputs.yearsToProfit) < 1e-6
  );
  assert.ok(Math.abs(result.buildDurationMonths - WORKED_EXAMPLE.outputs.buildDurationMonths) < 1e-6);
  assert.equal(result.paybackDisplay, WORKED_EXAMPLE.outputs.paybackDisplay);
  assert.equal(result.effectiveMonthlyDisplay, WORKED_EXAMPLE.outputs.effectiveMonthlyDisplay);
  assert.equal(result.costToBuildDisplay, WORKED_EXAMPLE.outputs.costToBuildDisplay);
  assert.equal(result.annualMaintenanceDisplay, WORKED_EXAMPLE.outputs.annualMaintenanceDisplay);
  assert.equal(result.annualSavingsDisplay, WORKED_EXAMPLE.outputs.annualSavingsDisplay);
}

console.log('build-vs-buy calculation.test.ts: ok');
