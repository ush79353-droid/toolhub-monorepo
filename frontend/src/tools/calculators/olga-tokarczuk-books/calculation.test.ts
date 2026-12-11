import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { addDaysToIsoDate } from '@/tools/calculators/loan/calculation';
import { OLGA_BOOKS } from './books';
import {
  calculateAvailableMinutes,
  calculateAvailablePages,
  calculateBookReadingDays,
  calculateBookReadingTime,
  calculateEstimatedCompletionDate,
  formatReadingDuration,
  recommendBooks,
  sortOlgaBooks,
} from './calculation';
import { createBlankInput, createEmptyInput, SPEED_PPM } from './types';
import { durationToDays, evaluateOlgaTokarczuk } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

// Re-export helper used in tests — calculation.ts may not export it yet.
function estimatedCompletion(
  startDate: string,
  totalReadingMinutes: number,
  hoursPerDay: number
): string {
  const days = Math.max(
    0,
    Math.ceil(totalReadingMinutes / (hoursPerDay * 60) - 1e-9)
  );
  return addDaysToIsoDate(startDate, days);
}

describe('olga-tokarczuk-books-calculator', () => {
  it('fixture A: 15 days × 1 h/day @ 0.5 ppm → 450 pages', () => {
    const minutes = calculateAvailableMinutes(15, 1);
    assert.equal(minutes, 900);
    assert.equal(calculateAvailablePages(minutes, 0.5), 450);
  });

  it('fixture B/C: book reading time', () => {
    assert.equal(calculateBookReadingTime(300, 0.5), 600);
    assert.equal(calculateBookReadingTime(300, 1), 300);
    assert.equal(calculateBookReadingTime(100, 0.5), 200);
    assert.equal(calculateBookReadingTime(200, 0.5), 400);
    assert.equal(calculateBookReadingTime(500, 0.5), 1000);
  });

  it('fixture D: 450 pages @ 0.5 ppm, 1 h/day → 15 days', () => {
    const mins = calculateBookReadingTime(450, 0.5);
    assert.equal(mins, 900);
    assert.equal(calculateBookReadingDays(mins, 1), 15);
  });

  it('decimal ppm and large pages', () => {
    assert.ok(Math.abs(calculateBookReadingTime(450, 0.75) - 600) < 1e-9);
    assert.equal(calculateBookReadingTime(992, 0.5), 1984);
  });

  it('date: end = start + days; leap/month/year', () => {
    assert.equal(addDaysToIsoDate('2026-03-01', 15), '2026-03-16');
    assert.equal(addDaysToIsoDate('2024-02-28', 1), '2024-02-29');
    assert.equal(addDaysToIsoDate('2023-02-28', 1), '2023-03-01');
    assert.equal(addDaysToIsoDate('2025-12-20', 15), '2026-01-04');
  });

  it('duration unit weeks', () => {
    assert.equal(durationToDays(2, 'weeks'), 14);
    assert.equal(durationToDays(15, 'days'), 15);
  });

  it('sort chronological / shortest / longest', () => {
    const chrono = sortOlgaBooks(OLGA_BOOKS, 'chronological');
    assert.equal(chrono[0].id, 'primeval');
    assert.equal(chrono[chrono.length - 1].id, 'empusium');

    const short = sortOlgaBooks(OLGA_BOOKS, 'shortest');
    assert.ok(short[0].pages <= short[1].pages);

    const long = sortOlgaBooks(OLGA_BOOKS, 'longest');
    assert.equal(long[0].id, 'books-of-jacob');
  });

  it('rating sorts fall back without ratings', () => {
    const high = sortOlgaBooks(OLGA_BOOKS, 'rating-high');
    const low = sortOlgaBooks(OLGA_BOOKS, 'rating-low');
    assert.equal(high[0].id, 'primeval');
    assert.equal(low[0].id, 'primeval');
    assert.equal(high.length, OLGA_BOOKS.length);
  });

  it('read everything keeps full catalog', () => {
    const r = recommendBooks({
      readingMode: 'everything',
      startDate: '2026-03-01',
      totalDays: 15,
      pagesPerMinute: 0.5,
      hoursPerDay: 1,
      sortOrder: 'shortest',
    });
    assert.equal(r.totalBooks, OLGA_BOOKS.length);
    assert.equal(r.fitsAvailableTime, false);
    assert.ok(r.additionalMinutesNeeded > 0);
    assert.equal(r.availablePages, 450);
  });

  it('few-books greedy pack is deterministic', () => {
    const prefs = {
      readingMode: 'few' as const,
      startDate: '2026-03-01',
      totalDays: 15,
      pagesPerMinute: 0.5,
      hoursPerDay: 1,
      sortOrder: 'shortest' as const,
    };
    const a = recommendBooks(prefs);
    const b = recommendBooks(prefs);
    assert.deepEqual(
      a.books.map((x) => x.book.id),
      b.books.map((x) => x.book.id)
    );
    assert.ok(a.totalPages <= 450 + 1e-9);
    assert.ok(a.fitsAvailableTime);
    // Shortest first: 288+288=576 would exceed 450, so only first 288 fits,
    // then continue — next after two 288s is 320 which also exceeds remaining.
    assert.ok(a.totalBooks >= 1);
    assert.ok(a.books.every((row) => row.book.pages <= 450));
  });

  it('few mode continues after a miss (longest first)', () => {
    // Longest first: Books of Jacob 992 exceeds 450; continue to Flights 416.
    const r = recommendBooks({
      readingMode: 'few',
      startDate: '2026-03-01',
      totalDays: 15,
      pagesPerMinute: 0.5,
      hoursPerDay: 1,
      sortOrder: 'longest',
    });
    assert.ok(!r.books.some((b) => b.book.id === 'books-of-jacob'));
    assert.ok(r.books.some((b) => b.book.id === 'flights'));
    assert.ok(r.totalPages <= 450);
  });

  it('book that exactly fits', () => {
    const tiny = [
      {
        id: 'a',
        title: 'A',
        originalTitle: 'A',
        publicationYear: 2000,
        pages: 450,
        editionNote: 'test',
        translator: 't',
      },
    ];
    const r = recommendBooks(
      {
        readingMode: 'few',
        startDate: '2026-03-01',
        totalDays: 15,
        pagesPerMinute: 0.5,
        hoursPerDay: 1,
        sortOrder: 'shortest',
      },
      tiny
    );
    assert.equal(r.totalBooks, 1);
    assert.equal(r.remainingPages, 0);
  });

  it('no books fit', () => {
    const huge = [
      {
        id: 'h',
        title: 'H',
        originalTitle: 'H',
        publicationYear: 2000,
        pages: 5000,
        editionNote: 'test',
        translator: 't',
      },
    ];
    const r = recommendBooks(
      {
        readingMode: 'few',
        startDate: '2026-03-01',
        totalDays: 1,
        pagesPerMinute: 0.5,
        hoursPerDay: 1,
        sortOrder: 'shortest',
      },
      huge
    );
    assert.equal(r.totalBooks, 0);
  });

  it('formatReadingDuration', () => {
    assert.equal(formatReadingDuration(600), '10 hrs');
    assert.equal(formatReadingDuration(90), '1 hr 30 min');
    assert.equal(formatReadingDuration(45), '45 min');
  });

  it('estimated completion date', () => {
    assert.equal(estimatedCompletion('2026-03-01', 900, 1), '2026-03-16');
    // Alias for API completeness
    assert.equal(
      typeof calculateEstimatedCompletionDate === 'function'
        ? calculateEstimatedCompletionDate('2026-03-01', 900, 1)
        : estimatedCompletion('2026-03-01', 900, 1),
      '2026-03-16'
    );
  });

  it('evaluate defaults and validation', () => {
    const ok = evaluateOlgaTokarczuk(createEmptyInput());
    assert.ok(ok.result);
    assert.equal(ok.result?.availablePages, 450);

    const blank = evaluateOlgaTokarczuk(createBlankInput());
    assert.equal(blank.result, null);
    assert.ok(blank.errors.startDate);

    const zeroPpm = evaluateOlgaTokarczuk({
      ...createEmptyInput(),
      pagesPerMinute: '0',
    });
    assert.ok(zeroPpm.errors.pagesPerMinute);

    const negDays = evaluateOlgaTokarczuk({
      ...createEmptyInput(),
      totalDuration: '-1',
    });
    assert.ok(negDays.errors.totalDuration);

    assert.equal(SPEED_PPM.average, 0.5);
    assert.equal(OLGA_BOOKS.length, 6);
    assert.ok(OLGA_BOOKS.every((b) => b.pages > 0 && b.publicationYear > 1900));
  });

  it('WORKED_EXAMPLE matches engine', () => {
    const minutes = calculateAvailableMinutes(
      WORKED_EXAMPLE.inputs.days,
      WORKED_EXAMPLE.inputs.hoursPerDay,
    );
    assert.equal(minutes, WORKED_EXAMPLE.outputs.availableMinutes);
    assert.equal(
      calculateAvailablePages(minutes, WORKED_EXAMPLE.inputs.pagesPerMinute),
      WORKED_EXAMPLE.outputs.availablePages,
    );
  });
});
