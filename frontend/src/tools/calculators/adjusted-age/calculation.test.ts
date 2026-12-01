import assert from 'node:assert/strict';
import {
  addCalendarMonths,
  calculateAdjustedAge,
  FULL_TERM_DAYS,
  gestationalAgeTotalDays,
} from './calculation';
import { addDaysToIsoDate } from '../edd/calculation';

// Prompt fixture: 32 weeks at birth, 12 weeks elapsed → 4 weeks corrected
{
  const birth = '2026-01-01';
  const current = addDaysToIsoDate(birth, 12 * 7);
  const r = calculateAdjustedAge({
    currentDate: current,
    birthDate: birth,
    method: 'gestational',
    gestationalWeeks: 32,
    gestationalDays: 0,
    dueDate: '',
  });
  assert.ok(r);
  assert.equal(r!.chronologicalDays, 84);
  assert.equal(r!.daysEarly, FULL_TERM_DAYS - gestationalAgeTotalDays(32, 0));
  assert.equal(r!.daysEarly, 56);
  assert.equal(r!.adjustedDays, 28);
  assert.equal(r!.adjustedWeeks, 4);
  assert.equal(r!.adjustedDaysRemainder, 0);
}

// Due-date method equivalence
{
  const birth = '2026-01-01';
  const due = addDaysToIsoDate(birth, 56);
  const current = addDaysToIsoDate(birth, 84);
  const r = calculateAdjustedAge({
    currentDate: current,
    birthDate: birth,
    method: 'dueDate',
    gestationalWeeks: null,
    gestationalDays: null,
    dueDate: due,
  });
  assert.ok(r);
  assert.equal(r!.adjustedDays, 28);
  assert.equal(r!.dueDateIso, due);
}

// Leap day + calendar months
{
  assert.equal(addCalendarMonths('2024-01-31', 1), '2024-02-29');
  assert.equal(addCalendarMonths('2025-01-31', 1), '2025-02-28');
  const birth = '2024-02-29';
  const due = addDaysToIsoDate(birth, 56);
  const current = addDaysToIsoDate(birth, 84);
  const r = calculateAdjustedAge({
    currentDate: current,
    birthDate: birth,
    method: 'dueDate',
    gestationalWeeks: null,
    gestationalDays: null,
    dueDate: due,
  });
  assert.ok(r);
  assert.equal(r!.adjusted18MonthsIso, addCalendarMonths(due, 18));
  assert.equal(r!.adjusted22MonthsIso, addCalendarMonths(due, 22));
}

// Future current vs birth rejected by validation path (engine returns null for negative chrono)
{
  const r = calculateAdjustedAge({
    currentDate: '2026-01-01',
    birthDate: '2026-02-01',
    method: 'gestational',
    gestationalWeeks: 32,
    gestationalDays: 0,
    dueDate: '',
  });
  assert.equal(r, null);
}

console.log('adjusted-age calculation.test.ts: ok');
