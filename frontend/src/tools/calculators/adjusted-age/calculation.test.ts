import assert from 'node:assert/strict';
import {
  addCalendarMonths,
  calculateAdjustedAge,
  FULL_TERM_DAYS,
  gestationalAgeTotalDays,
} from './calculation';
import { addDaysToIsoDate } from '../edd/calculation';
import { WORKED_EXAMPLE } from './worked-example';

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

{
  const example = calculateAdjustedAge({
    currentDate: WORKED_EXAMPLE.inputs.currentDate,
    birthDate: WORKED_EXAMPLE.inputs.birthDate,
    method: WORKED_EXAMPLE.inputs.method,
    gestationalWeeks: WORKED_EXAMPLE.inputs.gestationalWeeks,
    gestationalDays: WORKED_EXAMPLE.inputs.gestationalDays,
    dueDate: WORKED_EXAMPLE.inputs.dueDate,
  });
  assert.ok(example);
  assert.equal(example!.chronologicalDays, WORKED_EXAMPLE.outputs.chronologicalDays);
  assert.equal(example!.daysEarly, WORKED_EXAMPLE.outputs.daysEarly);
  assert.equal(example!.adjustedDays, WORKED_EXAMPLE.outputs.adjustedDays);
  assert.equal(example!.adjustedWeeks, WORKED_EXAMPLE.outputs.adjustedWeeks);
  assert.equal(
    example!.adjustedDaysRemainder,
    WORKED_EXAMPLE.outputs.adjustedDaysRemainder,
  );
  assert.equal(example!.dueDateIso, WORKED_EXAMPLE.outputs.dueDateIso);
  assert.equal(example!.formattedAdjusted, WORKED_EXAMPLE.outputs.formattedAdjusted);
}

console.log('adjusted-age calculation.test.ts: ok');
