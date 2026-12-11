import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateMeatFootprint } from './calculation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('calculateMeatFootprint', () => {
  it('defaults all zero → zero footprint', () => {
    const r = calculateMeatFootprint(createDefaultInput());
    assert.equal(r.co2Kg, 0);
    assert.equal(r.proteinG, 0);
  });

  it('1 beef serving/week → month CO2 = 85.2×0.085×4.4352', () => {
    const r = calculateMeatFootprint({
      ...createDefaultInput(),
      beefServings: '1',
    });
    const expected = Math.round(85.2 * 0.085 * 4.4352 * 100) / 100;
    assert.equal(r.co2Kg, expected);
    assert.equal(r.proteinG, Math.round(0.2 * 0.085 * 1000 * 4.4352 * 10) / 10);
  });

  it('worked example literals match engine', () => {
    const example = calculateMeatFootprint(WORKED_EXAMPLE.inputs);
    assert.ok(Math.abs(example.co2Kg - WORKED_EXAMPLE.outputs.co2Kg) < 1e-6);
    assert.ok(Math.abs(example.proteinG - WORKED_EXAMPLE.outputs.proteinG) < 1e-6);
    assert.ok(Math.abs(example.waterL - WORKED_EXAMPLE.outputs.waterL) < 1e-6);
    assert.ok(Math.abs(example.landUseM2 - WORKED_EXAMPLE.outputs.landUseM2) < 1e-6);
    assert.ok(Math.abs(example.feedKg - WORKED_EXAMPLE.outputs.feedKg) < 1e-6);
    assert.equal(example.interpretation, WORKED_EXAMPLE.outputs.interpretation);
  });
});
