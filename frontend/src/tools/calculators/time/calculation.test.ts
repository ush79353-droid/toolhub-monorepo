import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  addTime,
  dateTimeDifference,
  divideTime,
  multiplyTime,
  secondsToTime,
  subtractTime,
  timeToSeconds,
  timeToTimeDifference,
  validateTime,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateTimeCalculator } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('time-calculator', () => {
  it('add two durations (screenshot example)', () => {
    const r = addTime([
      { hours: 2, minutes: 30, seconds: 45 },
      { hours: 1, minutes: 15, seconds: 30 },
    ]);
    assert.equal(r.totalSeconds, 13575);
    assert.equal(r.hours, 3);
    assert.equal(r.minutes, 46);
    assert.equal(r.seconds, 15);
    assert.equal(r.days, 0);
  });

  it('add exceeding 24 hours produces days', () => {
    const r = addTime([
      { hours: 20, minutes: 0, seconds: 0 },
      { hours: 10, minutes: 0, seconds: 0 },
    ]);
    assert.equal(r.days, 1);
    assert.equal(r.hours, 6);
  });

  it('subtract positive and negative', () => {
    const pos = subtractTime(
      { hours: 5, minutes: 30, seconds: 0 },
      { hours: 2, minutes: 15, seconds: 0 }
    );
    assert.equal(pos.hours, 3);
    assert.equal(pos.minutes, 15);
    assert.equal(pos.isNegative, false);

    const neg = subtractTime(
      { hours: 1, minutes: 0, seconds: 0 },
      { hours: 2, minutes: 30, seconds: 0 }
    );
    assert.equal(neg.isNegative, true);
    assert.equal(neg.hours, 1);
    assert.equal(neg.minutes, 30);
  });

  it('borrowing via integer seconds', () => {
    const r = subtractTime(
      { hours: 0, minutes: 1, seconds: 0 },
      { hours: 0, minutes: 0, seconds: 1 }
    );
    assert.equal(r.seconds, 59);
  });

  it('multiply duration', () => {
    const r = multiplyTime({ hours: 1, minutes: 30, seconds: 0 }, 3);
    assert.equal(r.hours, 4);
    assert.equal(r.minutes, 30);
  });

  it('multiply decimal rounds to nearest second', () => {
    const r = multiplyTime({ hours: 0, minutes: 0, seconds: 1 }, 1.4);
    assert.equal(r.totalSeconds, 1);
    const r2 = multiplyTime({ hours: 0, minutes: 0, seconds: 1 }, 1.6);
    assert.equal(r2.totalSeconds, 2);
  });

  it('divide duration', () => {
    const r = divideTime({ hours: 3, minutes: 0, seconds: 0 }, 2);
    assert.equal(r.hours, 1);
    assert.equal(r.minutes, 30);
  });

  it('divide by zero throws / evaluate errors', () => {
    assert.throws(() => divideTime({ hours: 1, minutes: 0, seconds: 0 }, 0));
    const ev = evaluateTimeCalculator({
      ...createEmptyInput(),
      mode: 'divide',
      mh: '1',
      mm: '0',
      ms: '0',
      factor: '0',
    });
    assert.ok(ev.errors.factor);
    assert.equal(ev.result, null);
  });

  it('zero duration and large hours', () => {
    assert.equal(timeToSeconds({ hours: 0, minutes: 0, seconds: 0 }), 0);
    const r = secondsToTime(360000);
    assert.equal(r.days, 4);
    assert.equal(r.hours, 4);
  });

  it('validateTime rejects bad minutes', () => {
    assert.equal(validateTime({ hours: 0, minutes: 60, seconds: 0 }), false);
    assert.equal(validateTime({ hours: 1, minutes: 0, seconds: 0 }), true);
  });

  it('same-day date difference', () => {
    const r = dateTimeDifference(
      '2026-01-01',
      '09:00',
      '2026-01-01',
      '17:30'
    );
    assert.equal(r.totalSeconds, 8.5 * 3600);
    assert.equal(r.hours, 8);
    assert.equal(r.minutes, 30);
  });

  it('overnight time-to-time', () => {
    const r = timeToTimeDifference('22:30', '02:15', true);
    assert.equal(r.hours, 3);
    assert.equal(r.minutes, 45);
  });

  it('leap-year date span', () => {
    const r = dateTimeDifference(
      '2024-02-28',
      '12:00',
      '2024-03-01',
      '12:00'
    );
    assert.equal(r.days, 2);
  });

  it('end before start → negative date-diff', () => {
    const r = dateTimeDifference(
      '2026-01-02',
      '00:00',
      '2026-01-01',
      '00:00'
    );
    assert.equal(r.isNegative, true);
    assert.equal(r.days, 1);
  });

  it('evaluate add default sample', () => {
    const ev = evaluateTimeCalculator(createEmptyInput());
    assert.ok(ev.result);
    assert.equal(ev.result?.hours, 3);
    assert.equal(ev.result?.minutes, 46);
    assert.equal(ev.result?.seconds, 15);
  });

  it('evaluate invalid minutes', () => {
    const ev = evaluateTimeCalculator({
      ...createEmptyInput(),
      a1m: '60',
    });
    assert.equal(ev.result, null);
    assert.ok(ev.errors.a1m);
  });
});

{
  const r = addTime([...WORKED_EXAMPLE.inputs.times]);
  assert.equal(r.totalSeconds, WORKED_EXAMPLE.outputs.totalSeconds);
  assert.equal(r.days, WORKED_EXAMPLE.outputs.days);
  assert.equal(r.hours, WORKED_EXAMPLE.outputs.hours);
  assert.equal(r.minutes, WORKED_EXAMPLE.outputs.minutes);
  assert.equal(r.seconds, WORKED_EXAMPLE.outputs.seconds);
  assert.equal(r.isNegative, WORKED_EXAMPLE.outputs.isNegative);
  assert.equal(r.formatted, WORKED_EXAMPLE.outputs.formatted);
  assert.equal(r.formattedCompact, WORKED_EXAMPLE.outputs.formattedCompact);
}

console.log('time calculation.test.ts: ok');
