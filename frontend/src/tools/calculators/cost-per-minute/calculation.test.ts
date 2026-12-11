import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  MINUTES_PER_DAY,
  MINUTES_PER_HOUR,
  SECONDS_PER_MINUTE,
  calculateCostPerDuration,
  calculateCostPerMinute,
  convertDurationToMinutes,
  roundN,
} from './calculation';
import { createBlankInput, createEmptyInput } from './types';
import { evaluateCostPerMinute } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('cost-per-minute', () => {
  it('basic cost per minute fixtures', () => {
    assert.ok(
      Math.abs(calculateCostPerMinute(40, 60, 'min') - 40 / 60) < 1e-12
    );
    assert.equal(calculateCostPerMinute(120, 120, 'min'), 1);
    assert.equal(calculateCostPerMinute(120, 2, 'hr'), 1);
    assert.equal(calculateCostPerMinute(120, 7200, 'sec'), 1);
    assert.equal(calculateCostPerMinute(300, 5, 'hr'), 1);
  });

  it('duration conversion', () => {
    assert.equal(convertDurationToMinutes(60, 'sec'), 1);
    assert.equal(convertDurationToMinutes(3600, 'sec'), 60);
    assert.equal(convertDurationToMinutes(2, 'hr'), 120);
    assert.equal(convertDurationToMinutes(24, 'hr'), MINUTES_PER_DAY);
    assert.equal(convertDurationToMinutes(1, 'day'), MINUTES_PER_DAY);
    assert.equal(MINUTES_PER_HOUR, 60);
    assert.equal(SECONDS_PER_MINUTE, 60);
  });

  it('selected-unit display rates', () => {
    const perMin = calculateCostPerDuration(60, 'min', 40, 'PKR')!;
    assert.ok(Math.abs(perMin.costPerSelectedUnit - 40 / 60) < 1e-12);

    const perHr = calculateCostPerDuration(2, 'hr', 120, 'PKR')!;
    assert.equal(perHr.costPerSelectedUnit, 60);
    assert.equal(perHr.costPerMinute, 1);

    const perSec = calculateCostPerDuration(7200, 'sec', 120, 'PKR')!;
    assert.equal(perSec.costPerMinute, 1);
    assert.ok(Math.abs(perSec.costPerSelectedUnit - 120 / 7200) < 1e-12);
  });

  it('equivalent durations match per-minute rate', () => {
    const a = calculateCostPerMinute(120, 2, 'hr');
    const b = calculateCostPerMinute(120, 120, 'min');
    const c = calculateCostPerMinute(120, 7200, 'sec');
    assert.ok(Math.abs(a - b) < 1e-12);
    assert.ok(Math.abs(b - c) < 1e-12);
  });

  it('reject zero / negative', () => {
    assert.equal(calculateCostPerDuration(0, 'min', 40, 'PKR'), null);
    assert.equal(calculateCostPerDuration(-1, 'min', 40, 'PKR'), null);
    assert.equal(calculateCostPerDuration(60, 'min', -1, 'PKR'), null);
    assert.ok(!Number.isFinite(calculateCostPerMinute(40, 0, 'min')));
  });

  it('evaluate defaults and blank', () => {
    const filled = evaluateCostPerMinute(createEmptyInput());
    assert.deepEqual(Object.keys(filled.errors), []);
    assert.ok(filled.result);
    assert.ok(
      Math.abs(filled.result!.costPerMinute - 40 / 60) < 1e-12
    );
    assert.equal(roundN(filled.result!.costPerSelectedUnit, 6), roundN(40 / 60, 6));

    const blank = evaluateCostPerMinute(createBlankInput());
    assert.equal(blank.result, null);
  });

  it('reject zero duration in evaluate', () => {
    const input = createEmptyInput();
    input.duration = '0';
    const { errors, result } = evaluateCostPerMinute(input);
    assert.ok(errors.duration);
    assert.equal(result, null);
  });

  it('worked example locked outputs', () => {
    const costPerMinute = calculateCostPerMinute(
      WORKED_EXAMPLE.inputs.cost,
      WORKED_EXAMPLE.inputs.duration,
      WORKED_EXAMPLE.inputs.unit
    );
    assert.ok(
      Math.abs(costPerMinute - WORKED_EXAMPLE.outputs.costPerMinute) < 1e-6
    );
  });
});
