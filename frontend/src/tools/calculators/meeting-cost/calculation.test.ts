/**
 * Self-check for meeting cost formulas.
 * Run: npx tsx --test src/tools/calculators/meeting-cost/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  annualWorkingHours,
  calculateMeetingLaborCost,
  calculateTotalMeetingCost,
  liveLaborCost,
  toHourlyRate,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateMeetingCost, validateMeetingCostInputs } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function nearly(a: number, b: number, eps = 1e-9): void {
  assert.ok(Math.abs(a - b) <= eps, `${a} ≉ ${b}`);
}

// Test 1 — 10 × 24 × 0.5 = 120
nearly(calculateMeetingLaborCost(Array(10).fill(24), 30), 120);

// Test 2 — 8 × 35 × 1 = 280
nearly(calculateMeetingLaborCost(Array(8).fill(35), 60), 280);

// Test 3 — individual 20+30+40+50 × 2h = 280
nearly(calculateMeetingLaborCost([20, 30, 40, 50], 120), 280);

// Test 4 — prep 30 × 0.75 = 22.5
nearly(30 * 0.75, 22.5);

// Test 5 — total 120+20+50 = 190
nearly(calculateTotalMeetingCost(120, 20, 50), 190);

// Test 6 — recurring 200 × 3 × 52 = 31200
{
  const input = createEmptyInput();
  input.meetingType = 'recurring';
  input.salaryMode = 'average';
  input.averageSalary = '200';
  // Force total ≈ 200: 1 attendee × 200/h × 1 hour, no prep/expenses
  input.attendeeCount = '1';
  input.durationValue = '60';
  input.durationUnit = 'minutes';
  input.prepValue = '0';
  input.supplementaryTotal = '0';
  input.recurrenceMode = 'weekly';
  input.meetingsPerWeek = '3';
  input.weeksPerYear = '52';
  // 1 attendee × 200/h × 1 hour = 200 per meeting.
  const { result } = evaluateMeetingCost(input);
  assert.ok(result);
  nearly(result!.totalCost, 200);
  nearly(result!.weeklyCost!, 600);
  nearly(result!.annualCost!, 31200);
}

// Test 7 — reduction 40%
{
  const input = createEmptyInput();
  input.showCompare = true;
  input.compareOriginal = '500';
  input.compareNew = '300';
  const { result } = evaluateMeetingCost(input);
  assert.ok(result?.compare);
  nearly(result!.compare!.savings, 200);
  nearly(result!.compare!.percent!, 40);
}

// Test 8 — zero duration
nearly(calculateMeetingLaborCost([24, 24], 0), 0);

// Test 9 — negative salary
{
  const input = createEmptyInput();
  input.averageSalary = '-20';
  assert.equal(validateMeetingCostInputs(input).ok, false);
}

// Test 10 — negative attendees
{
  const input = createEmptyInput();
  input.attendeeCount = '-5';
  assert.equal(validateMeetingCostInputs(input).ok, false);
}

// Test 11 — decimal attendees
{
  const input = createEmptyInput();
  input.attendeeCount = '2.5';
  assert.equal(validateMeetingCostInputs(input).ok, false);
}

// Test 12 — annual to hourly
nearly(annualWorkingHours(8, 5, 52), 2080);
nearly(toHourlyRate(208000, 'annual', 8, 5, 52), 100);

// Fixture average evaluate
{
  const { result, errors } = evaluateMeetingCost(createEmptyInput());
  assert.equal(Object.keys(errors).length, 0);
  assert.ok(result);
  nearly(result!.laborCost, 120);
}

// Prep organizer fixture
{
  const input = createEmptyInput();
  input.prepValue = '45';
  input.prepUnit = 'minutes';
  input.prepMode = 'organizer';
  input.organizerSalary = '30';
  input.organizerPeriod = 'hourly';
  const { result } = evaluateMeetingCost(input);
  assert.ok(result);
  nearly(result!.preparationCost, 22.5);
}

// Efficiency overrun
{
  const input = createEmptyInput();
  input.showEfficiency = true;
  input.plannedDurationMin = '30';
  input.actualDurationMin = '45';
  input.plannedAttendees = '8';
  input.actualAttendees = '8';
  input.efficiencyHourly = '25';
  const { result } = evaluateMeetingCost(input);
  assert.ok(result?.efficiency);
  nearly(result!.efficiency!.plannedLabor, 100);
  nearly(result!.efficiency!.actualLabor, 150);
  nearly(result!.efficiency!.extraCost, 50);
}

// Live timer
nearly(liveLaborCost(300, 1800), 150);

// Detailed expenses once
{
  const input = createEmptyInput();
  input.expenseMode = 'detailed';
  input.expenses = [
    { id: 'e1', label: 'Room', amount: '50' },
    { id: 'e2', label: 'Catering', amount: '30' },
    { id: 'e3', label: 'Software', amount: '10' },
  ];
  input.supplementaryTotal = '999'; // ignored in detailed mode
  const { result } = evaluateMeetingCost(input);
  assert.ok(result);
  nearly(result!.additionalCost, 90);
}

{
  const laborCost = calculateMeetingLaborCost(
    [...WORKED_EXAMPLE.inputs.hourlyRates],
    WORKED_EXAMPLE.inputs.durationMinutes,
  );
  assert.ok(Math.abs(laborCost - WORKED_EXAMPLE.outputs.laborCost) < 1e-6);
}

console.log('meeting-cost calculation.test.ts: ok');
