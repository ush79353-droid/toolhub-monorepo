import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateDailyReadingMinutes,
  calculateReadingDays,
  calculateReadingHours,
  calculateReadingMinutes,
  calculateReadingTime,
  convertSpeedValue,
  formatPeriodSpentReading,
  formatReadingDuration,
  normalizeReadingSpeed,
} from './calculation';
import { READER_PPM, createBlankInput, createEmptyInput } from './types';
import { evaluateReadingTime } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('reading-time-calculator', () => {
  it('presets slow / average / quick', () => {
    assert.equal(READER_PPM.slow, 0.25);
    assert.equal(READER_PPM.average, 0.5);
    assert.equal(READER_PPM.quick, 0.75);
  });

  it('normalize ppm and pph', () => {
    assert.equal(normalizeReadingSpeed(0.5, 'pages-per-minute'), 0.5);
    assert.equal(normalizeReadingSpeed(30, 'pages-per-hour'), 0.5);
    assert.equal(convertSpeedValue(0.5, 'pages-per-minute', 'pages-per-hour'), 30);
    assert.equal(convertSpeedValue(30, 'pages-per-hour', 'pages-per-minute'), 0.5);
  });

  it('rejects invalid speeds', () => {
    assert.throws(() => normalizeReadingSpeed(0, 'pages-per-minute'));
    assert.throws(() => normalizeReadingSpeed(-1, 'pages-per-minute'));
  });

  it('fixture A/B/C reading minutes', () => {
    assert.equal(calculateReadingMinutes(300, 0.5), 600);
    assert.equal(calculateReadingHours(600), 10);
    assert.equal(calculateReadingMinutes(300, 1), 300);
    assert.equal(calculateReadingHours(300), 5);
    assert.equal(calculateReadingMinutes(300, 0.25), 1200);
    assert.equal(calculateReadingHours(1200), 20);
    assert.equal(calculateReadingMinutes(100, 0.5), 200);
    assert.equal(calculateReadingMinutes(200, 0.5), 400);
    assert.equal(calculateReadingMinutes(500, 0.5), 1000);
    assert.ok(Math.abs(calculateReadingMinutes(450, 0.75) - 600) < 1e-9);
  });

  it('rejects bad book length', () => {
    assert.throws(() => calculateReadingMinutes(0, 0.5));
    assert.throws(() => calculateReadingMinutes(-10, 0.5));
    assert.throws(() => calculateReadingMinutes(12.5, 0.5));
  });

  it('daily minutes and whole-day schedule', () => {
    assert.equal(calculateDailyReadingMinutes(1), 60);
    assert.equal(calculateDailyReadingMinutes(1.5), 90);
    assert.equal(calculateDailyReadingMinutes(2), 120);
    assert.equal(calculateDailyReadingMinutes(0.5), 30);

    const d = calculateReadingDays(600, 60);
    assert.equal(d.completeDays, 10);
    assert.equal(d.finalDayRemainingMinutes, 0);
    assert.equal(d.estimatedReadingDays, 10);
  });

  it('fixture E: 600 min / 90 daily → 6 days + 60 min remainder', () => {
    const d = calculateReadingDays(600, 90);
    assert.equal(d.completeDays, 6);
    assert.ok(Math.abs(d.finalDayRemainingMinutes - 60) < 1e-9);
    assert.ok(Math.abs(d.estimatedReadingDays - 600 / 90) < 1e-12);
    assert.equal(
      formatPeriodSpentReading(d.completeDays, d.finalDayRemainingMinutes),
      '6 days and 1 hour on the final day'
    );
  });

  it('formatReadingDuration', () => {
    assert.equal(formatReadingDuration(600), '10 hours');
    assert.equal(formatReadingDuration(125), '2 hours 5 minutes');
    assert.equal(formatReadingDuration(45), '45 minutes');
  });

  it('calculateReadingTime end-to-end', () => {
    const r = calculateReadingTime({
      readingSpeed: 0.5,
      readingSpeedUnit: 'pages-per-minute',
      bookLength: 300,
      dailyReadingMinutes: 60,
    });
    assert.equal(r.totalReadingMinutes, 600);
    assert.equal(r.totalReadingHours, 10);
    assert.equal(r.formattedReadingTime, '10 hours');
    assert.equal(r.completeDays, 10);
    assert.equal(r.formattedReadingDuration, '10 days');
  });

  it('pph unit path', () => {
    const r = calculateReadingTime({
      readingSpeed: 30,
      readingSpeedUnit: 'pages-per-hour',
      bookLength: 300,
      dailyReadingMinutes: 60,
    });
    assert.equal(r.normalizedPagesPerMinute, 0.5);
    assert.equal(r.totalReadingMinutes, 600);
  });

  it('evaluate defaults need book length; blank errors', () => {
    const empty = evaluateReadingTime(createEmptyInput());
    assert.equal(empty.result, null);
    assert.ok(empty.errors.bookLength);

    const withBook = evaluateReadingTime({
      ...createEmptyInput(),
      bookLength: '300',
    });
    assert.equal(withBook.result?.totalReadingMinutes, 600);
    assert.equal(withBook.result?.formattedReadingDuration, '10 days');

    const blank = evaluateReadingTime(createBlankInput());
    assert.equal(blank.result, null);
    assert.ok(blank.errors.readingSpeed);
    assert.ok(blank.errors.bookLength);

    const zeroSpeed = evaluateReadingTime({
      ...createEmptyInput(),
      bookLength: '100',
      readingSpeed: '0',
    });
    assert.ok(zeroSpeed.errors.readingSpeed);

    const zeroDaily = evaluateReadingTime({
      ...createEmptyInput(),
      bookLength: '100',
      dailyReadingHours: '0',
      dailyReadingMinutes: '0',
    });
    assert.ok(zeroDaily.errors.dailyReadingHours);
  });

  it('worked example matches engine', () => {
    const example = calculateReadingTime(WORKED_EXAMPLE.inputs);
    assert.equal(
      example.totalReadingMinutes,
      WORKED_EXAMPLE.outputs.totalReadingMinutes,
    );
    assert.equal(
      example.totalReadingHours,
      WORKED_EXAMPLE.outputs.totalReadingHours,
    );
    assert.equal(
      example.formattedReadingTime,
      WORKED_EXAMPLE.outputs.formattedReadingTime,
    );
    assert.equal(example.completeDays, WORKED_EXAMPLE.outputs.completeDays);
    assert.ok(
      Math.abs(
        example.estimatedReadingDays -
          WORKED_EXAMPLE.outputs.estimatedReadingDays,
      ) < 1e-6,
    );
    assert.equal(
      example.formattedReadingDuration,
      WORKED_EXAMPLE.outputs.formattedReadingDuration,
    );
  });
});

{
  const example = calculateReadingTime(WORKED_EXAMPLE.inputs);
  assert.equal(
    example.totalReadingMinutes,
    WORKED_EXAMPLE.outputs.totalReadingMinutes,
  );
  assert.equal(
    example.totalReadingHours,
    WORKED_EXAMPLE.outputs.totalReadingHours,
  );
  assert.equal(
    example.formattedReadingTime,
    WORKED_EXAMPLE.outputs.formattedReadingTime,
  );
  assert.equal(example.completeDays, WORKED_EXAMPLE.outputs.completeDays);
  assert.ok(
    Math.abs(
      example.estimatedReadingDays -
        WORKED_EXAMPLE.outputs.estimatedReadingDays,
    ) < 1e-6,
  );
  assert.equal(
    example.formattedReadingDuration,
    WORKED_EXAMPLE.outputs.formattedReadingDuration,
  );
}
