import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  KM_PER_MI,
  RIEGEL_EXPONENT,
  calculatePace,
  classifyLevel,
  formatDuration,
  fromKm,
  paceSecPerKm,
  riegelPredict,
  speedKmh,
  toKm,
} from './calculation';
import { createDefaultInput, createEmptyInput } from './types';
import { syncPrevRace, validatePaceInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('pace and speed identities', () => {
  it('5 km in 25:00 → 5:00 min/km and 12 km/h', () => {
    assert.equal(paceSecPerKm(25 * 60, 5), 300);
    assert.equal(speedKmh(5, 25 * 60), 12);
  });
});

describe('Riegel prediction', () => {
  it('uses exponent 1.06', () => {
    assert.equal(RIEGEL_EXPONENT, 1.06);
  });

  it('5 km / 25:00 → 10 km ≈ 52:07 (prompt fixture)', () => {
    const predicted = riegelPredict(1500, 5, 10);
    assert.ok(Math.abs(predicted - 3127.397282523364) < 1e-6);
    const rounded = Math.round(predicted);
    assert.equal(Math.floor(rounded / 60), 52);
    assert.equal(rounded % 60, 7);
  });
});

describe('calculatePace defaults', () => {
  it('default input matches screenshot fixture', () => {
    const result = calculatePace(createDefaultInput());
    assert.ok(result);
    assert.equal(result!.paceSecPerKm, 300);
    assert.equal(result!.speedKmh, 12);
    assert.equal(Math.round(result!.predicted.totalSeconds), 3127);
    assert.ok(Math.abs(result!.adjustedPaceSecPerKm - 312.7397) < 0.01);
    assert.equal(result!.level, 'beginner');
  });

  it('male band thresholds at elite and fast anchors', () => {
    assert.equal(classifyLevel(312.74, 'male'), 'beginner');
    assert.equal(classifyLevel(233, 'male'), 'elite');
    assert.equal(classifyLevel(258, 'male'), 'fast');
  });
});

describe('unit conversion', () => {
  it('km ↔ mi preserves physical distance', () => {
    const km = 5;
    const mi = fromKm(km, 'mi');
    assert.ok(Math.abs(toKm(mi, 'mi') - km) < 1e-9);
    assert.ok(Math.abs(mi * KM_PER_MI - km) < 1e-6);
  });

  it('bidirectional sync keeps 5:00/km at 12 km/h after unit flip', () => {
    const metric = syncPrevRace(createDefaultInput(), 'distanceTime');
    const imperial = syncPrevRace(
      {
        ...metric,
        distanceUnit: 'mi',
        prevDistance: fromKm(5, 'mi').toFixed(4),
        nextDistance: fromKm(10, 'mi').toFixed(4),
      },
      'distanceTime',
    );
    assert.equal(imperial.paceMinutes, '8');
    assert.ok(Math.abs(Number(imperial.speed) - 7.4565) < 0.01);
    const back = syncPrevRace(
      {
        ...imperial,
        distanceUnit: 'km',
        prevDistance: '5',
        nextDistance: '10',
      },
      'distanceTime',
    );
    assert.equal(back.paceMinutes, '5');
    assert.equal(Number(back.speed), 12);
  });
});

describe('validation', () => {
  it('empty → no result', () => {
    const v = validatePaceInput(createEmptyInput());
    assert.equal(v.result, null);
  });

  it('rejects zero time', () => {
    const v = validatePaceInput({
      ...createDefaultInput(),
      prevHours: '0',
      prevMinutes: '0',
      prevSeconds: '0',
    });
    assert.equal(v.result, null);
    assert.ok(v.errors.prevTime);
  });
});

{
  const example = calculatePace(WORKED_EXAMPLE.inputs);
  assert.ok(example);
  assert.equal(example!.paceSecPerKm, WORKED_EXAMPLE.outputs.paceSecPerKm);
  assert.equal(example!.speedKmh, WORKED_EXAMPLE.outputs.speedKmh);
  assert.ok(
    Math.abs(
      example!.predicted.totalSeconds - WORKED_EXAMPLE.outputs.predictedTotalSeconds,
    ) < 1e-6,
  );
  assert.equal(
    formatDuration(example!.predicted.totalSeconds),
    WORKED_EXAMPLE.outputs.predictedLabel,
  );
  assert.ok(
    Math.abs(
      example!.adjustedPaceSecPerKm - WORKED_EXAMPLE.outputs.adjustedPaceSecPerKm,
    ) < 1e-6,
  );
  assert.equal(example!.level, WORKED_EXAMPLE.outputs.level);
  assert.equal(example!.levelLabel, WORKED_EXAMPLE.outputs.levelLabel);
}
