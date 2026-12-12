import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateBooksPerYear,
  calculateDailyMinutes,
  calculatePageReadingSpeed,
  calculatePagesPerDay,
  calculateReadingSpeed,
  calculateWordReadingSpeed,
  calculateWordsPerDay,
  toDisplayPageSpeed,
} from './calculation';
import {
  DEFAULT_PAGES_PER_BOOK,
  DEFAULT_PAGES_READ,
  DEFAULT_WORDS_PER_BOOK,
  DEFAULT_WORDS_READ,
  createBlankInput,
  createEmptyInput,
} from './types';
import { evaluateReadingSpeed } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('reading-speed-calculator', () => {
  it('daily minutes conversion', () => {
    assert.equal(calculateDailyMinutes(1, 30), 90);
    assert.equal(calculateDailyMinutes(1, 0), 60);
    assert.equal(calculateDailyMinutes(0, 45), 45);
    assert.throws(() => calculateDailyMinutes(0, 0));
    assert.throws(() => calculateDailyMinutes(-1, 0));
  });

  it('page fixture: 30 pages / 60 min → 0.5 ppm, 30/day, ~49.77 /yr', () => {
    assert.equal(calculatePageReadingSpeed(30, 60), 0.5);
    assert.equal(calculatePagesPerDay(0.5, 60), 30);
    const books = calculateBooksPerYear(30, 220);
    assert.ok(Math.abs(books - 49.772727) < 1e-6);

    const r = calculateReadingSpeed({
      dailyHours: 1,
      dailyMinutes: 0,
      sessionHours: 1,
      sessionMinutes: 0,
      method: 'page',
      averageBookLength: 220,
      amountRead: 30,
      pageSpeedUnit: 'pages-per-minute',
    });
    assert.equal(r.readingSpeedPerMinute, 0.5);
    assert.equal(r.amountReadPerDay, 30);
    assert.ok(Math.abs(r.booksPerYear - (30 * 365) / 220) < 1e-9);
    assert.equal(r.amountReadUnit, 'pages/day');
  });

  it('page speed unit pages/hour', () => {
    assert.equal(toDisplayPageSpeed(0.5, 'pages-per-hour'), 30);
    const r = calculateReadingSpeed({
      dailyHours: 1,
      dailyMinutes: 0,
      sessionHours: 1,
      sessionMinutes: 0,
      method: 'page',
      averageBookLength: 220,
      amountRead: 30,
      pageSpeedUnit: 'pages-per-hour',
    });
    assert.equal(r.readingSpeedDisplay, 30);
    assert.equal(r.readingSpeedUnit, 'pages/hr');
  });

  it('word fixture: 15000 words / 60 min → 250 wpm, ~68.44 /yr', () => {
    assert.equal(calculateWordReadingSpeed(15_000, 60), 250);
    assert.equal(calculateWordsPerDay(250, 60), 15_000);
    const books = calculateBooksPerYear(15_000, 80_000);
    assert.ok(Math.abs(books - 68.4375) < 1e-9);

    const r = calculateReadingSpeed({
      dailyHours: 1,
      dailyMinutes: 0,
      sessionHours: 1,
      sessionMinutes: 0,
      method: 'word',
      averageBookLength: 80_000,
      amountRead: 15_000,
      pageSpeedUnit: 'pages-per-minute',
    });
    assert.equal(r.readingSpeedPerMinute, 250);
    assert.equal(r.amountReadPerDay, 15_000);
    assert.equal(r.amountReadUnit, 'words/day');
  });

  it('rejects invalid samples', () => {
    assert.throws(() => calculatePageReadingSpeed(0, 60));
    assert.throws(() => calculateWordReadingSpeed(-1, 60));
    assert.throws(() => calculateBooksPerYear(10, 0));
  });

  it('evaluate defaults and method switch defaults', () => {
    const page = evaluateReadingSpeed(createEmptyInput());
    assert.ok(page.result);
    assert.equal(page.result?.readingSpeedPerMinute, 0.5);
    assert.equal(DEFAULT_PAGES_PER_BOOK, 220);
    assert.equal(DEFAULT_PAGES_READ, 30);
    assert.equal(DEFAULT_WORDS_PER_BOOK, 80_000);
    assert.equal(DEFAULT_WORDS_READ, 15_000);

    const word = evaluateReadingSpeed({
      ...createEmptyInput(),
      method: 'word',
      amountRead: String(DEFAULT_WORDS_READ),
      averageWordsPerBook: String(DEFAULT_WORDS_PER_BOOK),
    });
    assert.equal(word.result?.readingSpeedPerMinute, 250);

    const blank = evaluateReadingSpeed(createBlankInput());
    assert.equal(blank.result, null);
    assert.ok(blank.errors.dailyTime);

    const zeroBook = evaluateReadingSpeed({
      ...createEmptyInput(),
      averagePagesPerBook: '0',
    });
    assert.ok(zeroBook.errors.averageBookLength);
  });

  it('worked example matches engine', () => {
    const example = calculateReadingSpeed(WORKED_EXAMPLE.inputs);
    assert.ok(
      Math.abs(
        example.readingSpeedPerMinute -
          WORKED_EXAMPLE.outputs.readingSpeedPerMinute,
      ) < 1e-6,
    );
    assert.ok(
      Math.abs(
        example.readingSpeedDisplay -
          WORKED_EXAMPLE.outputs.readingSpeedDisplay,
      ) < 1e-6,
    );
    assert.equal(
      example.amountReadPerDay,
      WORKED_EXAMPLE.outputs.amountReadPerDay,
    );
    assert.ok(
      Math.abs(example.booksPerYear - WORKED_EXAMPLE.outputs.booksPerYear) <
        1e-6,
    );
    assert.equal(
      example.formattedReadingSpeed,
      WORKED_EXAMPLE.outputs.formattedReadingSpeed,
    );
    assert.equal(
      example.formattedBooksPerYear,
      WORKED_EXAMPLE.outputs.formattedBooksPerYear,
    );
  });
});

{
  const example = calculateReadingSpeed(WORKED_EXAMPLE.inputs);
  assert.ok(
    Math.abs(
      example.readingSpeedPerMinute -
        WORKED_EXAMPLE.outputs.readingSpeedPerMinute,
    ) < 1e-6,
  );
  assert.ok(
    Math.abs(
      example.readingSpeedDisplay - WORKED_EXAMPLE.outputs.readingSpeedDisplay,
    ) < 1e-6,
  );
  assert.equal(
    example.amountReadPerDay,
    WORKED_EXAMPLE.outputs.amountReadPerDay,
  );
  assert.ok(
    Math.abs(example.booksPerYear - WORKED_EXAMPLE.outputs.booksPerYear) <
      1e-6,
  );
  assert.equal(
    example.formattedReadingSpeed,
    WORKED_EXAMPLE.outputs.formattedReadingSpeed,
  );
  assert.equal(
    example.formattedBooksPerYear,
    WORKED_EXAMPLE.outputs.formattedBooksPerYear,
  );
}
