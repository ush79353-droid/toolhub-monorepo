import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateBatchTaktTime,
  calculateSimpleTaktTime,
  calculateWeeklyAvailableSeconds,
  calculateWeeklyTaktTime,
  convertTimeToSeconds,
  formatTaktDisplay,
} from './calculation';
import { evaluateTaktTime } from './validation';
import { createEmptyInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('simple fixture 3h / 500 → 21.6 s/unit', () => {
  it('exact 21.6', () => {
    const sec = convertTimeToSeconds(3, 'hours');
    assert.equal(sec, 10800);
    const takt = calculateSimpleTaktTime(sec, 500)!;
    assert.equal(takt, 21.6);
    const display = formatTaktDisplay(takt);
    assert.equal(display.unit, 'seconds');
    assert.equal(display.value, 21.6);
  });

  it('defaults evaluate to 21.6 s/unit', () => {
    const { result, errors } = evaluateTaktTime(createEmptyInput());
    assert.equal(Object.keys(errors).length, 0);
    assert.ok(result);
    assert.equal(result!.taktSecondsPerUnit, 21.6);
    assert.equal(result!.displayValue, 21.6);
  });
});

describe('batch and weekly', () => {
  it('batch: 10800s / 500 with size 50 → 10 batches, 1080s/batch', () => {
    const b = calculateBatchTaktTime(10800, 500, 50)!;
    assert.equal(b.taktPerUnit, 21.6);
    assert.equal(b.batchesExact, 10);
    assert.equal(b.batchesCeil, 10);
    assert.equal(b.taktPerBatch, 1080);
  });

  it('batch ceils fractional batches', () => {
    const b = calculateBatchTaktTime(1000, 105, 20)!;
    assert.equal(b.batchesExact, 5.25);
    assert.equal(b.batchesCeil, 6);
  });

  it('weekly: 8h−1h × 5d / 1000', () => {
    const avail = calculateWeeklyAvailableSeconds(8, 1, 5)!;
    assert.equal(avail, 7 * 5 * 3600);
    const takt = calculateWeeklyTaktTime(avail, 1000)!;
    assert.equal(takt, 126);
  });
});

describe('validation', () => {
  it('rejects zero demand', () => {
    const input = createEmptyInput();
    input.demand = '0';
    const { result, errors } = evaluateTaktTime(input);
    assert.equal(result, null);
    assert.ok(errors.demand);
  });

  it('time conversions', () => {
    assert.equal(convertTimeToSeconds(1, 'minutes'), 60);
    assert.equal(convertTimeToSeconds(1, 'days'), 86400);
  });
});

const exampleAvail = convertTimeToSeconds(WORKED_EXAMPLE.inputs.availableHours, 'hours');
assert.equal(exampleAvail, WORKED_EXAMPLE.outputs.availableSeconds);
const exampleTakt = calculateSimpleTaktTime(exampleAvail, WORKED_EXAMPLE.inputs.demand)!;
assert.ok(Math.abs(exampleTakt - WORKED_EXAMPLE.outputs.taktSecondsPerUnit) < 1e-6);
const exampleDisplay = formatTaktDisplay(exampleTakt);
assert.equal(exampleDisplay.value, WORKED_EXAMPLE.outputs.displayValue);
assert.equal(exampleDisplay.unit, WORKED_EXAMPLE.outputs.displayUnit);
assert.equal(exampleDisplay.label, WORKED_EXAMPLE.outputs.displayLabel);
