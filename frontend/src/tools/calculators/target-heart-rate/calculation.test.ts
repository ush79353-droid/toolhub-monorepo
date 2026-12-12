import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateTargetHeartRate,
  karvonenTarget,
  maxHeartRateFox,
} from './calculation';
import { createDefaultInput } from './types';
import { validateTargetHeartRateInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('Karvonen formula', () => {
  it('maxHR = 220 − age', () => {
    assert.equal(maxHeartRateFox(40), 180);
  });

  it('independent fixture: age 30 · rest 70 · 55%', () => {
    // max=190, reserve=120, target=70+0.55*120=136
    assert.equal(karvonenTarget(70, 120, 0.55), 136);
    const result = calculateTargetHeartRate({
      ageYears: '30',
      restingBpm: '70',
      zone: 'moderate',
      intensityPercent: '55',
    });
    assert.ok(result);
    assert.equal(result!.targetBpm, 136);
    assert.equal(result!.targetBpmRounded, 136);
  });
});

describe('validation', () => {
  it('default blank age → no result', () => {
    const v = validateTargetHeartRateInput(createDefaultInput());
    assert.equal(v.result, null);
  });

  it('rejects intensity outside selected zone', () => {
    const v = validateTargetHeartRateInput({
      ageYears: '30',
      restingBpm: '70',
      zone: 'moderate',
      intensityPercent: '75',
    });
    assert.equal(v.result, null);
    assert.ok(v.errors.intensityPercent);
  });
});

const worked = calculateTargetHeartRate({ ...WORKED_EXAMPLE.inputs });
assert.ok(worked);
assert.equal(worked.ageYears, WORKED_EXAMPLE.outputs.ageYears);
assert.equal(worked.restingBpm, WORKED_EXAMPLE.outputs.restingBpm);
assert.equal(worked.maxHr, WORKED_EXAMPLE.outputs.maxHr);
assert.equal(worked.reserve, WORKED_EXAMPLE.outputs.reserve);
assert.ok(
  Math.abs(worked.intensityFraction - WORKED_EXAMPLE.outputs.intensityFraction) < 1e-6,
);
assert.equal(worked.targetBpm, WORKED_EXAMPLE.outputs.targetBpm);
assert.equal(worked.targetBpmRounded, WORKED_EXAMPLE.outputs.targetBpmRounded);
assert.equal(worked.zoneLabel, WORKED_EXAMPLE.outputs.zoneLabel);
assert.equal(worked.zoneRangeLabel, WORKED_EXAMPLE.outputs.zoneRangeLabel);
assert.equal(worked.interpretation, WORKED_EXAMPLE.outputs.interpretation);
