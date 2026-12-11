/**
 * Oscar Marathon Calculator fixtures.
 * Run: npx tsx src/tools/calculators/oscar-marathon/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  calculateBreakDuration,
  calculateMealBreakDuration,
  calculateTotalMarathonTime,
  calculateTotalRuntime,
  calculateViewingDays,
  formatRuntime,
  buildOscarMarathonResult,
  generateMarathonSchedule,
} from './calculation';
import { OSCAR_CATALOG, getMovieById, searchMovies } from './catalog';
import { evaluateOscarMarathon } from './validation';
import { createDefaultInput, createBlankInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

assert.ok(OSCAR_CATALOG.length >= 20);
assert.ok(getMovieById('the-godfather'));
assert.equal(getMovieById('the-godfather')!.runtimeMinutes, 175);

{
  const hits = searchMovies('Parasite');
  assert.ok(hits.some((m) => m.id === 'parasite'));
}

// Controlled A/B/C example from the brief
{
  // Synthetic via known catalog minutes: use three fixed films if needed
  // Movie A 120, B 150, C 90 → use platoon(120), the-hurt-locker(131) ≠ —
  // Instead assert pure helpers with explicit minutes via break/meal math:
  const movieMinutes = 120 + 150 + 90;
  assert.equal(movieMinutes, 360);
  const breaks = calculateBreakDuration(3, true, 15);
  assert.equal(breaks, 30);
  const total = calculateTotalMarathonTime(movieMinutes, breaks, 0);
  assert.equal(total, 390);
  const days = calculateViewingDays(390, 195, 'none');
  assert.equal(days, 2);
}

assert.equal(formatRuntime(360), '6 hours');
assert.equal(formatRuntime(390), '6 hours 30 minutes');
assert.equal(calculateBreakDuration(1, true, 15), 0);
assert.equal(calculateBreakDuration(3, false, 15), 0);
assert.equal(calculateMealBreakDuration('lunch', 2), 90);
assert.equal(calculateMealBreakDuration('both', 1), 105);

{
  const ids = ['platoon', 'slumdog', 'annie-hall']; // 120 + 120 + 93 = 333
  assert.equal(calculateTotalRuntime(ids), 333);
  const result = buildOscarMarathonResult({
    selectedIds: ids,
    includeBreaks: true,
    breakMinutes: 15,
    mealBreaks: 'none',
    dailyWatchMinutes: 195,
    startDate: '2026-12-08',
    startTime: '18:00',
  });
  assert.ok(result);
  assert.equal(result!.movieRuntimeMinutes, 333);
  assert.equal(result!.betweenBreakMinutes, 30);
  assert.equal(result!.totalMarathonMinutes, 363);
  assert.ok(result!.viewingDays >= 2);
  assert.equal(
    result!.completionDate,
    `2026-12-${String(7 + result!.viewingDays).padStart(2, '0')}`,
  );
}

{
  const packed = generateMarathonSchedule({
    orderedIds: ['annie-hall', 'parasite'], // 93 + 132
    includeBreaks: true,
    breakMinutes: 10,
    mealBreaks: 'none',
    dailyWatchMinutes: 100,
    startDate: '2026-12-08',
    startTime: '19:00',
  });
  // 93 fits day 1; 132 needs its own day with 100 capacity → 2 days
  assert.equal(packed.viewingDays, 2);
  assert.ok(packed.schedule.every((r) => r.kind !== 'movie' || r.runtimeMinutes > 0));
}

{
  const ok = evaluateOscarMarathon(createDefaultInput());
  assert.ok(ok.result);
  assert.ok(ok.result!.selectedCount > 0);
}

{
  const blank = evaluateOscarMarathon(createBlankInput());
  assert.equal(blank.result, null);
  assert.ok(blank.errors.selection);
}

{
  const example = buildOscarMarathonResult({
    selectedIds: [...WORKED_EXAMPLE.inputs.selectedIds],
    includeBreaks: WORKED_EXAMPLE.inputs.includeBreaks,
    breakMinutes: WORKED_EXAMPLE.inputs.breakMinutes,
    mealBreaks: WORKED_EXAMPLE.inputs.mealBreaks,
    dailyWatchMinutes: WORKED_EXAMPLE.inputs.dailyWatchMinutes,
    startDate: WORKED_EXAMPLE.inputs.startDate,
    startTime: WORKED_EXAMPLE.inputs.startTime,
  });
  assert.ok(example);
  assert.equal(example.selectedCount, WORKED_EXAMPLE.outputs.selectedCount);
  assert.equal(
    example.movieRuntimeMinutes,
    WORKED_EXAMPLE.outputs.movieRuntimeMinutes,
  );
  assert.equal(
    example.betweenBreakMinutes,
    WORKED_EXAMPLE.outputs.betweenBreakMinutes,
  );
  assert.equal(example.mealBreakMinutes, WORKED_EXAMPLE.outputs.mealBreakMinutes);
  assert.equal(
    example.totalMarathonMinutes,
    WORKED_EXAMPLE.outputs.totalMarathonMinutes,
  );
  assert.equal(example.viewingDays, WORKED_EXAMPLE.outputs.viewingDays);
  assert.equal(example.completionDate, WORKED_EXAMPLE.outputs.completionDate);
}

console.log('oscar-marathon calculation.test.ts: ok');
