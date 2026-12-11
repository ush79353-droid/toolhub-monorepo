import assert from 'node:assert/strict';
import { buildLaborCostResult, sumAdditionalAnnualCosts } from './calculation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

{
  const input = {
    ...createDefaultInput(),
    weeklyHours: 40,
    payRate: 10,
    absentDays: 15,
    taxes: 3900,
  };
  const res = buildLaborCostResult(input, { includeLaborCostPercent: false });
  assert.equal(res.grossHoursPerYear, 2080);
  assert.equal(res.grossPay, 20800);
  assert.equal(res.hoursNotWorked, 120);
  assert.equal(res.netHoursWorked, 1960);
  assert.equal(res.additionalAnnualCosts, 3900);
  assert.equal(res.annualPayrollLaborCost, 24700);
  assert.ok(res.hourlyLaborCost !== null);
  assert.ok(Math.abs(res.hourlyLaborCost - 12.60204081632653) < 1e-6);
  assert.equal(res.laborCostPercent, null);
}

{
  const input = {
    ...createDefaultInput(),
    weeklyHours: 40,
    payRate: 10,
    absentDays: 15,
    taxes: 3900,
    revenue: 80_000,
  };
  const res = buildLaborCostResult(input, { includeLaborCostPercent: true });
  assert.ok(res.laborCostPercent !== null);
  assert.ok(Math.abs(res.laborCostPercent - 30.875) < 1e-9);
}

{
  assert.equal(sumAdditionalAnnualCosts(createDefaultInput()), 0);
}

{
  const res = buildLaborCostResult(
    { ...createDefaultInput(), weeklyHours: 40, payRate: 10, absentDays: 0, revenue: 0 },
    { includeLaborCostPercent: true }
  );
  assert.equal(res.laborCostPercent, null);
}

{
  const example = buildLaborCostResult(WORKED_EXAMPLE.inputs, WORKED_EXAMPLE.options);
  assert.equal(example.grossHoursPerYear, WORKED_EXAMPLE.outputs.grossHoursPerYear);
  assert.equal(example.grossPay, WORKED_EXAMPLE.outputs.grossPay);
  assert.equal(example.hoursNotWorked, WORKED_EXAMPLE.outputs.hoursNotWorked);
  assert.equal(example.netHoursWorked, WORKED_EXAMPLE.outputs.netHoursWorked);
  assert.equal(example.additionalAnnualCosts, WORKED_EXAMPLE.outputs.additionalAnnualCosts);
  assert.equal(example.annualPayrollLaborCost, WORKED_EXAMPLE.outputs.annualPayrollLaborCost);
  assert.ok(example.hourlyLaborCost !== null);
  assert.ok(
    Math.abs(example.hourlyLaborCost! - WORKED_EXAMPLE.outputs.hourlyLaborCost) < 1e-6,
  );
  assert.equal(example.laborCostPercent, WORKED_EXAMPLE.outputs.laborCostPercent);
  assert.equal(example.currency, WORKED_EXAMPLE.outputs.currency);
  assert.equal(
    example.grossHoursPerYearDisplay,
    WORKED_EXAMPLE.outputs.grossHoursPerYearDisplay,
  );
  assert.equal(example.grossPayDisplay, WORKED_EXAMPLE.outputs.grossPayDisplay);
  assert.equal(example.hoursNotWorkedDisplay, WORKED_EXAMPLE.outputs.hoursNotWorkedDisplay);
  assert.equal(example.netHoursWorkedDisplay, WORKED_EXAMPLE.outputs.netHoursWorkedDisplay);
  assert.equal(
    example.annualPayrollLaborCostDisplay,
    WORKED_EXAMPLE.outputs.annualPayrollLaborCostDisplay,
  );
  assert.equal(example.hourlyLaborCostDisplay, WORKED_EXAMPLE.outputs.hourlyLaborCostDisplay);
  assert.equal(
    example.laborCostPercentDisplay,
    WORKED_EXAMPLE.outputs.laborCostPercentDisplay,
  );
}

console.log('labor-cost calculation.test ok');
