/**
 * Self-check for time-spent-on-email formulas.
 * Run: npx tsx --test src/tools/calculators/time-spent-on-email/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  computeBreakdown,
  computeTimeSpentOnEmail,
  fromMinutes,
  roundN,
  savingsFromMode,
  toMinutes,
} from './calculation';
import { evaluateTimeSpentOnEmail, validateTimeSpentOnEmailInputs } from './validation';
import { createEmptyInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

function nearly(a: number, b: number, eps = 1e-6): void {
  assert.ok(Math.abs(a - b) <= eps, `${a} ≉ ${b}`);
}

// Test 1 — Daily email time (fixture)
{
  const b = computeBreakdown({
    emailsRead: 60,
    readMinutes: toMinutes(45, 'seconds'),
    replies: 20,
    replyMinutes: 3,
    newEmails: 10,
    newEmailMinutes: 4,
    checks: 15,
    checkOverheadMinutes: toMinutes(20, 'seconds'),
  });
  nearly(b.reading, 45);
  nearly(b.replies, 60);
  nearly(b.newEmails, 40);
  nearly(b.checking, 5);
  nearly(b.total, 150);
}

// Full compute
{
  const r = computeTimeSpentOnEmail({
    emailsReceived: 60,
    percentRead: 100,
    checks: 15,
    readValue: 45,
    readUnit: 'seconds',
    replies: 20,
    replyValue: 3,
    replyUnit: 'minutes',
    newEmails: 10,
    newEmailValue: 4,
    newEmailUnit: 'minutes',
    checkOverheadValue: 20,
    checkOverheadUnit: 'seconds',
    workDays: 5,
    workWeeks: 48,
    workHoursPerDay: 8,
    currentAge: null,
    retirementAge: null,
    emailStartAge: null,
    lifeExpectancy: null,
    savingsMode: 'percent',
    savingsValue: 20,
    includeSavings: true,
    hourlyRate: 25,
    currency: 'USD',
    pagesPerHour: null,
    bookPages: null,
    exerciseMinutes: null,
    courseHours: null,
    movieMinutes: null,
    scenario: null,
  });
  nearly(r.dailyMinutes, 150);
  // Test 2 weekly
  nearly(r.weeklyHours, 12.5);
  // Test 3 annual
  nearly(r.annualHours, 600);
  // Test 4 workdays
  nearly(r.equivalentWorkdays, 75);
  // Test 5 workday %
  nearly(r.workdayPercent, 31.25);
  // Test 6 savings 20%
  nearly(r.savingsDailyMinutes, 30);
  // Test 7 annual savings
  nearly(r.savingsAnnualHours, 120);
  // Test 8 monetary
  nearly(r.annualEmailValue!, 15000);
}

// Test 9 career
{
  const r = computeTimeSpentOnEmail({
    emailsReceived: 60,
    percentRead: 100,
    checks: 15,
    readValue: 45,
    readUnit: 'seconds',
    replies: 20,
    replyValue: 3,
    replyUnit: 'minutes',
    newEmails: 10,
    newEmailValue: 4,
    newEmailUnit: 'minutes',
    checkOverheadValue: 20,
    checkOverheadUnit: 'seconds',
    workDays: 5,
    workWeeks: 48,
    workHoursPerDay: 8,
    currentAge: 30,
    retirementAge: 65,
    emailStartAge: null,
    lifeExpectancy: null,
    savingsMode: 'percent',
    savingsValue: 0,
    includeSavings: false,
    hourlyRate: null,
    currency: 'USD',
    pagesPerHour: null,
    bookPages: null,
    exerciseMinutes: null,
    courseHours: null,
    movieMinutes: null,
    scenario: null,
  });
  nearly(r.careerYears!, 35);
  nearly(r.careerHours!, 21000);
}

// Test 10 zero
{
  const b = computeBreakdown({
    emailsRead: 0,
    readMinutes: 1,
    replies: 0,
    replyMinutes: 1,
    newEmails: 0,
    newEmailMinutes: 1,
    checks: 0,
    checkOverheadMinutes: 1,
  });
  nearly(b.total, 0);
}

// Test 11 unit conversion
nearly(toMinutes(60, 'seconds'), 1);
nearly(fromMinutes(1, 'seconds'), 60);

// Test 12 negative
{
  const input = createEmptyInput();
  input.emailsReceived = '-20';
  const v = validateTimeSpentOnEmailInputs(input);
  assert.equal(v.ok, false);
}

// Test 13 impossible schedule
{
  const input = createEmptyInput();
  input.workDaysPerWeek = '10';
  const v = validateTimeSpentOnEmailInputs(input);
  assert.equal(v.ok, false);
  input.workDaysPerWeek = '5';
  input.currentAge = '40';
  input.retirementAge = '20';
  const v2 = validateTimeSpentOnEmailInputs(input);
  assert.equal(v2.ok, false);
}

// Test 14 optional ages missing — still works
{
  const { result, errors } = evaluateTimeSpentOnEmail(createEmptyInput());
  assert.equal(Object.keys(errors).length, 0);
  assert.ok(result);
  nearly(result!.dailyMinutes, 150);
  assert.equal(result!.careerHours, null);
}

// Test 15 reset defaults
{
  const d = createEmptyInput();
  assert.equal(d.workDaysPerWeek, '5');
  assert.equal(d.workWeeksPerYear, '48');
  assert.equal(d.readUnit, 'seconds');
}

// Extra: savingsFromMode hours weekly
nearly(savingsFromMode(150, 5, 'hoursWeekly', 2.5), 30);

{
  const worked = computeTimeSpentOnEmail({ ...WORKED_EXAMPLE.inputs });
  nearly(worked.dailyMinutes, WORKED_EXAMPLE.outputs.dailyMinutes);
  nearly(worked.dailyHours, WORKED_EXAMPLE.outputs.dailyHours);
  nearly(worked.weeklyHours, WORKED_EXAMPLE.outputs.weeklyHours);
  nearly(worked.annualHours, WORKED_EXAMPLE.outputs.annualHours);
  nearly(worked.equivalentWorkdays, WORKED_EXAMPLE.outputs.equivalentWorkdays);
  nearly(worked.workdayPercent, WORKED_EXAMPLE.outputs.workdayPercent);
  nearly(worked.savingsDailyMinutes, WORKED_EXAMPLE.outputs.savingsDailyMinutes);
  nearly(worked.savingsAnnualHours, WORKED_EXAMPLE.outputs.savingsAnnualHours);
  nearly(worked.annualEmailValue!, WORKED_EXAMPLE.outputs.annualEmailValue);
  assert.equal(worked.explanation, WORKED_EXAMPLE.outputs.explanation);
}

console.log('time-spent-on-email calculation.test.ts: ok');
