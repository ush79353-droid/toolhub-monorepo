/**
 * Gestational Age Calculator — assert-based engine check.
 * Run: npx tsx src/tools/calculators/gestational-age/calculation.test.ts
 */
import assert from 'node:assert/strict';
import {
  calculateGestationalAge,
  formatGestationalAge,
  localTodayIso,
} from './calculation';
import {
  addDaysToIsoDate,
  daysBetweenUtc,
  gestationalAgeDaysFromEdd,
} from '../edd/calculation';
import { createExampleInput } from './types';
import { validateGestationalAgeInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function assertOk(cond: unknown, msg: string): asserts cond {
  if (!cond) throw new Error(msg);
}

const today = localTodayIso();

// Fixtures from spec
{
  const r = calculateGestationalAge({
    dueDate: today,
    currentDate: today,
    gaDisplayUnit: 'weeksDays',
  });
  assertOk(r?.weeks === 40 && r?.daysRemainder === 0, 'EDD today → 40w0d');
}

{
  const edd = '2026-07-01';
  const current = addDaysToIsoDate(edd, -7);
  const r = calculateGestationalAge({
    dueDate: edd,
    currentDate: current,
    gaDisplayUnit: 'weeksDays',
  });
  assertOk(r?.weeks === 39 && r?.daysRemainder === 0, '7 days before EDD → 39w0d');
}

// Formula: 280 + (current − EDD)
assertOk(
  gestationalAgeDaysFromEdd('2026-12-01', '2026-11-23') === 280 - 8,
  'day diff',
);
assertOk(daysBetweenUtc('2024-02-28', '2024-03-01') === 2, 'leap span');

// Negative age → clamped display, flagged
{
  const r = calculateGestationalAge({
    dueDate: '2026-10-01',
    currentDate: '2025-01-01',
    gaDisplayUnit: 'weeksDays',
  });
  assertOk(r?.beforeConception && r.weeks === 0, 'negative clamp');
}

// Year rollover
assertOk(
  gestationalAgeDaysFromEdd('2027-01-01', '2026-06-01') != null,
  'year rollover',
);

// Clear either date → no result
{
  const v1 = validateGestationalAgeInput({
    dueDate: '',
    currentDate: today,
    gaDisplayUnit: 'weeksDays',
  });
  assertOk(!v1.result, 'blank EDD');
  const v2 = validateGestationalAgeInput({
    dueDate: today,
    currentDate: '',
    gaDisplayUnit: 'weeksDays',
  });
  assertOk(!v2.result, 'blank current');
}

// Example input
{
  const v = validateGestationalAgeInput(createExampleInput(today));
  assertOk(v.isValid && v.result?.weeks === 40, 'example');
}

assertOk(formatGestationalAge(273, 'days') === '273 days', 'days unit');

{
  const r = calculateGestationalAge(WORKED_EXAMPLE.inputs);
  assertOk(r != null, 'worked example result');
  assert.equal(r.gestationalAgeDays, WORKED_EXAMPLE.outputs.gestationalAgeDays);
  assert.equal(r.weeks, WORKED_EXAMPLE.outputs.weeks);
  assert.equal(r.daysRemainder, WORKED_EXAMPLE.outputs.daysRemainder);
  assert.equal(
    r.formattedGestationalAge,
    WORKED_EXAMPLE.outputs.formattedGestationalAge,
  );
}

console.log('gestational-age calculation.test.ts: ok');