import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateHoursBetweenTwoTimes } from './calculation';
import { createEmptyInput } from './types';
import { evaluateHoursBetweenTwoTimes } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('hours-between-two-times-calculator', () => {
  it('9 AM → 5 PM = 8 hours', () => {
    const r = calculateHoursBetweenTwoTimes(
      '12-hour',
      { hours: 9, minutes: 0, seconds: 0, period: 'AM' },
      { hours: 5, minutes: 0, seconds: 0, period: 'PM' }
    );
    assert.equal(r.hours, 8);
    assert.equal(r.minutes, 0);
    assert.equal(r.seconds, 0);
    assert.equal(r.durationLabel, '8 hrs 0 min 0 sec');
    assert.equal(r.overnight, false);
  });

  it('9:15 → 9:45 = 30 minutes', () => {
    const r = calculateHoursBetweenTwoTimes(
      '12-hour',
      { hours: 9, minutes: 15, seconds: 0, period: 'AM' },
      { hours: 9, minutes: 45, seconds: 0, period: 'AM' }
    );
    assert.equal(r.hours, 0);
    assert.equal(r.minutes, 30);
    assert.equal(r.seconds, 0);
  });

  it('9:15:30 → 11:45:45 = 2h 30m 15s', () => {
    const r = calculateHoursBetweenTwoTimes(
      '12-hour',
      { hours: 9, minutes: 15, seconds: 30, period: 'AM' },
      { hours: 11, minutes: 45, seconds: 45, period: 'AM' }
    );
    assert.equal(r.hours, 2);
    assert.equal(r.minutes, 30);
    assert.equal(r.seconds, 15);
  });

  it('10 PM → 6 AM overnight = 8 hours', () => {
    const r = calculateHoursBetweenTwoTimes(
      '12-hour',
      { hours: 10, minutes: 0, seconds: 0, period: 'PM' },
      { hours: 6, minutes: 0, seconds: 0, period: 'AM' }
    );
    assert.equal(r.hours, 8);
    assert.ok(r.overnight);
  });

  it('11:30 PM → 12:30 AM = 1 hour', () => {
    const r = calculateHoursBetweenTwoTimes(
      '12-hour',
      { hours: 11, minutes: 30, seconds: 0, period: 'PM' },
      { hours: 12, minutes: 30, seconds: 0, period: 'AM' }
    );
    assert.equal(r.hours, 1);
    assert.equal(r.minutes, 0);
    assert.ok(r.overnight);
  });

  it('midnight → 11:59:59 PM = 23h 59m 59s', () => {
    const r = calculateHoursBetweenTwoTimes(
      '12-hour',
      { hours: 12, minutes: 0, seconds: 0, period: 'AM' },
      { hours: 11, minutes: 59, seconds: 59, period: 'PM' }
    );
    assert.equal(r.hours, 23);
    assert.equal(r.minutes, 59);
    assert.equal(r.seconds, 59);
  });

  it('identical times = 0', () => {
    const r = calculateHoursBetweenTwoTimes(
      '12-hour',
      { hours: 10, minutes: 0, seconds: 0, period: 'AM' },
      { hours: 10, minutes: 0, seconds: 0, period: 'AM' }
    );
    assert.equal(r.totalSeconds, 0);
    assert.equal(r.hours, 0);
    assert.equal(r.overnight, false);
  });

  it('one-second difference', () => {
    const r = calculateHoursBetweenTwoTimes(
      '12-hour',
      { hours: 10, minutes: 0, seconds: 0, period: 'AM' },
      { hours: 10, minutes: 0, seconds: 1, period: 'AM' }
    );
    assert.equal(r.hours, 0);
    assert.equal(r.minutes, 0);
    assert.equal(r.seconds, 1);
  });

  it('24-hour format overnight', () => {
    const r = calculateHoursBetweenTwoTimes(
      '24-hour',
      { hours: 22, minutes: 0, seconds: 0, period: 'AM' },
      { hours: 6, minutes: 0, seconds: 0, period: 'AM' }
    );
    assert.equal(r.hours, 8);
    assert.ok(r.overnight);
  });

  it('validation rejects minutes > 59', () => {
    const { errors, result } = evaluateHoursBetweenTwoTimes({
      ...createEmptyInput(),
      startMinute: '60',
    });
    assert.ok(errors.startMinute);
    assert.equal(result, null);
  });

  it('default evaluate = 8 hours', () => {
    const { result } = evaluateHoursBetweenTwoTimes(createEmptyInput());
    assert.equal(result?.hours, 8);
  });

  it('blank start hour errors', () => {
    const { errors, result } = evaluateHoursBetweenTwoTimes({
      ...createEmptyInput(),
      startHour: '',
    });
    assert.ok(errors.startHour);
    assert.equal(result, null);
  });

  it('worked example matches engine', () => {
    const example = calculateHoursBetweenTwoTimes(
      WORKED_EXAMPLE.inputs.format,
      WORKED_EXAMPLE.inputs.start,
      WORKED_EXAMPLE.inputs.end
    );
    assert.equal(example.totalSeconds, WORKED_EXAMPLE.outputs.totalSeconds);
    assert.equal(example.hours, WORKED_EXAMPLE.outputs.hours);
    assert.equal(example.minutes, WORKED_EXAMPLE.outputs.minutes);
    assert.equal(example.seconds, WORKED_EXAMPLE.outputs.seconds);
    assert.equal(example.durationLabel, WORKED_EXAMPLE.outputs.durationLabel);
    assert.equal(example.startLabel, WORKED_EXAMPLE.outputs.startLabel);
    assert.equal(example.endLabel, WORKED_EXAMPLE.outputs.endLabel);
    assert.equal(example.overnight, WORKED_EXAMPLE.outputs.overnight);
  });
});
