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
import { WORKED_EXAMPLE } from './worked-example';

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

  it('locks WORKED_EXAMPLE to calculateWitcher', () => {
    const worked = calculateWitcher({
      startDate: WORKED_EXAMPLE.inputs.startDate,
      minutesPerPage: WORKED_EXAMPLE.inputs.minutesPerPage,
      dailyReadingMinutes: WORKED_EXAMPLE.inputs.dailyReadingMinutes,
      orderedIds: [...WORKED_EXAMPLE.inputs.orderedIds],
      bookPages: { ...WORKED_EXAMPLE.inputs.bookPages },
      completedBookIds: [...WORKED_EXAMPLE.inputs.completedBookIds],
      currentBookPagesRead: WORKED_EXAMPLE.inputs.currentBookPagesRead,
      readingWeekdays: [...WORKED_EXAMPLE.inputs.readingWeekdays],
      breakDays: WORKED_EXAMPLE.inputs.breakDays,
    });
    assert.equal(worked.totalBooks, WORKED_EXAMPLE.outputs.totalBooks);
    assert.equal(worked.completedBooks, WORKED_EXAMPLE.outputs.completedBooks);
    assert.equal(worked.remainingBooks, WORKED_EXAMPLE.outputs.remainingBooks);
    assert.equal(worked.totalPages, WORKED_EXAMPLE.outputs.totalPages);
    assert.equal(worked.completedPages, WORKED_EXAMPLE.outputs.completedPages);
    assert.equal(worked.remainingPages, WORKED_EXAMPLE.outputs.remainingPages);
    assert.equal(worked.minutesPerPage, WORKED_EXAMPLE.outputs.minutesPerPage);
    assert.equal(
      worked.dailyReadingMinutes,
      WORKED_EXAMPLE.outputs.dailyReadingMinutes
    );
    assert.equal(
      worked.totalReadingMinutes,
      WORKED_EXAMPLE.outputs.totalReadingMinutes
    );
    assert.equal(
      worked.remainingReadingMinutes,
      WORKED_EXAMPLE.outputs.remainingReadingMinutes
    );
    assert.ok(
      Math.abs(
        worked.totalReadingHours - WORKED_EXAMPLE.outputs.totalReadingHours
      ) < 1e-6
    );
    assert.equal(
      worked.estimatedReadingDays,
      WORKED_EXAMPLE.outputs.estimatedReadingDays
    );
    assert.equal(
      worked.estimatedFinishDate,
      WORKED_EXAMPLE.outputs.estimatedFinishDate
    );
    assert.equal(
      worked.progressPercentage,
      WORKED_EXAMPLE.outputs.progressPercentage
    );
    assert.equal(worked.startDate, WORKED_EXAMPLE.outputs.startDate);
    assert.equal(worked.schedule.length, WORKED_EXAMPLE.outputs.schedule.length);
    for (let i = 0; i < WORKED_EXAMPLE.outputs.schedule.length; i += 1) {
      const expected = WORKED_EXAMPLE.outputs.schedule[i]!;
      const actual = worked.schedule[i]!;
      assert.equal(actual.id, expected.id);
      assert.equal(actual.title, expected.title);
      assert.equal(actual.pages, expected.pages);
      assert.equal(actual.remainingPages, expected.remainingPages);
      assert.equal(actual.readingMinutes, expected.readingMinutes);
      assert.equal(actual.estimatedDays, expected.estimatedDays);
      assert.equal(actual.completionDate, expected.completionDate);
      assert.equal(actual.orderIndex, expected.orderIndex);
      assert.equal(actual.completed, expected.completed);
    }
  });
});

console.log('the-witcher calculation.test.ts: ok');
