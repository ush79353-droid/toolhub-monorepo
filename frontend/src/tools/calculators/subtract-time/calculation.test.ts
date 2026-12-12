import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  formatTimeDifference,
  secondsToTime,
  subtractTime,
  timeToSeconds,
  validateTimeInput,
} from './calculation';
import { createBlankInput, createEmptyInput } from './types';
import { evaluateSubtractTime } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('subtract-time-calculator', () => {
  it('equal durations → zero', () => {
    const r = subtractTime(
      { hours: 1, minutes: 30, seconds: 0 },
      { hours: 1, minutes: 30, seconds: 0 }
    );
    assert.equal(r.totalSeconds, 0);
    assert.equal(r.isNegative, false);
    assert.equal(r.hours, 0);
    assert.equal(r.minutes, 0);
    assert.equal(r.seconds, 0);
  });

  it('larger minus smaller → positive', () => {
    const r = subtractTime(
      { hours: 2, minutes: 0, seconds: 0 },
      { hours: 0, minutes: 30, seconds: 0 }
    );
    assert.equal(r.totalSeconds, 5400);
    assert.equal(r.isNegative, false);
    assert.equal(r.hours, 1);
    assert.equal(r.minutes, 30);
    assert.equal(r.seconds, 0);
  });

  it('smaller minus larger → negative', () => {
    const r = subtractTime(
      { hours: 1, minutes: 0, seconds: 0 },
      { hours: 2, minutes: 30, seconds: 0 }
    );
    assert.equal(r.totalSeconds, -5400);
    assert.equal(r.isNegative, true);
    assert.equal(r.hours, 1);
    assert.equal(r.minutes, 30);
    assert.equal(r.seconds, 0);
    assert.ok(r.formatted.startsWith('−'));
    assert.equal(r.formattedCompact, '−1:30:00');
  });

  it('worked example 1h20m30s − 0h35m45s = 0h44m45s', () => {
    const r = subtractTime(
      { hours: 1, minutes: 20, seconds: 30 },
      { hours: 0, minutes: 35, seconds: 45 }
    );
    assert.equal(timeToSeconds({ hours: 1, minutes: 20, seconds: 30 }), 4830);
    assert.equal(timeToSeconds({ hours: 0, minutes: 35, seconds: 45 }), 2145);
    assert.equal(r.totalSeconds, 2685);
    assert.equal(r.hours, 0);
    assert.equal(r.minutes, 44);
    assert.equal(r.seconds, 45);
  });

  it('seconds and minutes borrowing via integer seconds', () => {
    const r = subtractTime(
      { hours: 0, minutes: 1, seconds: 0 },
      { hours: 0, minutes: 0, seconds: 1 }
    );
    assert.equal(r.totalSeconds, 59);
    assert.equal(r.minutes, 0);
    assert.equal(r.seconds, 59);
  });

  it('large hours and zero components', () => {
    const r = subtractTime(
      { hours: 100, minutes: 0, seconds: 0 },
      { hours: 0, minutes: 0, seconds: 0 }
    );
    assert.equal(r.hours, 100);
    assert.equal(r.absSeconds, 360000);
  });

  it('max minute/second inputs', () => {
    assert.equal(validateTimeInput({ hours: 0, minutes: 59, seconds: 59 }), true);
    assert.equal(validateTimeInput({ hours: 0, minutes: 60, seconds: 0 }), false);
    assert.equal(validateTimeInput({ hours: 0, minutes: 0, seconds: 60 }), false);
  });

  it('secondsToTime and format', () => {
    const p = secondsToTime(-3661);
    assert.equal(p.isNegative, true);
    assert.equal(p.hours, 1);
    assert.equal(p.minutes, 1);
    assert.equal(p.seconds, 1);
    assert.equal(
      formatTimeDifference(p),
      '−1 hrs 1 min 1 sec'
    );
  });

  it('total minutes/hours accuracy', () => {
    const r = subtractTime(
      { hours: 2, minutes: 0, seconds: 0 },
      { hours: 0, minutes: 0, seconds: 0 }
    );
    assert.equal(r.totalMinutesAbs, 120);
    assert.equal(r.totalHoursAbs, 2);
  });

  it('evaluate default example', () => {
    const ev = evaluateSubtractTime(createEmptyInput());
    assert.ok(ev.result);
    assert.equal(ev.result?.minutes, 44);
    assert.equal(ev.result?.seconds, 45);
  });

  it('evaluate blank → null', () => {
    const ev = evaluateSubtractTime(createBlankInput());
    assert.equal(ev.result, null);
  });

  it('evaluate invalid minutes', () => {
    const ev = evaluateSubtractTime({
      ...createEmptyInput(),
      t1Minutes: '60',
    });
    assert.equal(ev.result, null);
    assert.ok(ev.errors.t1Minutes);
  });

  it('evaluate invalid / negative hours text', () => {
    const ev = evaluateSubtractTime({
      ...createEmptyInput(),
      t1Hours: '-1',
    });
    assert.ok(ev.errors.t1Hours);
  });

  it('evaluate non-numeric', () => {
    const ev = evaluateSubtractTime({
      ...createEmptyInput(),
      t2Seconds: 'abc',
    });
    assert.ok(ev.errors.t2Seconds);
  });

  it('rejects Infinity-like and decimals in fields', () => {
    const ev = evaluateSubtractTime({
      ...createEmptyInput(),
      t1Hours: '1.5',
    });
    assert.ok(ev.errors.t1Hours);
  });

  it('WORKED_EXAMPLE matches engine', () => {
    const r = subtractTime(
      WORKED_EXAMPLE.inputs.time1,
      WORKED_EXAMPLE.inputs.time2,
    );
    assert.equal(r.totalSeconds, WORKED_EXAMPLE.outputs.totalSeconds);
    assert.equal(r.hours, WORKED_EXAMPLE.outputs.hours);
    assert.equal(r.minutes, WORKED_EXAMPLE.outputs.minutes);
    assert.equal(r.seconds, WORKED_EXAMPLE.outputs.seconds);
    assert.equal(r.isNegative, WORKED_EXAMPLE.outputs.isNegative);
    assert.equal(r.formatted, WORKED_EXAMPLE.outputs.formatted);
    assert.equal(r.formattedCompact, WORKED_EXAMPLE.outputs.formattedCompact);
    assert.equal(r.primaryLabel, WORKED_EXAMPLE.outputs.primaryLabel);
  });
});
