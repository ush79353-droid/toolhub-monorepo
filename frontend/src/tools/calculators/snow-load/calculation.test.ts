import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateSnowLoad,
  G,
  SNOW_DENSITIES_KG_M3,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('snow-load', () => {
  it('very wet 10 cm on flat 10×10 → load from ρg', () => {
    const r = calculateSnowLoad({
      lengthM: 10,
      widthM: 10,
      pitchX12: 0,
      coverCm: 10,
      snowType: 'veryWet',
      ssKpa: 2.6,
      srKpa: 0.3,
    });
    const expected =
      (0.1 * SNOW_DENSITIES_KG_M3.veryWet * G) / 1000;
    assert.ok(Math.abs(r.snowLoadKpa - expected) < 5e-7);
    assert.ok(
      Math.abs(r.totalSnowWeightKg - expected * 100 * (1000 / G)) < 0.05,
    );
  });

  it('100 Mile House Part 9 max = max(0.55×2.6+0.3, 1)', () => {
    const r = calculateSnowLoad({
      lengthM: 10,
      widthM: 8,
      pitchX12: 0,
      coverCm: 0,
      snowType: 'veryWet',
      ssKpa: 2.6,
      srKpa: 0.3,
    });
    assert.ok(Math.abs(r.maxLoadKpa - (0.55 * 2.6 + 0.3)) < 1e-9);
  });

  it('pitch increases roof area by 1/cos', () => {
    const flat = calculateSnowLoad({
      lengthM: 12,
      widthM: 6,
      pitchX12: 0,
      coverCm: 20,
      snowType: 'settled',
      ssKpa: 2,
      srKpa: 0.2,
    });
    const pitched = calculateSnowLoad({
      lengthM: 12,
      widthM: 6,
      pitchX12: 12,
      coverCm: 20,
      snowType: 'settled',
      ssKpa: 2,
      srKpa: 0.2,
    });
    assert.ok(Math.abs(pitched.roofAreaM2 - flat.roofAreaM2 * Math.SQRT2) < 1e-6);
  });

  it('worked example', () => {
    const r = calculateSnowLoad({ ...WORKED_EXAMPLE.inputs });
    assert.equal(r.pitchDeg, WORKED_EXAMPLE.outputs.pitchDeg);
    assert.ok(Math.abs(r.roofAreaM2 - WORKED_EXAMPLE.outputs.roofAreaM2) < 1e-6);
    assert.equal(r.densityKgM3, WORKED_EXAMPLE.outputs.densityKgM3);
    assert.ok(Math.abs(r.snowLoadKpa - WORKED_EXAMPLE.outputs.snowLoadKpa) < 1e-6);
    assert.ok(Math.abs(r.totalSnowWeightKg - WORKED_EXAMPLE.outputs.totalSnowWeightKg) < 1e-6);
    assert.ok(Math.abs(r.maxLoadKpa - WORKED_EXAMPLE.outputs.maxLoadKpa) < 1e-6);
    assert.ok(Math.abs(r.maxCoverCm - WORKED_EXAMPLE.outputs.maxCoverCm) < 1e-6);
    assert.ok(Math.abs(r.maxWeightKg - WORKED_EXAMPLE.outputs.maxWeightKg) < 1e-6);
    assert.equal(r.shouldShovel, WORKED_EXAMPLE.outputs.shouldShovel);
    assert.equal(r.interpretation, WORKED_EXAMPLE.outputs.interpretation);
  });
});