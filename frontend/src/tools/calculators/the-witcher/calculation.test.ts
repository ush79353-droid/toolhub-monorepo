import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateBookReadingTime,
  calculateReadingDays,
  calculateReadingProgress,
  calculateTotalPages,
  calculateWitcher,
  completionAfterSessions,
  getChronologicalOrder,
  getPublicationOrder,
  minutesPerPageForSpeed,
  resolveBookOrder,
  toMinutes,
} from './calculation';
import {
  createEmptyInput,
  EXAMPLE_PATCH,
  MAIN_SAGA_IDS,
  SHORT_STORY_IDS,
  WITCHER_BOOKS,
} from './types';
import { evaluateWitcher } from './validation';

describe('the-witcher', () => {
  it('book dataset has nine core titles', () => {
    assert.equal(WITCHER_BOOKS.length, 9);
    assert.ok(WITCHER_BOOKS.some((b) => b.id === 'last-wish'));
    assert.ok(WITCHER_BOOKS.some((b) => b.id === 'crossroads-ravens'));
  });

  it('reading speed presets (min/page)', () => {
    assert.equal(minutesPerPageForSpeed('slow', 0), 4);
    assert.equal(minutesPerPageForSpeed('normal', 0), 2);
    assert.equal(minutesPerPageForSpeed('fast', 0), 1);
    assert.equal(minutesPerPageForSpeed('custom', 2.5), 2.5);
    assert.throws(() => minutesPerPageForSpeed('custom', 0));
  });

  it('example math: 970 pages @ 2 min/page, 60 min/day', () => {
    assert.equal(calculateTotalPages([300, 350, 320]), 970);
    assert.equal(calculateBookReadingTime(970, 2), 1940);
    assert.ok(Math.abs(1940 / 60 - 32.3333) < 0.01);
    assert.equal(calculateReadingDays(1940, 60), 33);
  });

  it('completion date every day from fixed start', () => {
    const done = completionAfterSessions(
      '2026-01-01',
      33,
      [true, true, true, true, true, true, true],
      0
    );
    assert.ok(done);
    // start counts as day 1 → finish = start + 32 days
    assert.equal(done!.completionDate, '2026-02-02');
  });

  it('weekend-only schedule needs weekends', () => {
    const weekdaysOnly = [false, true, true, true, true, true, false];
    const done = completionAfterSessions('2026-01-01', 5, weekdaysOnly, 0);
    assert.ok(done);
    assert.ok(done!.calendarDays >= 5);
  });

  it('orders: publication, chronological, filters', () => {
    assert.equal(getPublicationOrder()[0], 'last-wish');
    assert.equal(getChronologicalOrder()[0], 'crossroads-ravens');
    assert.deepEqual(
      resolveBookOrder(
        ['blood-elves', 'last-wish'],
        'publication',
        []
      ),
      ['last-wish', 'blood-elves']
    );
    assert.equal(SHORT_STORY_IDS.length, 2);
    assert.equal(MAIN_SAGA_IDS.length, 5);
    assert.deepEqual(
      resolveBookOrder(SHORT_STORY_IDS, 'short-stories', []),
      SHORT_STORY_IDS
    );
  });

  it('progress and zero pages', () => {
    assert.equal(calculateReadingProgress(100, 400), 25);
    assert.equal(calculateReadingProgress(0, 0), 0);
  });

  it('toMinutes hours', () => {
    assert.equal(toMinutes(1, 'hours'), 60);
    assert.equal(toMinutes(90, 'minutes'), 90);
  });

  it('evaluate EXAMPLE_PATCH fixture', () => {
    const input = {
      ...createEmptyInput(),
      ...EXAMPLE_PATCH,
      startDate: '2026-01-01',
    };
    const { errors, result } = evaluateWitcher(input);
    assert.deepEqual(errors, {});
    assert.ok(result);
    assert.equal(result.totalPages, 970);
    assert.equal(result.totalReadingMinutes, 1940);
    assert.equal(result.estimatedReadingDays, 33);
    assert.equal(result.estimatedFinishDate, '2026-02-02');
    assert.equal(result.schedule.length, 3);
  });

  it('partial progress reduces remaining', () => {
    const r = calculateWitcher({
      startDate: '2026-01-01',
      minutesPerPage: 2,
      dailyReadingMinutes: 60,
      orderedIds: ['last-wish', 'sword-destiny'],
      bookPages: { 'last-wish': 100, 'sword-destiny': 100 },
      completedBookIds: [],
      currentBookPagesRead: 50,
      readingWeekdays: [true, true, true, true, true, true, true],
      breakDays: 0,
    });
    assert.equal(r.completedPages, 50);
    assert.equal(r.remainingPages, 150);
    assert.equal(r.remainingReadingMinutes, 300);
  });

  it('validation rejects empty selection and bad dates', () => {
    const empty = evaluateWitcher({
      ...createEmptyInput(),
      selectedBookIds: [],
    });
    assert.ok(empty.errors.books);
    assert.equal(empty.result, null);

    const badDate = evaluateWitcher({
      ...createEmptyInput(),
      startDate: 'not-a-date',
    });
    assert.ok(badDate.errors.startDate);
  });
});

console.log('the-witcher calculation.test.ts: ok');
