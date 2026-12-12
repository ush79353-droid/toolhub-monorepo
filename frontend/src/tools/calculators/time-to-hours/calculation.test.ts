import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateDecimalHours,
  calculateTimeToHours,
  convertMinutesToHours,
  convertSecondsToHours,
  formatDecimalHours,
} from './calculation';
import { createBlankInput, createEmptyInput } from './types';
import { evaluateTimeToHours } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('time-to-hours', () => {
  it('basic conversion table', () => {
    const cases: [number, number, number, number][] = [
      [1, 0, 0, 1],
      [2, 30, 0, 2.5],
      [2, 30, 30, 2.508333333333333],
      [0, 45, 0, 0.75],
      [0, 0, 30, 0.008333333333333333],
      [1, 15, 0, 1.25],
      [3, 45, 30, 3.7583333333333333],
    ];
    for (const [h, m, s, expected] of cases) {
      const got = calculateDecimalHours({ hours: h, minutes: m, seconds: s });
      assert.ok(Math.abs(got - expected) < 1e-12, `${h}:${m}:${s}`);
    }
    assert.equal(
      formatDecimalHours(calculateDecimalHours({ hours: 2, minutes: 30, seconds: 30 })),
      '2.5083'
    );
  });

  it('minute and second identities', () => {
    assert.equal(convertMinutesToHours(60), 1);
    assert.equal(convertMinutesToHours(30), 0.5);
    assert.equal(convertMinutesToHours(15), 0.25);
    assert.equal(convertMinutesToHours(45), 0.75);
    assert.equal(convertSecondsToHours(3600), 1);
    assert.equal(convertSecondsToHours(1800), 0.5);
    assert.equal(convertSecondsToHours(900), 0.25);
    assert.equal(convertSecondsToHours(86400), 24);
  });

  it('rejects minutes/seconds > 59 (no overflow normalize)', () => {
    const bad = evaluateTimeToHours({
      hours: '0',
      minutes: '90',
      seconds: '0',
      showSteps: false,
    });
    assert.equal(bad.result, null);
    assert.match(bad.errors.minutes ?? '', /0 and 59/);
  });

  it('validation: negatives, empty all, zeros', () => {
    assert.equal(evaluateTimeToHours(createBlankInput()).result, null);

    const neg = evaluateTimeToHours({
      hours: '-1',
      minutes: '0',
      seconds: '0',
      showSteps: false,
    });
    assert.equal(neg.result, null);

    const zero = evaluateTimeToHours(createEmptyInput());
    assert.equal(zero.result?.decimalHours, 0);
    assert.equal(zero.result?.formattedHours, '0');

    const steps = calculateTimeToHours({ hours: 2, minutes: 45, seconds: 30 });
    assert.equal(steps.steps.length, 3);
    assert.equal(formatDecimalHours(steps.decimalHours), '2.7583');
  });
});

{
  const worked = calculateTimeToHours({ ...WORKED_EXAMPLE.inputs });
  assert.equal(worked.totalSeconds, WORKED_EXAMPLE.outputs.totalSeconds);
  assert.ok(Math.abs(worked.totalMinutes - WORKED_EXAMPLE.outputs.totalMinutes) < 1e-6);
  assert.ok(Math.abs(worked.decimalHours - WORKED_EXAMPLE.outputs.decimalHours) < 1e-6);
  assert.equal(worked.formattedHours, WORKED_EXAMPLE.outputs.formattedHours);
  assert.ok(Math.abs(worked.minutesAsHours - WORKED_EXAMPLE.outputs.minutesAsHours) < 1e-6);
  assert.ok(Math.abs(worked.secondsAsHours - WORKED_EXAMPLE.outputs.secondsAsHours) < 1e-6);
  assert.equal(worked.primaryLabel, WORKED_EXAMPLE.outputs.primaryLabel);
}
