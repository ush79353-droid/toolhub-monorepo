import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateHydroelectricPower } from './calculation';
import { createDefaultInput, GRAVITY, WATER_DENSITY } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('calculateHydroelectricPower', () => {
  it('default dam: P=ηρgHQ matches independent fixture', () => {
    const eta = 0.4;
    const Q = 20;
    const H = 20;
    const expectedKw =
      Math.round(((eta * WATER_DENSITY * GRAVITY * H * Q) / 1000) * 1000) /
      1000;
    const r = calculateHydroelectricPower(createDefaultInput());
    assert.equal(r.powerKw, expectedKw);
    // Revenue uses full-precision kW before display rounding.
    assert.ok(r.revenuePkrPerYear > 300_000_000);
    assert.ok(
      Math.abs(r.revenuePkrPerYear - 25 * expectedKw * 365 * 24) < 100,
    );
  });

  it('links discharge from area × velocity when discharge empty', () => {
    const r = calculateHydroelectricPower({
      ...createDefaultInput(),
      dischargeM3s: '',
      areaM2: '5',
      velocityMs: '2',
      headM: '10',
    });
    assert.equal(r.dischargeM3s, 10);
  });

  it('locks WORKED_EXAMPLE to the engine', () => {
    const example = calculateHydroelectricPower(WORKED_EXAMPLE.inputs);
    assert.equal(example.dischargeM3s, WORKED_EXAMPLE.outputs.dischargeM3s);
    assert.ok(Math.abs(example.powerKw - WORKED_EXAMPLE.outputs.powerKw) < 1e-6);
    assert.equal(
      example.revenuePkrPerYear,
      WORKED_EXAMPLE.outputs.revenuePkrPerYear,
    );
    assert.equal(
      example.interpretation,
      WORKED_EXAMPLE.outputs.interpretation,
    );
  });
});
