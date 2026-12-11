import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateTotalSeconds,
  convertClockTimeToDecimal,
  formatDecimalValue,
  roundDisplay,
  validateTimeInput,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateDecimalTime } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('decimal-time-converter', () => {
  it('table fixtures (rounded display)', () => {
    const cases: Array<{
      h: number;
      m: number;
      s: number;
      hours3: number;
      minutes3: number;
      sec: number;
    }> = [
      { h: 0, m: 0, s: 0, hours3: 0, minutes3: 0, sec: 0 },
      { h: 1, m: 0, s: 0, hours3: 1, minutes3: 60, sec: 3600 },
      { h: 1, m: 30, s: 0, hours3: 1.5, minutes3: 90, sec: 5400 },
      { h: 2, m: 20, s: 0, hours3: 2.333, minutes3: 140, sec: 8400 },
      { h: 3, m: 40, s: 0, hours3: 3.667, minutes3: 220, sec: 13200 },
      { h: 0, m: 7, s: 25, hours3: 0.124, minutes3: 7.417, sec: 445 },
      { h: 0, m: 30, s: 0, hours3: 0.5, minutes3: 30, sec: 1800 },
      { h: 0, m: 45, s: 0, hours3: 0.75, minutes3: 45, sec: 2700 },
      { h: 1, m: 59, s: 59, hours3: 2, minutes3: 119.983, sec: 7199 },
      { h: 24, m: 0, s: 0, hours3: 24, minutes3: 1440, sec: 86400 },
    ];

    for (const c of cases) {
      const r = convertClockTimeToDecimal({
        hours: c.h,
        minutes: c.m,
        seconds: c.s,
      });
      assert.equal(r.totalSeconds, c.sec, `${c.h}:${c.m}:${c.s} seconds`);
      assert.equal(
        roundDisplay(r.decimalHours),
        c.hours3,
        `${c.h}:${c.m}:${c.s} hours`
      );
      assert.equal(
        roundDisplay(r.decimalMinutes),
        c.minutes3,
        `${c.h}:${c.m}:${c.s} minutes`
      );
    }
  });

  it('fractional components for 3:40:00', () => {
    const r = convertClockTimeToDecimal({ hours: 3, minutes: 40, seconds: 0 });
    assert.ok(Math.abs(r.fractionalHour - 40 / 60) < 1e-12);
    assert.equal(r.fractionalMinute, 0);
    assert.equal(formatDecimalValue(r.decimalHours), '3.667');
  });

  it('steps are dynamic', () => {
    const r = convertClockTimeToDecimal({ hours: 3, minutes: 40, seconds: 0 });
    assert.ok(r.steps.some((s) => s.includes('13200')));
    assert.ok(r.steps.some((s) => s.includes('3.667')));
  });

  it('validateTimeInput rejects bad ranges', () => {
    assert.equal(
      validateTimeInput({ hours: 1, minutes: 60, seconds: 0 }),
      false
    );
    assert.equal(
      validateTimeInput({ hours: -1, minutes: 0, seconds: 0 }),
      false
    );
    assert.equal(validateTimeInput({ hours: 1, minutes: 0, seconds: 0 }), true);
    assert.equal(
      validateTimeInput({ hours: 1, minutes: 0, seconds: 60 }),
      false
    );
  });

  it('evaluate defaults and empty/invalid', () => {
    const ok = evaluateDecimalTime(createEmptyInput());
    assert.equal(ok.result?.totalSeconds, 0);

    const empty = evaluateDecimalTime({
      hours: '',
      minutes: '0',
      seconds: '0',
    });
    assert.ok(empty.errors.hours);
    assert.equal(empty.result, null);

    const badMin = evaluateDecimalTime({
      hours: '1',
      minutes: '60',
      seconds: '0',
    });
    assert.ok(badMin.errors.minutes);

    const decimal = evaluateDecimalTime({
      hours: '1.5',
      minutes: '0',
      seconds: '0',
    });
    assert.ok(decimal.errors.hours);

    const neg = evaluateDecimalTime({
      hours: '-1',
      minutes: '0',
      seconds: '0',
    });
    assert.ok(neg.errors.hours);
  });

  it('total seconds helper', () => {
    assert.equal(
      calculateTotalSeconds({ hours: 3, minutes: 40, seconds: 0 }),
      13200
    );
  });

  it('matches WORKED_EXAMPLE literals', () => {
    const { inputs, outputs } = WORKED_EXAMPLE;
    const result = convertClockTimeToDecimal(inputs);
    assert.equal(result.totalSeconds, outputs.totalSeconds);
    assert.ok(Math.abs(result.decimalHours - outputs.decimalHours) < 1e-6);
    assert.ok(Math.abs(result.decimalMinutes - outputs.decimalMinutes) < 1e-6);
    assert.equal(result.decimalSeconds, outputs.decimalSeconds);
    assert.equal(result.formattedHours, outputs.formattedHours);
    assert.equal(result.formattedMinutes, outputs.formattedMinutes);
    assert.equal(result.formattedSeconds, outputs.formattedSeconds);
    assert.equal(result.primaryLabel, outputs.primaryLabel);
  });
});
