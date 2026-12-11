import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateDutyCyclePct,
  calculateFrequencyHz,
  calculatePulseOffNs,
  calculatePulseWidthNs,
  convertNanosecondsToTime,
  convertTimeToNanoseconds,
  generateDutyCycleResult,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateDutyCycle } from './validation';

describe('duty cycle math', () => {
  it('TEST 1 — 2 ms / 8 ms → 25%', () => {
    const on = convertTimeToNanoseconds(2, 'ms');
    const t = convertTimeToNanoseconds(8, 'ms');
    assert.equal(calculateDutyCyclePct(on, t), 25);
  });

  it('TEST 2 — 5 ms / 10 ms → 50%', () => {
    const on = convertTimeToNanoseconds(5, 'ms');
    const t = convertTimeToNanoseconds(10, 'ms');
    assert.equal(calculateDutyCyclePct(on, t), 50);
  });

  it('TEST 3 — 6 ms / 8 ms → 75%', () => {
    const on = convertTimeToNanoseconds(6, 'ms');
    const t = convertTimeToNanoseconds(8, 'ms');
    assert.equal(calculateDutyCyclePct(on, t), 75);
  });

  it('TEST 4 — pulse-off 8 − 2 = 6 ms', () => {
    const on = convertTimeToNanoseconds(2, 'ms');
    const t = convertTimeToNanoseconds(8, 'ms');
    const off = calculatePulseOffNs(t, on);
    assert.equal(convertNanosecondsToTime(off, 'ms'), 6);
  });

  it('TEST 5 — reverse: 40% of 10 ms → 4 ms', () => {
    const t = convertTimeToNanoseconds(10, 'ms');
    const on = calculatePulseWidthNs(40, t);
    assert.equal(convertNanosecondsToTime(on, 'ms'), 4);
  });

  it('TEST 6 — 1000 µs / 2 ms → 50%', () => {
    const on = convertTimeToNanoseconds(1000, 'us');
    const t = convertTimeToNanoseconds(2, 'ms');
    assert.equal(calculateDutyCyclePct(on, t), 50);
  });

  it('TEST 7 — period 10 ms → 100 Hz', () => {
    const t = convertTimeToNanoseconds(10, 'ms');
    assert.equal(calculateFrequencyHz(t), 100);
  });

  it('TEST 8 — zero duty', () => {
    const t = convertTimeToNanoseconds(10, 'ms');
    assert.equal(calculateDutyCyclePct(0, t), 0);
  });

  it('TEST 9 — full duty', () => {
    const t = convertTimeToNanoseconds(10, 'ms');
    assert.equal(calculateDutyCyclePct(t, t), 100);
  });
});

describe('evaluateDutyCycle', () => {
  it('defaults evaluate to 25%', () => {
    const { result, errors } = evaluateDutyCycle(createEmptyInput());
    assert.equal(Object.keys(errors).length, 0);
    assert.ok(result);
    assert.equal(result.dutyCyclePct, 25);
    assert.equal(result.displayFrequency, '125 Hz');
  });

  it('TEST 10 — pulse > period → error', () => {
    const { result, errors } = evaluateDutyCycle({
      ...createEmptyInput(),
      pulseWidth: '10',
      period: '8',
    });
    assert.equal(result, null);
    assert.ok(errors.pulseWidth);
  });

  it('TEST 11 — period zero → error', () => {
    const { result, errors } = evaluateDutyCycle({
      ...createEmptyInput(),
      period: '0',
    });
    assert.equal(result, null);
    assert.ok(errors.period);
  });

  it('TEST 12 — negative pulse → error', () => {
    const { result, errors } = evaluateDutyCycle({
      ...createEmptyInput(),
      pulseWidth: '-1',
    });
    assert.equal(result, null);
    assert.ok(errors.pulseWidth);
  });

  it('pulse-width mode solves tON', () => {
    const { result, errors } = evaluateDutyCycle({
      ...createEmptyInput(),
      mode: 'pulse-width',
      dutyCyclePct: '40',
      period: '10',
      periodUnit: 'ms',
      resultTimeUnit: 'ms',
    });
    assert.equal(Object.keys(errors).length, 0);
    assert.ok(result);
    assert.equal(result.dutyCyclePct, 40);
    assert.equal(convertNanosecondsToTime(result.pulseOnNs, 'ms'), 4);
  });

  it('duty > 100 → error', () => {
    const { result, errors } = evaluateDutyCycle({
      ...createEmptyInput(),
      mode: 'pulse-width',
      dutyCyclePct: '120',
      period: '10',
    });
    assert.equal(result, null);
    assert.ok(errors.dutyCyclePct);
  });
});

describe('generateDutyCycleResult', () => {
  it('article example summary', () => {
    const r = generateDutyCycleResult({
      pulseOnNs: convertTimeToNanoseconds(2, 'ms'),
      periodNs: convertTimeToNanoseconds(8, 'ms'),
      resultTimeUnit: 'ms',
    });
    assert.equal(r.displayDuty, '25 %');
    assert.equal(r.displayPulseOff, '6 ms');
  });
});

import { WORKED_EXAMPLE } from './worked-example';

{
  const r = generateDutyCycleResult(WORKED_EXAMPLE.inputs);
  assert.equal(r.dutyCyclePct, WORKED_EXAMPLE.outputs.dutyCyclePct);
  assert.equal(r.pulseOnNs, WORKED_EXAMPLE.outputs.pulseOnNs);
  assert.equal(r.pulseOffNs, WORKED_EXAMPLE.outputs.pulseOffNs);
  assert.equal(r.periodNs, WORKED_EXAMPLE.outputs.periodNs);
  assert.equal(r.frequencyHz, WORKED_EXAMPLE.outputs.frequencyHz);
  assert.equal(r.displayDuty, WORKED_EXAMPLE.outputs.displayDuty);
  assert.equal(r.displayPulseOn, WORKED_EXAMPLE.outputs.displayPulseOn);
  assert.equal(r.displayPulseOff, WORKED_EXAMPLE.outputs.displayPulseOff);
  assert.equal(r.displayPeriod, WORKED_EXAMPLE.outputs.displayPeriod);
  assert.equal(r.displayFrequency, WORKED_EXAMPLE.outputs.displayFrequency);
}
