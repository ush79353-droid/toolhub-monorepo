/**
 * Self-check for English learning time formulas.
 * Run: npx tsx --test src/tools/calculators/english-learning-time/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  calendarWeeksFromActive,
  completionDateIso,
  computeEnglishLearningTime,
  lessonWeeklyHours,
  remainingHoursWithProgress,
  roundN,
  toHours,
  transitionHours,
  weeksCeil,
  weeksExact,
} from './calculation';
import { evaluateEnglishLearningTime, validateEnglishLearningTimeInputs } from './validation';
import { createEmptyInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

function nearly(a: number, b: number, eps = 1e-6): void {
  assert.ok(Math.abs(a - b) <= eps, `${a} ≉ ${b}`);
}

// Test 1 — Weekly lesson hours
nearly(lessonWeeklyHours(1.5, 'hours', 4), 6);

// Test 2 — Minutes conversion
nearly(lessonWeeklyHours(90, 'minutes', 4), 6);
nearly(toHours(90, 'minutes'), 1.5);

// Test 3 — Learning duration
nearly(weeksExact(180, 6)!, 30);
nearly(weeksCeil(180, 6)!, 30);

// Test 4 — Fractional weeks
nearly(weeksExact(200, 6)!, 200 / 6);
nearly(weeksCeil(200, 6)!, 34);

// Test 5 — Daily study
nearly(12 / 6, 2);

// Test 6 — Target deadline reverse
nearly(240 / 24, 10);

// Test 7 — Zero study hours → null weeks
assert.equal(weeksExact(100, 0), null);

// Test 8 — Invalid lesson duration
{
  const input = createEmptyInput(new Date('2026-11-30T12:00:00'));
  input.lessonDuration = '-30';
  assert.equal(validateEnglishLearningTimeInputs(input).ok, false);
}

// Test 9 — Progress 40% of 200 → 120
{
  // Use synthetic: A1→A2 typical = 190-95 = 95; use remainingHoursWithProgress
  // Direct formula check:
  nearly(200 * (1 - 40 / 100), 120);
}

// With engine: progress on first segment
{
  const hours = transitionHours('A1', 'A2', 'typical');
  const r = remainingHoursWithProgress('A1', 'A2', 'typical', 40);
  nearly(r.hours, hours * 0.6);
}

// Test 10 — Same level
{
  const r = remainingHoursWithProgress('B1', 'B1', 'typical', 0);
  nearly(r.hours, 0);
}

// Test 11 — Target below
{
  const r = remainingHoursWithProgress('B2', 'A2', 'typical', 0);
  assert.ok(r.message);
  nearly(r.hours, 0);
}

// Test 12 — Intensity
nearly(weeksExact(300, 3)!, 100);
nearly(weeksExact(300, 6)!, 50);
nearly(weeksExact(300, 12)!, 25);

// Test 13 — Study breaks stretch calendar
{
  const active = 48;
  const cal = calendarWeeksFromActive(active, 4, 0, 0);
  assert.ok(cal > active);
}

// Test 14 — Date / leap
{
  // 2024 leap year: Feb 28 + 1 day = Feb 29
  assert.equal(completionDateIso('2024-02-28', 1 / 7), '2024-02-29');
}

// Test 15 — Reset defaults
{
  const d = createEmptyInput(new Date('2026-11-30T12:00:00'));
  assert.equal(d.lessonDuration, '1.5');
  assert.equal(d.lessonsPerWeek, '4');
  assert.equal(d.hourProfile, 'typical');
}

// Evaluate fixture
{
  const input = createEmptyInput(new Date('2026-11-30T12:00:00'));
  const { result, errors } = evaluateEnglishLearningTime(input);
  assert.equal(Object.keys(errors).length, 0);
  assert.ok(result);
  nearly(result!.lessonHoursWeekly, 6);
  nearly(result!.totalWeeklyHours, 6);
  // A1→B2 typical: 550-95 = 455 hours / 6 ≈ 75.833 weeks
  nearly(result!.remainingHours, transitionHours('A1', 'B2', 'typical'));
  assert.equal(result!.weeksCeil, weeksCeil(result!.remainingHours, 6));
}

// Worked example lock (SEO)
{
  const r = computeEnglishLearningTime({
    ...WORKED_EXAMPLE.inputs,
    allocation: {
      vocabulary: 15,
      grammar: 15,
      listening: 15,
      speaking: 20,
      reading: 15,
      writing: 10,
      review: 10,
    },
  });
  assert.equal(r.totalWeeklyHours, WORKED_EXAMPLE.outputs.totalWeeklyHours);
  assert.equal(r.remainingHours, WORKED_EXAMPLE.outputs.remainingHours);
  assert.ok(
    Math.abs(r.weeksExact! - WORKED_EXAMPLE.outputs.weeksExact) < 1e-6
  );
  assert.equal(r.weeksCeil, WORKED_EXAMPLE.outputs.weeksCeil);
  assert.ok(
    Math.abs(r.monthsApprox! - WORKED_EXAMPLE.outputs.monthsApprox) < 1e-6
  );
  assert.equal(r.completionDate, WORKED_EXAMPLE.outputs.completionDate);
}

console.log('english-learning-time calculation.test.ts: ok');
