import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateClockTimeDifference,
  calculateDateTimeDifference,
  calculateSignedTimeDifference,
  calculateTimeDifference,
  clockToSeconds,
  formatTimeDifference,
  secondsToResult,
  timeToSeconds,
  validateTimeDuration,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateTimeDifference } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('time-difference-calculator', () => {
  it('absolute screenshot fixture 5:30:45 vs 2:15:20', () => {
    const r = calculateTimeDifference(
      { hours: 5, minutes: 30, seconds: 45 },
      { hours: 2, minutes: 15, seconds: 20 }
    );
    assert.equal(r.absSeconds, 11725);
    assert.equal(r.hours, 3);
    assert.equal(r.minutes, 15);
    assert.equal(r.seconds, 25);
    assert.equal(r.isNegative, false);
  });

  it('equal durations → zero', () => {
    const r = calculateTimeDifference(
      { hours: 1, minutes: 2, seconds: 3 },
      { hours: 1, minutes: 2, seconds: 3 }
    );
    assert.equal(r.totalSeconds, 0);
  });

  it('absolute when Time 2 greater', () => {
    const r = calculateTimeDifference(
      { hours: 1, minutes: 0, seconds: 0 },
      { hours: 2, minutes: 30, seconds: 0 }
    );
    assert.equal(r.hours, 1);
    assert.equal(r.minutes, 30);
    assert.equal(r.isNegative, false);
  });

  it('signed negative when Time 2 greater', () => {
    const r = calculateSignedTimeDifference(
      { hours: 1, minutes: 0, seconds: 0 },
      { hours: 2, minutes: 30, seconds: 0 }
    );
    assert.equal(r.isNegative, true);
    assert.equal(r.hours, 1);
    assert.equal(r.minutes, 30);
  });

  it('seconds and minutes borrowing via integer seconds', () => {
    const r = calculateTimeDifference(
      { hours: 0, minutes: 1, seconds: 0 },
      { hours: 0, minutes: 0, seconds: 1 }
    );
    assert.equal(r.seconds, 59);
    const r2 = calculateTimeDifference(
      { hours: 1, minutes: 0, seconds: 0 },
      { hours: 0, minutes: 1, seconds: 0 }
    );
    assert.equal(r2.hours, 0);
    assert.equal(r2.minutes, 59);
  });

  it('large hours and >24h days', () => {
    const r = calculateTimeDifference(
      { hours: 40, minutes: 0, seconds: 0 },
      { hours: 10, minutes: 0, seconds: 0 }
    );
    assert.equal(r.days, 1);
    assert.equal(r.hours, 6);
  });

  it('guide example 4:25:30 vs 1:10:20', () => {
    const r = calculateTimeDifference(
      { hours: 4, minutes: 25, seconds: 30 },
      { hours: 1, minutes: 10, seconds: 20 }
    );
    assert.equal(r.hours, 3);
    assert.equal(r.minutes, 15);
    assert.equal(r.seconds, 10);
  });

  it('formatTimeDifference and validateTimeDuration', () => {
    assert.match(formatTimeDifference(11725), /03 hrs 15 min 25 sec/);
    assert.equal(
      validateTimeDuration({ hours: 1, minutes: 60, seconds: 0 }),
      false
    );
    assert.equal(timeToSeconds({ hours: 0, minutes: 0, seconds: 0 }), 0);
  });

  it('clock morning to afternoon 08:15 → 17:45 = 9h30', () => {
    const r = calculateClockTimeDifference('08:15', '17:45');
    assert.equal(r.totalSeconds, 9 * 3600 + 30 * 60);
  });

  it('overnight 22:30 → 02:15 = 3h45', () => {
    const r = calculateClockTimeDifference('22:30', '02:15', {
      nextDay: true,
    });
    assert.equal(r.totalSeconds, 3 * 3600 + 45 * 60);
  });

  it('12-hour AM/PM overnight', () => {
    const r = calculateClockTimeDifference('10:30', '02:15', {
      format: '12h',
      startPeriod: 'PM',
      endPeriod: 'AM',
      nextDay: true,
    });
    assert.equal(r.totalSeconds, 3 * 3600 + 45 * 60);
  });

  it('midnight and noon', () => {
    assert.equal(clockToSeconds('00:00'), 0);
    assert.equal(clockToSeconds('12:00'), 12 * 3600);
    assert.equal(clockToSeconds('12:00', '12h', 'AM'), 0);
    assert.equal(clockToSeconds('12:00', '12h', 'PM'), 12 * 3600);
  });

  it('same clock time without next-day → 0', () => {
    const r = calculateClockTimeDifference('09:00', '09:00');
    assert.equal(r.totalSeconds, 0);
  });

  it('same clock with next-day → 24h', () => {
    const r = calculateClockTimeDifference('09:00', '09:00', {
      nextDay: true,
    });
    assert.equal(r.totalSeconds, 86400);
  });

  it('date-time same day and leap year', () => {
    const same = calculateDateTimeDifference({
      startDate: '2026-03-01',
      startTime: '09:00',
      endDate: '2026-03-01',
      endTime: '17:30',
    });
    assert.equal(same.totalSeconds, 8 * 3600 + 30 * 60);

    const leap = calculateDateTimeDifference({
      startDate: '2024-02-28',
      startTime: '12:00',
      endDate: '2024-03-01',
      endTime: '12:00',
    });
    assert.equal(leap.totalSeconds, 86400 * 2);
  });

  it('end before start → negative date-diff', () => {
    const r = calculateDateTimeDifference({
      startDate: '2026-05-10',
      startTime: '12:00',
      endDate: '2026-05-09',
      endTime: '12:00',
    });
    assert.equal(r.isNegative, true);
    assert.equal(r.absSeconds, 86400);
  });

  it('invalid date throws; evaluate blank errors', () => {
    assert.throws(() =>
      calculateDateTimeDifference({
        startDate: '2026-02-30',
        startTime: '09:00',
        endDate: '2026-03-01',
        endTime: '09:00',
      })
    );
    const blank = evaluateTimeDifference({
      ...createEmptyInput(),
      t1h: '',
      t1m: '',
      t1s: '',
    });
    assert.ok(blank.errors.t1h);
    assert.equal(blank.result, null);

    const badMin = evaluateTimeDifference({
      ...createEmptyInput(),
      t1m: '60',
    });
    assert.ok(badMin.errors.t1m);

    const ok = evaluateTimeDifference(createEmptyInput());
    assert.equal(ok.result?.hours, 3);
    assert.equal(ok.result?.minutes, 15);
    assert.equal(ok.result?.seconds, 25);

    assert.equal(secondsToResult(0).formatted.includes('00 hrs'), true);
  });
});

{
  const r = calculateTimeDifference(
    WORKED_EXAMPLE.inputs.time1,
    WORKED_EXAMPLE.inputs.time2,
  );
  assert.equal(r.totalSeconds, WORKED_EXAMPLE.outputs.totalSeconds);
  assert.equal(r.absSeconds, WORKED_EXAMPLE.outputs.absSeconds);
  assert.equal(r.days, WORKED_EXAMPLE.outputs.days);
  assert.equal(r.hours, WORKED_EXAMPLE.outputs.hours);
  assert.equal(r.minutes, WORKED_EXAMPLE.outputs.minutes);
  assert.equal(r.seconds, WORKED_EXAMPLE.outputs.seconds);
  assert.equal(r.isNegative, WORKED_EXAMPLE.outputs.isNegative);
  assert.equal(r.formatted, WORKED_EXAMPLE.outputs.formatted);
  assert.equal(r.formattedCompact, WORKED_EXAMPLE.outputs.formattedCompact);
  assert.equal(r.readable, WORKED_EXAMPLE.outputs.readable);
}

console.log('time-difference calculation.test.ts: ok');
