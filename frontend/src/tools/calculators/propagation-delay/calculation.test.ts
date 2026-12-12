import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  SPEED_OF_LIGHT_MPS,
  calculateDistance,
  calculatePropagationDelay,
  calculatePropagationSpeed,
  calculateVelocityFactor,
  convertPropagationDelay,
  exampleEthernetDelayS,
  exampleLongHaulDelayS,
  getMaterialVelocityFactor,
} from './calculation';
import { createBlankInput, createEmptyInput, MATERIAL_VF } from './types';
import {
  distanceToMeters,
  metersToDistance,
  secondsToTime,
} from './units';
import { evaluatePropagationDelay } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('propagation delay', () => {
  it('TEST 1 — basic 100 m · VF=1', () => {
    const t = calculatePropagationDelay(100, 1);
    assert.ok(Math.abs(t - 100 / SPEED_OF_LIGHT_MPS) < 1e-18);
  });

  it('TEST 2 — Ethernet 3 m · VF=0.65', () => {
    const t = exampleEthernetDelayS(3, 0.65);
    const v = SPEED_OF_LIGHT_MPS * 0.65;
    assert.ok(Math.abs(t - 3 / v) < 1e-18);
    assert.ok(Math.abs(t * 1e9 - (3 / v) * 1e9) < 1e-6);
  });

  it('TEST 3 — material VF presets', () => {
    assert.equal(getMaterialVelocityFactor('vacuum'), 1);
    assert.equal(getMaterialVelocityFactor('pe'), MATERIAL_VF.pe);
    assert.equal(getMaterialVelocityFactor('custom'), null);
    const a = convertPropagationDelay({
      ...createEmptyInput(),
      material: 'vacuum',
      velocityFactor: '1',
    });
    const b = convertPropagationDelay({
      ...createEmptyInput(),
      material: 'pe',
      velocityFactor: String(MATERIAL_VF.pe),
    });
    assert.ok(!('error' in a) && !('error' in b));
    if ('error' in a || 'error' in b) return;
    assert.ok(a.delayS < b.delayS);
  });

  it('TEST 4 — double distance → double delay', () => {
    const t1 = calculatePropagationDelay(100, 0.66);
    const t2 = calculatePropagationDelay(200, 0.66);
    assert.ok(Math.abs(t2 / t1 - 2) < 1e-12);
  });

  it('TEST 5 — higher VF → lower delay', () => {
    const slow = calculatePropagationDelay(100, 0.5);
    const fast = calculatePropagationDelay(100, 0.9);
    assert.ok(fast < slow);
  });

  it('TEST 6 — unit conversions', () => {
    assert.equal(distanceToMeters(1, 'km'), 1000);
    assert.ok(Math.abs(distanceToMeters(1, 'ft') - 0.3048) < 1e-12);
    assert.ok(Math.abs(metersToDistance(1609.344, 'mi') - 1) < 1e-12);
    assert.equal(secondsToTime(1, 'ms'), 1000);
    assert.equal(secondsToTime(1e-6, 'us'), 1);
    assert.equal(secondsToTime(1e-9, 'ns'), 1);
    const a = convertPropagationDelay(createEmptyInput());
    const b = convertPropagationDelay({
      ...createEmptyInput(),
      distance: '0.1',
      distanceUnit: 'km',
    });
    assert.ok(!('error' in a) && !('error' in b));
    if ('error' in a || 'error' in b) return;
    assert.ok(Math.abs(a.delayS - b.delayS) < 1e-15);
  });

  it('TEST 7 — reverse distance helper', () => {
    const t = calculatePropagationDelay(50, 0.7);
    const d = calculateDistance(t, 0.7);
    assert.ok(Math.abs(d - 50) < 1e-9);
    assert.ok(
      Math.abs(
        calculateVelocityFactor(calculatePropagationSpeed(0.65)) - 0.65
      ) < 1e-12
    );
  });

  it('TEST 8 — validation', () => {
    assert.equal(evaluatePropagationDelay(createBlankInput()).result, null);
    assert.equal(
      evaluatePropagationDelay({ ...createEmptyInput(), distance: '-1' })
        .result,
      null
    );
    assert.equal(
      evaluatePropagationDelay({
        ...createEmptyInput(),
        velocityFactor: '0',
      }).result,
      null
    );
    assert.equal(
      evaluatePropagationDelay({
        ...createEmptyInput(),
        velocityFactor: '1.1',
      }).result,
      null
    );
    const zero = convertPropagationDelay({
      ...createEmptyInput(),
      distance: '0',
      velocityFactor: '1',
    });
    assert.ok(!('error' in zero));
    if ('error' in zero) return;
    assert.equal(zero.delayS, 0);
  });

  it('worked examples', () => {
    const long = exampleLongHaulDelayS(5667);
    assert.ok(Math.abs(long - (5667 * 1000) / SPEED_OF_LIGHT_MPS) < 1e-12);
    assert.ok(Math.abs(long * 1000 - 18.903) < 0.01);
    const eth = exampleEthernetDelayS();
    assert.ok(eth * 1e9 > 15 && eth * 1e9 < 16);
  });

  it('defaults evaluate', () => {
    const e = evaluatePropagationDelay(createEmptyInput());
    assert.equal(Object.keys(e.errors).length, 0);
    assert.ok(e.result != null);
  });

  it('WORKED_EXAMPLE lock', () => {
    const example = convertPropagationDelay({ ...WORKED_EXAMPLE.inputs });
    assert.ok(!('error' in example));
    if ('error' in example) return;
    assert.equal(example.distanceM, WORKED_EXAMPLE.outputs.distanceM);
    assert.equal(example.velocityFactor, WORKED_EXAMPLE.outputs.velocityFactor);
    assert.equal(example.speedMps, WORKED_EXAMPLE.outputs.speedMps);
    assert.ok(
      Math.abs(example.delayS - WORKED_EXAMPLE.outputs.delayS) < 1e-6
    );
  });
});
