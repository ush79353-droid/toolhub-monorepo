import assert from 'node:assert/strict';
import {
  calculateCombined,
  calculateMovies,
  calculateReading,
  completionAfterSessions,
  pagesPerMinute,
  resolveBookOrder,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateLordOfTheRings } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

// Reading example: 1200 pages @ 0.5 ppm, 60 min/day → 40 days
{
  const r = calculateReading({
    selectedBooks: ['a'],
    bookPages: { fellowship: 1200 },
    order: ['fellowship'],
    pagesPerMinute: 0.5,
    dailyReadingMinutes: 60,
    startDate: '2026-01-01',
    weekdays: [true, true, true, true, true, true, true],
  });
  assert.equal(r.totalPages, 1200);
  assert.equal(r.totalReadingMinutes, 2400);
  assert.equal(r.requiredReadingDays, 40);
  assert.equal(r.readingCompletionDate, '2026-02-09');
}

// Zero speed
{
  const r = calculateReading({
    selectedBooks: ['fellowship'],
    bookPages: { fellowship: 100 },
    order: ['fellowship'],
    pagesPerMinute: 0,
    dailyReadingMinutes: 60,
    startDate: '2026-01-01',
    weekdays: [true, true, true, true, true, true, true],
  });
  assert.equal(r.requiredReadingDays, null);
  assert.ok(r.warnings.length > 0);
}

// Speed presets
assert.equal(pagesPerMinute('normal', 0, 'ppm'), 0.5);
assert.equal(pagesPerMinute('custom', 30, 'pph'), 0.5);

// Order
assert.deepEqual(
  resolveBookOrder(
    ['return-king', 'hobbit', 'fellowship'],
    'publication',
    []
  ),
  ['hobbit', 'fellowship', 'return-king']
);

// Movies: 600 runtime, 4 breaks of 15 if 5 movies with break after each except last
{
  const m = calculateMovies({
    selectedMovies: ['fotr', 'ttt', 'rotk'],
    edition: 'theatrical',
    runtimes: { fotr: 200, ttt: 200, rotk: 200 },
    breakMinutes: 15,
    breakAfterEachMovie: true,
    dailyWatchingMinutes: 660,
    startDate: '2026-06-01',
    startTime: '10:00',
    weekdays: [true, true, true, true, true, true, true],
  });
  assert.equal(m.totalRuntimeMinutes, 600);
  assert.equal(m.totalBreakMinutes, 30); // 2 breaks
  assert.equal(m.totalMarathonMinutes, 630);
}

// Zero breaks
{
  const m = calculateMovies({
    selectedMovies: ['fotr'],
    edition: 'theatrical',
    runtimes: { fotr: 178 },
    breakMinutes: 15,
    breakAfterEachMovie: false,
    dailyWatchingMinutes: 200,
    startDate: '2026-06-01',
    startTime: '18:00',
    weekdays: [true, true, true, true, true, true, true],
  });
  assert.equal(m.totalBreakMinutes, 0);
  assert.equal(m.totalMarathonMinutes, 178);
}

// Session scheduling includes start day
{
  const d = completionAfterSessions(
    '2026-01-01',
    1,
    [true, true, true, true, true, true, true]
  );
  assert.equal(d?.completionDate, '2026-01-01');
}

// Parallel combined
{
  const c = calculateCombined({
    scheduleMode: 'parallel',
    reading: {
      totalReadingMinutes: 120,
      requiredReadingDays: 2,
      readingCompletionDate: '2026-01-02',
    },
    movies: {
      totalMarathonMinutes: 180,
      requiredWatchingDays: 3,
      movieCompletionDate: '2026-01-03',
    },
    startDate: '2026-01-01',
    readingWeekdays: [true, true, true, true, true, true, true],
    watchingWeekdays: [true, true, true, true, true, true, true],
    dailyReadingMinutes: 60,
    dailyWatchingMinutes: 60,
  });
  assert.equal(c.totalScheduledDays, 3);
  assert.equal(c.overallCompletionDate, '2026-01-03');
}

// Sequential combined
{
  const c = calculateCombined({
    scheduleMode: 'sequential',
    reading: {
      totalReadingMinutes: 60,
      requiredReadingDays: 1,
      readingCompletionDate: '2026-01-01',
    },
    movies: {
      totalMarathonMinutes: 60,
      requiredWatchingDays: 1,
      movieCompletionDate: '2026-01-01',
    },
    startDate: '2026-01-01',
    readingWeekdays: [true, true, true, true, true, true, true],
    watchingWeekdays: [true, true, true, true, true, true, true],
    dailyReadingMinutes: 60,
    dailyWatchingMinutes: 60,
  });
  assert.equal(c.overallCompletionDate, '2026-01-02');
}

// Default evaluate books mode
{
  const { result, errors } = evaluateLordOfTheRings(createEmptyInput());
  assert.equal(errors.form, undefined);
  assert.ok(result);
  assert.ok((result!.totalPages ?? 0) > 0);
  assert.ok((result!.requiredReadingDays ?? 0) > 0);
  assert.ok(result!.readingCompletionDate);
}

// Empty books
{
  const input = createEmptyInput();
  input.selectedBooks = [];
  const { result, errors } = evaluateLordOfTheRings(input);
  assert.ok(errors.books);
  assert.equal(result, null);
}

{
  const example = calculateReading(WORKED_EXAMPLE.inputs);
  assert.equal(example.totalPages, WORKED_EXAMPLE.outputs.totalPages);
  assert.equal(
    example.totalReadingMinutes,
    WORKED_EXAMPLE.outputs.totalReadingMinutes,
  );
  assert.equal(
    example.requiredReadingDays,
    WORKED_EXAMPLE.outputs.requiredReadingDays,
  );
  assert.equal(
    example.readingCompletionDate,
    WORKED_EXAMPLE.outputs.readingCompletionDate,
  );
  assert.equal(example.avgDaysPerBook, WORKED_EXAMPLE.outputs.avgDaysPerBook);
}

console.log('lord-of-the-rings calculation.test.ts: ok');
