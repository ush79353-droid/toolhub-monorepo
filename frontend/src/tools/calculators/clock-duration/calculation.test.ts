import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateClockDurationResult,
  convert12HourTo24Hour,
  convert24HourTo12Hour,
  convertInputFormat,
} from './calculation';
import { createBlankInput, createEmptyInput } from './types';
import { evaluateClockDuration } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('clock-duration', () => {
  it('12 AM / 12 PM / 1 PM / 11 PM conversion', () => {
    assert.equal(convert12HourTo24Hour(12, 'AM'), 0);
    assert.equal(convert12HourTo24Hour(12, 'PM'), 12);
    assert.equal(convert12HourTo24Hour(1, 'PM'), 13);
    assert.equal(convert12HourTo24Hour(11, 'PM'), 23);
    assert.deepEqual(convert24HourTo12Hour(0), { hours: 12, period: 'AM' });
    assert.deepEqual(convert24HourTo12Hour(13), { hours: 1, period: 'PM' });
  });

  it('8 AM to 5 PM = 9h', () => {
    const r = calculateClockDurationResult(
      '12-hour',
      { hours: 8, minutes: 0, seconds: 0, period: 'AM' },
      { hours: 5, minutes: 0, seconds: 0, period: 'PM' }
    );
    assert.equal(r.hours, 9);
    assert.equal(r.minutes, 0);
    assert.equal(r.seconds, 0);
  });

  it('7:48 AM to 4:13 PM = 8h25', () => {
    const r = calculateClockDurationResult(
      '12-hour',
      { hours: 7, minutes: 48, seconds: 0, period: 'AM' },
      { hours: 4, minutes: 13, seconds: 0, period: 'PM' }
    );
    assert.equal(r.hours, 8);
    assert.equal(r.minutes, 25);
  });

  it('10:30 to 11:15 = 45 min', () => {
    const r = calculateClockDurationResult(
      '12-hour',
      { hours: 10, minutes: 30, seconds: 0, period: 'AM' },
      { hours: 11, minutes: 15, seconds: 0, period: 'AM' }
    );
    assert.equal(r.totalSeconds, 45 * 60);
  });

  it('overnight 11:30 PM → 1:30 AM = 2h', () => {
    const r = calculateClockDurationResult(
      '12-hour',
      { hours: 11, minutes: 30, seconds: 0, period: 'PM' },
      { hours: 1, minutes: 30, seconds: 0, period: 'AM' }
    );
    assert.equal(r.hours, 2);
    assert.equal(r.overnight, true);
  });

  it('12 AM to 12 PM = 12h', () => {
    const r = calculateClockDurationResult(
      '12-hour',
      { hours: 12, minutes: 0, seconds: 0, period: 'AM' },
      { hours: 12, minutes: 0, seconds: 0, period: 'PM' }
    );
    assert.equal(r.hours, 12);
  });

  it('12 PM to 12 AM = 12h overnight', () => {
    const r = calculateClockDurationResult(
      '12-hour',
      { hours: 12, minutes: 0, seconds: 0, period: 'PM' },
      { hours: 12, minutes: 0, seconds: 0, period: 'AM' }
    );
    assert.equal(r.hours, 12);
    assert.equal(r.overnight, true);
  });

  it('seconds: 8:15:30 → 9:45:45 = 1h30m15s', () => {
    const r = calculateClockDurationResult(
      '12-hour',
      { hours: 8, minutes: 15, seconds: 30, period: 'AM' },
      { hours: 9, minutes: 45, seconds: 45, period: 'AM' }
    );
    assert.equal(r.hours, 1);
    assert.equal(r.minutes, 30);
    assert.equal(r.seconds, 15);
  });

  it('identical times → 0', () => {
    const r = calculateClockDurationResult(
      '12-hour',
      { hours: 8, minutes: 0, seconds: 0, period: 'AM' },
      { hours: 8, minutes: 0, seconds: 0, period: 'AM' }
    );
    assert.equal(r.totalSeconds, 0);
    assert.equal(r.overnight, false);
  });

  it('format switch preserves wall time', () => {
    const next = convertInputFormat(
      {
        ...createEmptyInput(),
        format: '12-hour',
        startHour: '8',
        startPeriod: 'PM',
        endHour: '1',
        endPeriod: 'AM',
      },
      '24-hour'
    );
    assert.equal(next.format, '24-hour');
    assert.equal(next.startHour, '20');
    assert.equal(next.endHour, '1');
  });

  it('evaluate default 8 AM–5 PM', () => {
    const { result, errors } = evaluateClockDuration(createEmptyInput());
    assert.deepEqual(errors, {});
    assert.equal(result?.hours, 9);
  });

  it('evaluate blank hours', () => {
    const { result, errors } = evaluateClockDuration(createBlankInput());
    assert.equal(result, null);
    assert.ok(errors.startHour);
    assert.ok(errors.endHour);
  });

  it('reject minute > 59', () => {
    const { errors } = evaluateClockDuration({
      ...createEmptyInput(),
      startMinute: '60',
    });
    assert.ok(errors.startMinute);
  });
});

{
  const result = calculateClockDurationResult(
    WORKED_EXAMPLE.inputs.format,
    WORKED_EXAMPLE.inputs.start,
    WORKED_EXAMPLE.inputs.end,
  );
  assert.equal(result.totalSeconds, WORKED_EXAMPLE.outputs.totalSeconds);
  assert.equal(result.hours, WORKED_EXAMPLE.outputs.hours);
  assert.equal(result.minutes, WORKED_EXAMPLE.outputs.minutes);
  assert.equal(result.seconds, WORKED_EXAMPLE.outputs.seconds);
  assert.equal(result.primaryLabel, WORKED_EXAMPLE.outputs.primaryLabel);
  assert.equal(result.startLabel, WORKED_EXAMPLE.outputs.startLabel);
  assert.equal(result.endLabel, WORKED_EXAMPLE.outputs.endLabel);
  assert.equal(result.formatLabel, WORKED_EXAMPLE.outputs.formatLabel);
  assert.equal(result.overnight, WORKED_EXAMPLE.outputs.overnight);
}
