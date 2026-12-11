import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateMinutesBetweenTwoTimes } from './calculation';
import { createEmptyInput } from './types';
import { evaluateMinutesBetweenTwoTimes } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('minutes-between-two-times-calculator', () => {
  it('3 PM → 9 PM = 360 minutes', () => {
    const r = calculateMinutesBetweenTwoTimes(
      '12-hour',
      { hours: 3, minutes: 0, seconds: 0, period: 'PM' },
      { hours: 9, minutes: 0, seconds: 0, period: 'PM' },
      'minutes'
    );
    assert.equal(r.totalMinutes, 360);
    assert.equal(r.primaryLabel, '360 minutes');
    assert.equal(r.overnight, false);
  });

  it('9 AM → 12 PM = 180 minutes', () => {
    const r = calculateMinutesBetweenTwoTimes(
      '12-hour',
      { hours: 9, minutes: 0, seconds: 0, period: 'AM' },
      { hours: 12, minutes: 0, seconds: 0, period: 'PM' },
      'minutes'
    );
    assert.equal(r.totalMinutes, 180);
  });

  it('10 PM → 2 AM overnight = 240 minutes', () => {
    const r = calculateMinutesBetweenTwoTimes(
      '12-hour',
      { hours: 10, minutes: 0, seconds: 0, period: 'PM' },
      { hours: 2, minutes: 0, seconds: 0, period: 'AM' },
      'minutes'
    );
    assert.equal(r.totalMinutes, 240);
    assert.ok(r.overnight);
  });

  it('1:30 PM → 3:45 PM = 135 minutes', () => {
    const r = calculateMinutesBetweenTwoTimes(
      '12-hour',
      { hours: 1, minutes: 30, seconds: 0, period: 'PM' },
      { hours: 3, minutes: 45, seconds: 0, period: 'PM' },
      'minutes'
    );
    assert.equal(r.totalMinutes, 135);
  });

  it('10:00:00 → 10:01:30 = 1.5 minutes', () => {
    const r = calculateMinutesBetweenTwoTimes(
      '24-hour',
      { hours: 10, minutes: 0, seconds: 0, period: 'AM' },
      { hours: 10, minutes: 1, seconds: 30, period: 'AM' },
      'minutes'
    );
    assert.equal(r.totalSeconds, 90);
    assert.equal(r.totalMinutes, 1.5);
    assert.equal(r.primaryLabel, '1.5 minutes');
  });

  it('identical times = 0', () => {
    const r = calculateMinutesBetweenTwoTimes(
      '12-hour',
      { hours: 10, minutes: 0, seconds: 0, period: 'AM' },
      { hours: 10, minutes: 0, seconds: 0, period: 'AM' },
      'minutes'
    );
    assert.equal(r.totalMinutes, 0);
    assert.equal(r.overnight, false);
  });

  it('duration unit hours', () => {
    const r = calculateMinutesBetweenTwoTimes(
      '12-hour',
      { hours: 3, minutes: 0, seconds: 0, period: 'PM' },
      { hours: 9, minutes: 0, seconds: 0, period: 'PM' },
      'hours'
    );
    assert.equal(r.totalHours, 6);
    assert.match(r.primaryLabel, /6 hours/);
  });

  it('default evaluate = 360 minutes', () => {
    const { result } = evaluateMinutesBetweenTwoTimes(createEmptyInput());
    assert.equal(result?.totalMinutes, 360);
  });

  it('validation rejects minutes > 59', () => {
    const { errors, result } = evaluateMinutesBetweenTwoTimes({
      ...createEmptyInput(),
      startMinute: '60',
    });
    assert.ok(errors.startMinute);
    assert.equal(result, null);
  });

  it('blank start hour errors', () => {
    const { errors, result } = evaluateMinutesBetweenTwoTimes({
      ...createEmptyInput(),
      startHour: '',
    });
    assert.ok(errors.startHour);
    assert.equal(result, null);
  });
});

{
  const example = calculateMinutesBetweenTwoTimes(
    WORKED_EXAMPLE.inputs.format,
    WORKED_EXAMPLE.inputs.start,
    WORKED_EXAMPLE.inputs.end,
    WORKED_EXAMPLE.inputs.durationUnit,
  );
  assert.equal(example.totalSeconds, WORKED_EXAMPLE.outputs.totalSeconds);
  assert.equal(example.totalMinutes, WORKED_EXAMPLE.outputs.totalMinutes);
  assert.equal(example.totalHours, WORKED_EXAMPLE.outputs.totalHours);
  assert.equal(example.hours, WORKED_EXAMPLE.outputs.hours);
  assert.equal(example.minutes, WORKED_EXAMPLE.outputs.minutes);
  assert.equal(example.seconds, WORKED_EXAMPLE.outputs.seconds);
  assert.equal(example.primaryValue, WORKED_EXAMPLE.outputs.primaryValue);
  assert.equal(example.primaryLabel, WORKED_EXAMPLE.outputs.primaryLabel);
  assert.equal(example.startLabel, WORKED_EXAMPLE.outputs.startLabel);
  assert.equal(example.endLabel, WORKED_EXAMPLE.outputs.endLabel);
  assert.equal(example.overnight, WORKED_EXAMPLE.outputs.overnight);
}
