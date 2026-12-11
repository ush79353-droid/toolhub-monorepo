import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateTotalTime,
  convertToSeconds,
  formatTotalTime,
  splitTotalSeconds,
} from './calculation';
import {
  createEmptyInput,
  resizeTimeValues,
} from './types';
import { evaluateCountHours } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('count-hours', () => {
  it('unit conversions', () => {
    assert.equal(convertToSeconds(1, 'hours'), 3600);
    assert.equal(convertToSeconds(1, 'minutes'), 60);
    assert.equal(convertToSeconds(1, 'seconds'), 1);
    assert.equal(convertToSeconds(1.5, 'hours'), 5400);
  });

  it('2 hrs + 30 min + 45 sec + 15 min', () => {
    const r = calculateTotalTime(
      [
        { value: 2, unit: 'hours' },
        { value: 30, unit: 'minutes' },
        { value: 45, unit: 'seconds' },
      ],
      { value: 15, unit: 'minutes' }
    );
    assert.equal(r.totalSeconds, 9945);
    assert.equal(r.hours, 2);
    assert.equal(r.minutes, 45);
    assert.equal(r.seconds, 45);
    assert.equal(formatTotalTime(9945), '2 hrs : 45 min : 45 sec');
    assert.ok(Math.abs(r.totalHours - 2.7625) < 1e-9);
    assert.equal(r.totalMinutes, 165.75);
  });

  it('exercise example 7612 seconds', () => {
    const r = calculateTotalTime(
      [
        { value: 40, unit: 'minutes' },
        { value: 20, unit: 'seconds' },
        { value: 30, unit: 'minutes' },
        { value: 52, unit: 'seconds' },
        { value: 55, unit: 'minutes' },
        { value: 40, unit: 'seconds' },
      ],
      { value: 0, unit: 'hours' }
    );
    assert.equal(r.totalSeconds, 7612);
    assert.deepEqual(splitTotalSeconds(7612), {
      hours: 2,
      minutes: 6,
      seconds: 52,
    });
  });

  it('1 hour + 1 hour', () => {
    const r = calculateTotalTime(
      [
        { value: 1, unit: 'hours' },
        { value: 1, unit: 'hours' },
      ],
      { value: 0, unit: 'hours' }
    );
    assert.equal(r.totalSeconds, 7200);
    assert.equal(r.hours, 2);
  });

  it('resize preserves and grows', () => {
    const two = createEmptyInput().timeValues;
    two[0]!.value = '2';
    const five = resizeTimeValues(two, 5);
    assert.equal(five.length, 5);
    assert.equal(five[0]!.value, '2');
    const back = resizeTimeValues(five, 2);
    assert.equal(back.length, 2);
    assert.equal(back[0]!.value, '2');
  });

  it('evaluate defaults and rejects negatives', () => {
    const ok = evaluateCountHours(createEmptyInput());
    assert.ok(ok.result);
    assert.equal(ok.result!.totalSeconds, 0);

    const input = createEmptyInput();
    input.timeValues[0]!.value = '-1';
    const bad = evaluateCountHours(input);
    assert.ok(bad.errors[`entry-${input.timeValues[0]!.id}`]);
    assert.equal(bad.result, null);
  });

  it('decimal hours 1.5', () => {
    const r = calculateTotalTime(
      [
        { value: 1.5, unit: 'hours' },
        { value: 0, unit: 'hours' },
      ],
      { value: 0, unit: 'hours' }
    );
    assert.equal(r.totalSeconds, 5400);
    assert.equal(r.hours, 1);
    assert.equal(r.minutes, 30);
    assert.equal(r.seconds, 0);
  });

  it('worked example locked outputs', () => {
    const r = calculateTotalTime(
      WORKED_EXAMPLE.inputs.values.map((v) => ({ value: v.value, unit: v.unit })),
      {
        value: WORKED_EXAMPLE.inputs.additional.value,
        unit: WORKED_EXAMPLE.inputs.additional.unit,
      }
    );
    assert.equal(r.totalSeconds, WORKED_EXAMPLE.outputs.totalSeconds);
    assert.ok(Math.abs(r.totalHours - WORKED_EXAMPLE.outputs.totalHours) < 1e-6);
    assert.ok(Math.abs(r.totalMinutes - WORKED_EXAMPLE.outputs.totalMinutes) < 1e-6);
    assert.equal(r.hours, WORKED_EXAMPLE.outputs.hours);
    assert.equal(r.minutes, WORKED_EXAMPLE.outputs.minutes);
    assert.equal(r.seconds, WORKED_EXAMPLE.outputs.seconds);
    assert.equal(r.formattedResult, WORKED_EXAMPLE.outputs.formattedResult);
  });
});
