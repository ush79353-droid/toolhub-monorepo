import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  addTimeEntries,
  calculateThirtyMinResult,
  convertToSeconds,
  formatTotalTime,
} from './calculation';
import { createEmptyInput, resizeEntries } from './types';
import { evaluateThirtyMin } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('thirty-min', () => {
  it('30 min + 30 min = 1 hour', () => {
    const r = calculateThirtyMinResult([
      { value: 30, unit: 'minutes' },
      { value: 30, unit: 'minutes' },
    ]);
    assert.equal(r.totalSeconds, 3600);
    assert.equal(r.formattedResult, '1 hour');
  });

  it('30 min + 45 min = 1 hour 15 minutes', () => {
    const r = calculateThirtyMinResult([
      { value: 30, unit: 'minutes' },
      { value: 45, unit: 'minutes' },
    ]);
    assert.equal(r.formattedResult, '1 hour 15 minutes');
  });

  it('1 hour + 30 minutes = 1 hour 30 minutes', () => {
    const r = calculateThirtyMinResult([
      { value: 1, unit: 'hours' },
      { value: 30, unit: 'minutes' },
    ]);
    assert.equal(r.formattedResult, '1 hour 30 minutes');
  });

  it('unit conversions', () => {
    assert.equal(convertToSeconds(30, 'minutes'), 1800);
    assert.equal(convertToSeconds(1, 'hours'), 3600);
    assert.equal(convertToSeconds(1, 'days'), 86_400);
    assert.equal(convertToSeconds(90, 'seconds'), 90);
  });

  it('1 day + 2 hours', () => {
    const r = calculateThirtyMinResult([
      { value: 1, unit: 'days' },
      { value: 2, unit: 'hours' },
    ]);
    assert.equal(r.totalSeconds, 86_400 + 7200);
    assert.equal(r.formattedResult, '1 day 2 hours');
  });

  it('three mixed entries', () => {
    const total = addTimeEntries([
      { value: 15, unit: 'minutes' },
      { value: 15, unit: 'minutes' },
      { value: 30, unit: 'seconds' },
    ]);
    assert.equal(total, 15 * 60 + 15 * 60 + 30);
    assert.equal(formatTotalTime(total), '30 minutes 30 seconds');
  });

  it('resizeEntries preserves then pads', () => {
    const base = createEmptyInput().entries;
    base[0]!.value = '30';
    const three = resizeEntries(base, 3);
    assert.equal(three.length, 3);
    assert.equal(three[0]!.value, '30');
    assert.equal(three[2]!.value, '0');
    const two = resizeEntries(three, 2);
    assert.equal(two.length, 2);
    assert.equal(two[0]!.value, '30');
  });

  it('default evaluate is 0 minutes', () => {
    const { result, errors } = evaluateThirtyMin(createEmptyInput());
    assert.deepEqual(errors, {});
    assert.equal(result!.formattedResult, '0 minutes');
    assert.equal(result!.totalSeconds, 0);
  });

  it('rejects negative values', () => {
    const input = createEmptyInput();
    input.entries[0]!.value = '-1';
    const { result, errors } = evaluateThirtyMin(input);
    assert.equal(result, null);
    assert.ok(Object.keys(errors).some((k) => k.startsWith('entry-')));
  });

  it('rejects invalid entry count', () => {
    const input = createEmptyInput();
    input.numberOfTimes = '1';
    const { result, errors } = evaluateThirtyMin(input);
    assert.equal(result, null);
    assert.ok(errors.numberOfTimes);
  });

  it('decimal minutes', () => {
    const r = calculateThirtyMinResult([
      { value: 0.5, unit: 'minutes' },
      { value: 0.5, unit: 'minutes' },
    ]);
    assert.equal(r.totalSeconds, 60);
    assert.equal(r.formattedResult, '1 minute');
  });

  it('locks WORKED_EXAMPLE to calculateThirtyMinResult', () => {
    const worked = calculateThirtyMinResult(WORKED_EXAMPLE.inputs.entries);
    assert.equal(worked.totalSeconds, WORKED_EXAMPLE.outputs.totalSeconds);
    assert.equal(worked.totalMinutes, WORKED_EXAMPLE.outputs.totalMinutes);
    assert.equal(worked.totalHours, WORKED_EXAMPLE.outputs.totalHours);
    assert.equal(worked.days, WORKED_EXAMPLE.outputs.days);
    assert.equal(worked.hours, WORKED_EXAMPLE.outputs.hours);
    assert.equal(worked.minutes, WORKED_EXAMPLE.outputs.minutes);
    assert.equal(worked.seconds, WORKED_EXAMPLE.outputs.seconds);
    assert.equal(
      worked.formattedResult,
      WORKED_EXAMPLE.outputs.formattedResult
    );
    assert.equal(worked.entriesCount, WORKED_EXAMPLE.outputs.entriesCount);
    assert.deepEqual(worked.entryLabels, [...WORKED_EXAMPLE.outputs.entryLabels]);
  });
});
