import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  acosh,
  calculateCoaxialImpedance,
  calculatePropagationDelay,
  calculateTwistedPairImpedance,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateCableImpedance } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('coaxial impedance', () => {
  it('EXAMPLE 1 — d=1, D=5, εr=2.25 → ≈64.38 Ω', () => {
    const z = calculateCoaxialImpedance(5, 1, 2.25);
    const expected = Number((40 * Math.log(5)).toPrecision(12));
    assert.equal(z, expected);
    assert.ok(Math.abs(z - 64.38) < 0.01);
  });

  it('invalid D ≤ d → NaN', () => {
    assert.ok(Number.isNaN(calculateCoaxialImpedance(2, 5, 2.25)));
  });
});

describe('twisted pair', () => {
  it('EXAMPLE 2 — d=0.5, s=1.5, εr=2.25', () => {
    const z = calculateTwistedPairImpedance(1.5, 0.5, 2.25);
    const expected = (120 / Math.sqrt(2.25)) * acosh(3);
    assert.ok(Math.abs(z - expected) < 1e-9);
  });

  it('invalid s ≤ d → NaN', () => {
    assert.ok(Number.isNaN(calculateTwistedPairImpedance(1, 2, 2.25)));
  });
});

describe('propagation', () => {
  it('delay ns/m for εr=2.25', () => {
    const td = calculatePropagationDelay(2.25);
    assert.ok(td > 0);
    assert.ok(Math.abs(td - (1.5 / 299792458) * 1e9) < 1e-6);
  });
});

describe('evaluateCableImpedance', () => {
  it('defaults coax → ~64.38 Ω', () => {
    const { result, errors } = evaluateCableImpedance(createEmptyInput());
    assert.equal(Object.keys(errors).length, 0);
    assert.ok(result);
    assert.ok(Math.abs(result!.impedanceOhm - 40 * Math.log(5)) < 1e-9);
    assert.equal(result!.cutoffLabel, 'Not applicable for this model');
  });

  it('EXAMPLE 3 — invalid coax geometry', () => {
    const { result, errors } = evaluateCableImpedance({
      ...createEmptyInput(),
      conductorDiameter: '5',
      shieldInnerDiameter: '2',
    });
    assert.equal(result, null);
    assert.ok(errors.shieldInnerDiameter);
  });

  it('EXAMPLE 4 — invalid twisted geometry', () => {
    const { result, errors } = evaluateCableImpedance({
      ...createEmptyInput(),
      cableType: 'twisted-pair',
      conductorDiameter: '2',
      centerSpacing: '1',
    });
    assert.equal(result, null);
    assert.ok(errors.centerSpacing);
  });

  it('rejects εr ≤ 0', () => {
    const { result, errors } = evaluateCableImpedance({
      ...createEmptyInput(),
      relativePermittivity: '0',
    });
    assert.equal(result, null);
    assert.ok(errors.relativePermittivity);
  });
});

{
  const example = calculateCoaxialImpedance(
    WORKED_EXAMPLE.inputs.outerInnerDiameter,
    WORKED_EXAMPLE.inputs.innerDiameter,
    WORKED_EXAMPLE.inputs.relativePermittivity,
  );
  assert.ok(Math.abs(example - WORKED_EXAMPLE.outputs.impedanceOhm) < 1e-6);
}
