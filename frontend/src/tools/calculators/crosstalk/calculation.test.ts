import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateCoupledVoltage,
  calculateCouplingCoefficient,
  calculateMicrostripGeometryK,
  calculateStriplineGeometryK,
  generateCrosstalkResult,
} from './calculation';
import { evaluateCrosstalk } from './validation';
import { createEmptyInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('geometry K', () => {
  it('microstrip s=h → K_geom = 0.5', () => {
    assert.equal(calculateMicrostripGeometryK(1e-4, 1e-4), 0.5);
  });

  it('wider spacing lowers microstrip K', () => {
    const close = calculateMicrostripGeometryK(50e-6, 100e-6);
    const far = calculateMicrostripGeometryK(300e-6, 100e-6);
    assert.ok(far < close);
  });

  it('stripline lower than microstrip for same s/h', () => {
    const ms = calculateMicrostripGeometryK(150e-6, 100e-6);
    const sl = calculateStriplineGeometryK(150e-6, 100e-6);
    assert.ok(sl < ms);
  });
});

describe('coupling & voltage', () => {
  it('Vc = K × Vs', () => {
    const K = 0.1;
    assert.equal(calculateCoupledVoltage(K, 3.3), 0.33);
  });

  it('longer couple increases K until saturation', () => {
    const short = calculateCouplingCoefficient({
      conductorType: 'microstrip',
      spacingM: 150e-6,
      heightM: 100e-6,
      lengthM: 0.01,
      riseTimeS: 1e-9,
      er: 4.2,
    });
    const long = calculateCouplingCoefficient({
      conductorType: 'microstrip',
      spacingM: 150e-6,
      heightM: 100e-6,
      lengthM: 1,
      riseTimeS: 1e-9,
      er: 4.2,
    });
    assert.ok(short.lengthFactor < 1);
    assert.equal(long.lengthFactor, 1);
    assert.ok(long.K > short.K);
    assert.ok(long.saturated);
  });

  it('faster rise increases unsaturated K (shorter Lcrit)', () => {
    const slow = calculateCouplingCoefficient({
      conductorType: 'microstrip',
      spacingM: 150e-6,
      heightM: 100e-6,
      lengthM: 0.05,
      riseTimeS: 5e-9,
      er: 4.2,
    });
    const fast = calculateCouplingCoefficient({
      conductorType: 'microstrip',
      spacingM: 150e-6,
      heightM: 100e-6,
      lengthM: 0.05,
      riseTimeS: 0.5e-9,
      er: 4.2,
    });
    assert.ok(fast.K >= slow.K);
  });

  it('defaults produce finite NEXT estimate', () => {
    const r = generateCrosstalkResult({
      conductorType: 'microstrip',
      riseTimeNs: 1,
      sourceVoltageV: 3.3,
      parallelLengthCm: 5,
      substrateHeightUm: 100,
      traceSpacingUm: 150,
      dielectricEr: 4.2,
    });
    assert.ok(Number.isFinite(r.couplingCoefficient));
    assert.ok(Number.isFinite(r.coupledVoltageV));
    assert.equal(
      Number(r.coupledVoltageV.toPrecision(10)),
      Number(
        (r.couplingCoefficient * 3.3).toPrecision(10)
      )
    );
  });
});

describe('evaluateCrosstalk', () => {
  it('empty blank → null', () => {
    const { result } = evaluateCrosstalk({
      ...createEmptyInput(),
      riseTimeNs: '',
      sourceVoltageV: '',
      parallelLengthCm: '',
      substrateHeightUm: '',
      traceSpacingUm: '',
      dielectricEr: '',
    });
    assert.equal(result, null);
  });

  it('negative rise time → error', () => {
    const { errors, result } = evaluateCrosstalk({
      ...createEmptyInput(),
      riseTimeNs: '-1',
    });
    assert.equal(result, null);
    assert.ok(errors.riseTimeNs);
  });

  it('defaults evaluate', () => {
    const { result, errors } = evaluateCrosstalk(createEmptyInput());
    assert.equal(errors.form, undefined);
    assert.ok(result);
    assert.equal(result!.conductorType, 'microstrip');
  });
});

{
  const we = WORKED_EXAMPLE;
  const r = generateCrosstalkResult({ ...we.inputs });
  assert.ok(
    Math.abs(r.couplingCoefficient - we.outputs.couplingCoefficient) < 1e-6,
  );
  assert.ok(
    Math.abs(r.coupledVoltageV - we.outputs.coupledVoltageV) < 1e-6,
  );
  assert.ok(Math.abs(r.geometryK - we.outputs.geometryK) < 1e-6);
  assert.ok(Math.abs(r.lengthFactor - we.outputs.lengthFactor) < 1e-6);
  assert.equal(r.saturated, we.outputs.saturated);
  assert.equal(r.displayK, we.outputs.displayK);
  assert.equal(r.displayVc, we.outputs.displayVc);
}
