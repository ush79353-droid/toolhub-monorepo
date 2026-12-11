/**
 * Age to Birthday Calculator — self-check (run: npx tsx calculation.test.ts)
 */

import assert from 'node:assert/strict';
import {
  anniversaryInYear,
  calculateAgeToBirthday,
  calculateAgeWithTime,
  calculateBirthdayFromAge,
  calculateExactAge,
  calculateNextBirthday,
  calculateTotalDays,
  clampDay,
  formatAgeBreakdown,
  getDaysInMonth,
  isLeapYear,
  subtractCalendarMonths,
} from './calculation';
import {
  clearAgeToBirthdayCalculator,
  evaluateAgeToBirthday,
  resetAgeToBirthdayCalculator,
} from './validation';
import type { AgeToBirthdayInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

function base(partial: Partial<AgeToBirthdayInput>): AgeToBirthdayInput {
  return {
    mode: 'birthdayToAge',
    years: '',
    months: '',
    days: '',
    referenceDate: '2026-12-07',
    dateOfBirth: '',
    countHoursMinutes: false,
    birthTime: '',
    referenceTime: '',
    ...partial,
  };
}

// TEST 1 — Age → Birthday
{
  const dob = calculateBirthdayFromAge('2026-12-07', 25, 6, 15);
  assert.equal(dob, '2001-05-22');
  const exact = calculateExactAge(dob, '2026-12-07');
  assert.deepEqual(exact, { years: 25, months: 6, days: 15 });
}

// TEST 2 — Birthday → Age (brief expected)
{
  const exact = calculateExactAge('2000-01-15', '2026-12-07');
  assert.deepEqual(exact, { years: 26, months: 10, days: 22 });
  const evaled = evaluateAgeToBirthday(
    base({
      mode: 'birthdayToAge',
      dateOfBirth: '2000-01-15',
      referenceDate: '2026-12-07',
    }),
  );
  assert.ok(evaled.result);
  assert.equal(evaled.result!.age.years, 26);
  assert.equal(evaled.result!.age.months, 10);
  assert.equal(evaled.result!.age.days, 22);
}

// TEST 3 — Exact birthday (same date)
{
  const exact = calculateExactAge('2020-06-01', '2020-06-01');
  assert.deepEqual(exact, { years: 0, months: 0, days: 0 });
}

// TEST 4 — Leap year Feb 29 anniversary → Mar 1 non-leap
{
  assert.equal(isLeapYear(2024), true);
  assert.equal(isLeapYear(2025), false);
  assert.deepEqual(anniversaryInYear(2, 29, 2025), { month: 3, day: 1 });
  assert.deepEqual(anniversaryInYear(2, 29, 2024), { month: 2, day: 29 });
  const age = calculateExactAge('2000-02-29', '2025-03-01');
  assert.equal(age.years, 25);
  assert.equal(age.months, 0);
  assert.equal(age.days, 0);
}

// TEST 5 — Month-end clamp
{
  assert.equal(clampDay(2026, 2, 31), 28);
  assert.equal(clampDay(2024, 2, 31), 29);
  assert.equal(getDaysInMonth(2026, 4), 30);
  const m = subtractCalendarMonths(2026, 3, 31, 1);
  assert.deepEqual(m, { year: 2026, month: 2, day: 28 });
  const leap = subtractCalendarMonths(2024, 3, 31, 1);
  assert.deepEqual(leap, { year: 2024, month: 2, day: 29 });
  // Jan 31 − 1 month → Dec 31 previous year
  assert.deepEqual(subtractCalendarMonths(2026, 1, 31, 1), {
    year: 2025,
    month: 12,
    day: 31,
  });
}

// TEST 6 — Age in days
{
  assert.equal(calculateTotalDays('2000-01-15', '2026-12-07', false), 9823);
}

// TEST 7 — Next birthday
{
  const next = calculateNextBirthday('2000-01-15', '2026-12-07');
  assert.equal(next.iso, '2027-01-15');
  assert.equal(next.daysUntil, 39);
}

// TEST 8 — Hours and minutes
{
  const withTime = calculateAgeWithTime(
    '2000-01-15',
    '10:00',
    '2026-12-07',
    '18:30',
  );
  assert.equal(withTime.years, 26);
  assert.equal(withTime.months, 10);
  assert.equal(withTime.days, 22);
  assert.equal(withTime.hours, 8);
  assert.equal(withTime.minutes, 30);

  // Borrow across midnight (ref time before birth time)
  const borrow = calculateAgeWithTime(
    '2000-01-15',
    '22:00',
    '2026-12-07',
    '08:00',
  );
  assert.equal(borrow.years, 26);
  assert.equal(borrow.months, 10);
  assert.equal(borrow.days, 21);
  assert.equal(borrow.hours, 10);
  assert.equal(borrow.minutes, 0);

  assert.match(
    formatAgeBreakdown(withTime),
    /26 years, 10 months, 22 days, 8 hours, 30 minutes/,
  );
}

// TEST 9 — Validation
{
  const empty = evaluateAgeToBirthday(
    base({ mode: 'ageToBirthday', years: '', months: '', days: '' }),
  );
  assert.ok(empty.errors.form || empty.errors.years);

  const neg = evaluateAgeToBirthday(
    base({ mode: 'ageToBirthday', years: '-1', months: '0', days: '0' }),
  );
  assert.ok(neg.errors.years);

  const future = evaluateAgeToBirthday(
    base({
      mode: 'birthdayToAge',
      dateOfBirth: '2030-01-01',
      referenceDate: '2026-12-07',
    }),
  );
  assert.ok(future.errors.dateOfBirth);

  const badRef = evaluateAgeToBirthday(
    base({ mode: 'birthdayToAge', dateOfBirth: '2000-01-15', referenceDate: 'bad' }),
  );
  assert.ok(badRef.errors.referenceDate);

  const badTime = evaluateAgeToBirthday(
    base({
      mode: 'birthdayToAge',
      dateOfBirth: '2000-01-15',
      countHoursMinutes: true,
      birthTime: '25:00',
      referenceTime: '12:00',
    }),
  );
  assert.ok(badTime.errors.birthTime);
}

// TEST 10 — Clear / reload
{
  const cleared = clearAgeToBirthdayCalculator('ageToBirthday');
  assert.equal(cleared.years, '');
  assert.equal(cleared.dateOfBirth, '');
  assert.equal(cleared.countHoursMinutes, false);
  assert.ok(cleared.referenceDate);

  const reset = resetAgeToBirthdayCalculator('birthdayToAge');
  assert.equal(reset.dateOfBirth, '2000-01-15');
  assert.ok(reset.referenceDate);
}

// WORKED_EXAMPLE lock
{
  const r = calculateAgeToBirthday({ ...WORKED_EXAMPLE.inputs });
  assert.equal(r.mode, WORKED_EXAMPLE.outputs.mode);
  assert.equal(r.dateOfBirthIso, WORKED_EXAMPLE.outputs.dateOfBirthIso);
  assert.equal(r.dateOfBirthLabel, WORKED_EXAMPLE.outputs.dateOfBirthLabel);
  assert.equal(r.dateOfBirthWeekday, WORKED_EXAMPLE.outputs.dateOfBirthWeekday);
  assert.equal(r.referenceDateIso, WORKED_EXAMPLE.outputs.referenceDateIso);
  assert.equal(r.referenceDateLabel, WORKED_EXAMPLE.outputs.referenceDateLabel);
  assert.equal(r.age.years, WORKED_EXAMPLE.outputs.age.years);
  assert.equal(r.age.months, WORKED_EXAMPLE.outputs.age.months);
  assert.equal(r.age.days, WORKED_EXAMPLE.outputs.age.days);
  assert.equal(r.age.hours, WORKED_EXAMPLE.outputs.age.hours);
  assert.equal(r.age.minutes, WORKED_EXAMPLE.outputs.age.minutes);
  assert.equal(r.ageLabel, WORKED_EXAMPLE.outputs.ageLabel);
  assert.equal(r.totalDays, WORKED_EXAMPLE.outputs.totalDays);
  assert.equal(r.totalWeeks, WORKED_EXAMPLE.outputs.totalWeeks);
  assert.equal(r.weekRemainderDays, WORKED_EXAMPLE.outputs.weekRemainderDays);
  assert.equal(r.totalMonths, WORKED_EXAMPLE.outputs.totalMonths);
  assert.equal(r.nextBirthdayIso, WORKED_EXAMPLE.outputs.nextBirthdayIso);
  assert.equal(r.nextBirthdayLabel, WORKED_EXAMPLE.outputs.nextBirthdayLabel);
  assert.equal(r.nextBirthdayWeekday, WORKED_EXAMPLE.outputs.nextBirthdayWeekday);
  assert.equal(r.daysUntilBirthday, WORKED_EXAMPLE.outputs.daysUntilBirthday);
  assert.equal(r.primaryLabel, WORKED_EXAMPLE.outputs.primaryLabel);
  assert.equal(r.primaryValue, WORKED_EXAMPLE.outputs.primaryValue);
}

console.log('age-to-birthday calculation.test.ts: all assertions passed');
