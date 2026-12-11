import assert from 'node:assert/strict';
import {
  calculateCostPerPerson,
  calculateManHours,
  calculateManHoursResult,
  calculateTotalCost,
  formatResultSummary,
} from './calculation';
import { createDefaultInput } from './types';
import { validateManHoursInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

// Reference: 5 people × 8 hrs × PKR 500
{
  assert.equal(calculateManHours(5, 8), 40);
  assert.equal(calculateCostPerPerson(8, 500), 4_000);
  assert.equal(calculateTotalCost(40, 500), 20_000);
  const result = calculateManHoursResult(5, 8, 500, 'PKR');
  assert.ok(result);
  assert.equal(result!.manHours, 40);
  assert.equal(result!.costPerPerson, 4_000);
  assert.equal(result!.totalCost, 20_000);
}

// Zeros allowed
{
  assert.equal(calculateManHours(0, 8), 0);
  assert.equal(calculateManHours(5, 0), 0);
  assert.equal(calculateCostPerPerson(8, 0), 0);
  assert.equal(calculateTotalCost(0, 500), 0);
}

// Negatives → NaN
{
  assert.ok(Number.isNaN(calculateManHours(-1, 8)));
  assert.ok(Number.isNaN(calculateManHours(5, -1)));
  assert.ok(Number.isNaN(calculateCostPerPerson(8, -1)));
  assert.ok(Number.isNaN(calculateTotalCost(40, -1)));
}

// Blank defaults + validation
{
  const d = createDefaultInput();
  assert.equal(d.people, '');
  assert.equal(d.hoursPerPerson, '');
  assert.equal(d.hourlyPay, '');
  const blank = validateManHoursInput(d);
  assert.equal(blank.isValid, false);
  assert.equal(blank.incomplete, true);

  const ok = validateManHoursInput({
    people: '5',
    hoursPerPerson: '8',
    hourlyPay: '500',
    currency: 'PKR',
  });
  assert.equal(ok.isValid, true);
  assert.equal(ok.result?.totalCost, 20_000);

  const fractionalPeople = validateManHoursInput({
    people: '2.5',
    hoursPerPerson: '8',
    hourlyPay: '500',
    currency: 'PKR',
  });
  assert.equal(fractionalPeople.isValid, false);
  assert.ok(fractionalPeople.errors.people);
}

// formatResultSummary
{
  assert.equal(formatResultSummary('Man-hours Calculator', null, 'https://example.com'), '');
  const sample = calculateManHoursResult(5, 8, 500, 'PKR');
  const summary = formatResultSummary(
    'Man-hours Calculator',
    sample,
    'https://example.com/tools/man-hours-calculator',
  );
  assert.ok(summary.startsWith('Man-hours Calculator | Omega Calculators'));
  assert.ok(summary.includes('People: 5'));
  assert.ok(summary.includes('Total cost:'));
}

{
  const example = calculateManHoursResult(
    WORKED_EXAMPLE.inputs.people,
    WORKED_EXAMPLE.inputs.hoursPerPerson,
    WORKED_EXAMPLE.inputs.hourlyPay,
    WORKED_EXAMPLE.inputs.currency,
  );
  assert.ok(example);
  assert.equal(example.manHours, WORKED_EXAMPLE.outputs.manHours);
  assert.equal(example.costPerPerson, WORKED_EXAMPLE.outputs.costPerPerson);
  assert.equal(example.totalCost, WORKED_EXAMPLE.outputs.totalCost);
  assert.equal(example.manHoursDisplay, WORKED_EXAMPLE.outputs.manHoursDisplay);
  assert.equal(
    example.costPerPersonDisplay,
    WORKED_EXAMPLE.outputs.costPerPersonDisplay,
  );
  assert.equal(
    example.totalCostDisplay,
    WORKED_EXAMPLE.outputs.totalCostDisplay,
  );
}

console.log('man-hours calculation.test.ts: ok');
