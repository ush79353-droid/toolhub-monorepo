/**
 * Self-check for deadline date arithmetic.
 * Run: npx tsx --test src/tools/calculators/deadline/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  adjustToBusinessDay,
  calendarDayDiff,
  computeDaysBetween,
  computeDeadline,
  findStartDate,
  holidaySet,
  isValidIsoDate,
  shiftBusinessDays,
  shiftCalendarDate,
  weekendSet,
} from './calculation';
import { evaluateDeadline, validateDeadlineInputs } from './validation';
import { createEmptyInput, type Weekday } from './types';
import { WORKED_EXAMPLE } from './worked-example';

const satSun = weekendSet([0, 6] as Weekday[]);
const noHolidays = holidaySet([]);

// Test 1 — Calendar days after
assert.equal(
  shiftCalendarDate('2026-11-30', 30, 'days', 'after', false),
  '2026-12-30'
);

// Test 2 — Calendar days before
assert.equal(
  shiftCalendarDate('2026-11-30', 10, 'days', 'before', false),
  '2026-11-20'
);

// Test 3 — Business days (Fri Dec 4 + 3 BD → Wed Dec 9)
{
  const r = shiftBusinessDays(
    '2026-12-04',
    3,
    'after',
    false,
    satSun,
    noHolidays
  );
  assert.equal(r.deadline, '2026-12-09');
}

// Test 4 — Weekend adjustment (Sat Dec 12 → Mon Dec 14)
assert.equal(
  adjustToBusinessDay('2026-12-12', 'next', satSun, noHolidays),
  '2026-12-14'
);

// Test 5 — Holiday exclusion (Dec 23 + 3 BD, holiday Dec 25 → Dec 29)
{
  const r = shiftBusinessDays(
    '2026-12-23',
    3,
    'after',
    false,
    satSun,
    holidaySet(['2026-12-25'])
  );
  assert.equal(r.deadline, '2026-12-29');
}

// Test 6 — Include start date (Dec 1 + 5 calendar include → Dec 5)
assert.equal(
  shiftCalendarDate('2026-12-01', 5, 'days', 'after', true),
  '2026-12-05'
);

// Test 7 — Exclude start date (Dec 1 + 5 → Dec 6)
assert.equal(
  shiftCalendarDate('2026-12-01', 5, 'days', 'after', false),
  '2026-12-06'
);

// Test 8 — Month end clamp (Jan 31 2027 + 1 month → Feb 28)
assert.equal(
  shiftCalendarDate('2027-01-31', 1, 'months', 'after', false),
  '2027-02-28'
);

// Test 9 — Leap year (Feb 29 2028 + 1 year → Feb 28 2029)
assert.equal(
  shiftCalendarDate('2028-02-29', 1, 'years', 'after', false),
  '2029-02-28'
);

// Test 10 — Cross-year
assert.equal(
  shiftCalendarDate('2026-12-30', 5, 'days', 'after', false),
  '2027-01-04'
);

// Test 11 — Date difference
{
  const r = computeDaysBetween({
    startIso: '2026-12-01',
    endIso: '2026-12-11',
    weekends: satSun,
    holidays: noHolidays,
  });
  assert.equal(r.calendarDays, 10);
}

// Test 12 — Negative duration validation
{
  const input = createEmptyInput(new Date('2026-11-30T12:00:00'));
  input.duration = '-10';
  const v = validateDeadlineInputs(input);
  assert.equal(v.ok, false);
  assert.ok(v.errors.duration);
}

// Test 13 — Invalid date
assert.equal(isValidIsoDate('2027-02-30'), false);
{
  const input = createEmptyInput(new Date('2026-11-30T12:00:00'));
  input.startDate = '2027-02-30';
  const v = validateDeadlineInputs(input);
  assert.equal(v.ok, false);
  assert.ok(v.errors.startDate);
}

// Test 14 — Reset defaults via createEmptyInput
{
  const d = createEmptyInput(new Date('2026-11-30T12:00:00'));
  assert.equal(d.direction, 'after');
  assert.equal(d.includeStart, false);
  assert.equal(d.unit, 'days');
  assert.equal(d.dayType, 'calendar');
  assert.equal(d.adjustment, 'none');
  assert.deepEqual(d.weekendDays, [0, 6]);
  assert.deepEqual(d.customHolidays, []);
}

// Test 15 — DST / date-only: spring forward US 2026-03-08; +1 day stays calendar-correct
assert.equal(
  shiftCalendarDate('2026-03-08', 1, 'days', 'after', false),
  '2026-03-09'
);
assert.equal(calendarDayDiff('2026-03-08', '2026-03-09'), 1);

// Extra: business before (Mon Dec 14 − 3 BD → Wed Dec 9)
{
  const r = shiftBusinessDays(
    '2026-12-14',
    3,
    'before',
    false,
    satSun,
    noHolidays
  );
  assert.equal(r.deadline, '2026-12-09');
}

// Extra: calendar Fri Dec 4 + 3 calendar → Mon Dec 7
assert.equal(
  shiftCalendarDate('2026-12-04', 3, 'days', 'after', false),
  '2026-12-07'
);

// Extra: all weekends blocked
{
  const input = createEmptyInput(new Date('2026-11-30T12:00:00'));
  input.dayType = 'business';
  input.weekendDays = [0, 1, 2, 3, 4, 5, 6];
  const v = validateDeadlineInputs(input);
  assert.equal(v.ok, false);
  assert.ok(v.errors.weekendDays);
}

// Extra: computeDeadline example 30 days
{
  const r = computeDeadline({
    startIso: '2026-11-30',
    duration: 30,
    unit: 'days',
    dayType: 'calendar',
    direction: 'after',
    includeStart: false,
    weekends: satSun,
    holidays: noHolidays,
    adjustment: 'none',
    todayIso: '2026-11-30',
  });
  assert.equal(r.resultDateIso, '2026-12-30');
  assert.equal(r.countdownDays, 30);
  assert.equal(r.status, 'upcoming');
}

// Extra: findStart reverse of after 30 days
{
  const r = findStartDate({
    deadlineIso: '2026-12-30',
    duration: 30,
    unit: 'days',
    dayType: 'calendar',
    direction: 'after',
    includeStart: false,
    weekends: satSun,
    holidays: noHolidays,
    todayIso: '2026-11-30',
  });
  assert.equal(r.resultDateIso, '2026-11-30');
}

// Extra: evaluateDeadline happy path
{
  const input = createEmptyInput(new Date('2026-11-30T12:00:00'));
  input.startDate = '2026-11-30';
  input.duration = '30';
  const { result, errors } = evaluateDeadline(input);
  assert.equal(Object.keys(errors).length, 0);
  assert.ok(result);
  assert.equal(result!.resultDateIso, '2026-12-30');
}

// Extra: holiday + adjustment continues past holiday Monday
{
  // Sat Dec 12 → next BD; if Mon Dec 14 were holiday → Tue Dec 15
  const adj = adjustToBusinessDay(
    '2026-12-12',
    'next',
    satSun,
    holidaySet(['2026-12-14'])
  );
  assert.equal(adj, '2026-12-15');
}

{
  const example = computeDeadline({
    startIso: WORKED_EXAMPLE.inputs.startIso,
    duration: WORKED_EXAMPLE.inputs.duration,
    unit: WORKED_EXAMPLE.inputs.unit,
    dayType: WORKED_EXAMPLE.inputs.dayType,
    direction: WORKED_EXAMPLE.inputs.direction,
    includeStart: WORKED_EXAMPLE.inputs.includeStart,
    weekends: weekendSet([...WORKED_EXAMPLE.inputs.weekendDays] as Weekday[]),
    holidays: holidaySet([...WORKED_EXAMPLE.inputs.holidays]),
    adjustment: WORKED_EXAMPLE.inputs.adjustment,
    todayIso: WORKED_EXAMPLE.inputs.todayIso,
  });
  assert.equal(example.resultDateIso, WORKED_EXAMPLE.outputs.resultDateIso);
  assert.equal(example.resultDateDisplay, WORKED_EXAMPLE.outputs.resultDateDisplay);
  assert.equal(example.calendarDays, WORKED_EXAMPLE.outputs.calendarDays);
  assert.equal(example.countdownDays, WORKED_EXAMPLE.outputs.countdownDays);
  assert.equal(example.status, WORKED_EXAMPLE.outputs.status);
}

console.log('deadline calculation.test.ts: ok');
