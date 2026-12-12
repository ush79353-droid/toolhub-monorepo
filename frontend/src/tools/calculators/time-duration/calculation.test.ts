import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateClockDuration,
  calculateElapsedDuration,
  convert12HourTo24Hour,
  convert24HourTo12Hour,
  formatDuration,
  timeToSeconds,
  validateTimeInput,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateTimeDuration } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('time-duration-calculator', () => {
  it('elapsed screenshot fixture 09:15:20 → 17:45:50 = 08:30:30', () => {
    const r = calculateElapsedDuration(
      { hours: 9, minutes: 15, seconds: 20 },
      { hours: 17, minutes: 45, seconds: 50 }
    );
    assert.equal(r.hours, 8);
    assert.equal(r.minutes, 30);
    assert.equal(r.seconds, 30);
  });

  it('equal times → zero', () => {
    const r = calculateElapsedDuration(
      { hours: 1, minutes: 2, seconds: 3 },
      { hours: 1, minutes: 2, seconds: 3 }
    );
    assert.equal(r.totalSeconds, 0);
  });

  it('end before start wraps overnight by default', () => {
    const r = calculateElapsedDuration(
      { hours: 22, minutes: 0, seconds: 0 },
      { hours: 2, minutes: 0, seconds: 0 }
    );
    assert.equal(r.hours, 4);
    assert.equal(r.isNegative, false);
  });

  it('signed negative when allowNegative', () => {
    const r = calculateElapsedDuration(
      { hours: 10, minutes: 0, seconds: 0 },
      { hours: 8, minutes: 0, seconds: 0 },
      { allowNegative: true }
    );
    assert.equal(r.isNegative, true);
    assert.equal(r.hours, 2);
  });

  it('manual examples with borrowing', () => {
    const a = calculateElapsedDuration(
      { hours: 9, minutes: 15, seconds: 20 },
      { hours: 16, minutes: 45, seconds: 30 }
    );
    assert.equal(a.hours, 7);
    assert.equal(a.minutes, 30);
    assert.equal(a.seconds, 10);

    const b = calculateElapsedDuration(
      { hours: 8, minutes: 25, seconds: 40 },
      { hours: 15, minutes: 10, seconds: 5 }
    );
    assert.equal(b.hours, 6);
    assert.equal(b.minutes, 44);
    assert.equal(b.seconds, 25);
  });

  it('>24h elapsed and large hours', () => {
    const r = calculateElapsedDuration(
      { hours: 0, minutes: 0, seconds: 0 },
      { hours: 30, minutes: 0, seconds: 0 }
    );
    assert.equal(r.days, 1);
    assert.equal(r.hours, 6);
  });

  it('formatDuration and validateTimeInput', () => {
    assert.match(formatDuration(8 * 3600 + 30 * 60 + 30), /08 hrs 30 min 30 sec/);
    assert.equal(validateTimeInput({ hours: 1, minutes: 60, seconds: 0 }), false);
    assert.equal(timeToSeconds({ hours: 0, minutes: 0, seconds: 0 }), 0);
  });

  it('12h conversions midnight/noon', () => {
    assert.equal(convert12HourTo24Hour(12, 'AM'), 0);
    assert.equal(convert12HourTo24Hour(12, 'PM'), 12);
    assert.equal(convert12HourTo24Hour(8, 'AM'), 8);
    assert.equal(convert12HourTo24Hour(5, 'PM'), 17);
    assert.deepEqual(convert24HourTo12Hour(0), { hours: 12, period: 'AM' });
    assert.deepEqual(convert24HourTo12Hour(12), { hours: 12, period: 'PM' });
    assert.deepEqual(convert24HourTo12Hour(13), { hours: 1, period: 'PM' });
  });

  it('clock 08:30 AM → 05:45 PM = 9h15', () => {
    const r = calculateClockDuration(
      { hours: 8, minutes: 30, seconds: 0, period: 'AM' },
      { hours: 5, minutes: 45, seconds: 0, period: 'PM' },
      '12-hour'
    );
    assert.equal(r.totalSeconds, 9 * 3600 + 15 * 60);
  });

  it('overnight 10:30 PM → 02:15 AM = 3h45', () => {
    const r = calculateClockDuration(
      { hours: 10, minutes: 30, seconds: 0, period: 'PM' },
      { hours: 2, minutes: 15, seconds: 0, period: 'AM' },
      '12-hour',
      { nextDay: true }
    );
    assert.equal(r.totalSeconds, 3 * 3600 + 45 * 60);
  });

  it('same-morning 09:15 AM → 11:45 AM = 2h30', () => {
    const r = calculateClockDuration(
      { hours: 9, minutes: 15, seconds: 0, period: 'AM' },
      { hours: 11, minutes: 45, seconds: 0, period: 'AM' },
      '12-hour'
    );
    assert.equal(r.totalSeconds, 2 * 3600 + 30 * 60);
  });

  it('24-hour clock and same time next-day = 24h', () => {
    const r = calculateClockDuration(
      { hours: 9, minutes: 0, seconds: 0 },
      { hours: 17, minutes: 30, seconds: 0 },
      '24-hour'
    );
    assert.equal(r.totalSeconds, 8 * 3600 + 30 * 60);

    const day = calculateClockDuration(
      { hours: 9, minutes: 0, seconds: 0 },
      { hours: 9, minutes: 0, seconds: 0 },
      '24-hour',
      { nextDay: true }
    );
    assert.equal(day.totalSeconds, 86400);
  });

  it('evaluate defaults and empty errors', () => {
    const ok = evaluateTimeDuration(createEmptyInput());
    assert.equal(ok.elapsed?.hours, 8);
    assert.equal(ok.elapsed?.minutes, 30);
    assert.equal(ok.elapsed?.seconds, 30);
    assert.equal(ok.clock?.hours, 9);
    assert.equal(ok.clock?.minutes, 15);

    const blank = evaluateTimeDuration({
      ...createEmptyInput(),
      eStartH: '',
      cStartH: '',
    });
    assert.ok(blank.errors.eStartH);
    assert.ok(blank.errors.cStartH);
    assert.equal(blank.elapsed, null);
    assert.equal(blank.clock, null);
  });

  it('invalid clock hour 12h', () => {
    const ev = evaluateTimeDuration({
      ...createEmptyInput(),
      cStartH: '13',
    });
    assert.ok(ev.errors.cStartH);
  });
});

const worked = calculateElapsedDuration(
  WORKED_EXAMPLE.inputs.start,
  WORKED_EXAMPLE.inputs.end
);
assert.equal(worked.totalSeconds, WORKED_EXAMPLE.outputs.totalSeconds);
assert.equal(worked.absSeconds, WORKED_EXAMPLE.outputs.absSeconds);
assert.equal(worked.hours, WORKED_EXAMPLE.outputs.hours);
assert.equal(worked.minutes, WORKED_EXAMPLE.outputs.minutes);
assert.equal(worked.seconds, WORKED_EXAMPLE.outputs.seconds);
assert.equal(worked.days, WORKED_EXAMPLE.outputs.days);
assert.equal(worked.isNegative, WORKED_EXAMPLE.outputs.isNegative);
assert.equal(worked.formatted, WORKED_EXAMPLE.outputs.formatted);
assert.equal(worked.readable, WORKED_EXAMPLE.outputs.readable);
assert.equal(worked.primaryLabel, WORKED_EXAMPLE.outputs.primaryLabel);
