import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateCatchmentAreaM2,
  calculateRainfallVolumeM3,
  convertAreaToSquareMeters,
  convertDepthToMeters,
  convertLengthToMeters,
  convertVolumeFromCubicMeters,
  generateRainfallResult,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateRainfall } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('rainfall-calculator', () => {
  it('1 mm over 1 m² = 1 L', () => {
    const depthM = convertDepthToMeters(1, 'mm');
    const vM3 = calculateRainfallVolumeM3(depthM, 1);
    assert.ok(Math.abs(vM3 - 0.001) < 1e-15);
    assert.ok(Math.abs(convertVolumeFromCubicMeters(vM3, 'L') - 1) < 1e-12);
  });

  it('100 m² × 20 mm = 2000 L = 2 m³', () => {
    const area = calculateCatchmentAreaM2(10, 10);
    assert.equal(area, 100);
    const vM3 = calculateRainfallVolumeM3(convertDepthToMeters(20, 'mm'), area);
    assert.ok(Math.abs(vM3 - 2) < 1e-12);
    assert.ok(Math.abs(convertVolumeFromCubicMeters(vM3, 'L') - 2000) < 1e-9);
  });

  it('inch depth and ft² area convert correctly', () => {
    // 1 in over 1 ft² = 0.0254 m × 0.09290304 m² ≈ 0.0023597 m³ ≈ 2.36 L
    const a = convertAreaToSquareMeters(1, 'ft2');
    const d = convertDepthToMeters(1, 'in');
    const v = calculateRainfallVolumeM3(d, a);
    assert.ok(Math.abs(convertVolumeFromCubicMeters(v, 'L') - 2.359737) < 1e-5);
  });

  it('US gallons and cubic feet from m³', () => {
    assert.ok(
      Math.abs(convertVolumeFromCubicMeters(1, 'gal') - 264.172052358) < 1e-9
    );
    assert.ok(
      Math.abs(convertVolumeFromCubicMeters(1, 'ft3') - 35.314666721) < 1e-9
    );
  });

  it('mixed length units: 10 m × 1000 cm = 100 m²', () => {
    const L = convertLengthToMeters(10, 'm');
    const W = convertLengthToMeters(1000, 'cm');
    assert.equal(calculateCatchmentAreaM2(L, W), 100);
  });

  it('default fixture and zero rainfall', () => {
    const ok = evaluateRainfall(createEmptyInput());
    assert.ok(ok.result);
    assert.ok(Math.abs(ok.result!.volumeM3 - 2) < 1e-12);

    const zero = evaluateRainfall({
      ...createEmptyInput(),
      depth: '0',
    });
    assert.ok(zero.result);
    assert.equal(zero.result!.volumeM3, 0);
  });

  it('advanced direct area mode', () => {
    const ev = evaluateRainfall({
      ...createEmptyInput(),
      areaSource: 'direct',
      area: '50',
      areaUnit: 'm2',
      depth: '10',
      depthUnit: 'mm',
      volumeUnit: 'L',
    });
    assert.ok(ev.result);
    assert.ok(Math.abs(ev.result!.volumeM3 - 0.5) < 1e-12);
    assert.ok(Math.abs(convertVolumeFromCubicMeters(ev.result!.volumeM3, 'L') - 500) < 1e-9);
  });

  it('rejects negative dimensions', () => {
    const bad = evaluateRainfall({
      ...createEmptyInput(),
      length: '-1',
    });
    assert.equal(bad.result, null);
    assert.ok(bad.errors.length);
  });
});

{
  const example = generateRainfallResult({ ...WORKED_EXAMPLE.inputs });
  assert.ok(Math.abs(example.volumeM3 - WORKED_EXAMPLE.outputs.volumeM3) < 1e-6);
  assert.equal(example.areaFormatted, WORKED_EXAMPLE.outputs.areaFormatted);
  assert.equal(example.depthFormatted, WORKED_EXAMPLE.outputs.depthFormatted);
  assert.equal(example.volumeFormatted, WORKED_EXAMPLE.outputs.volumeFormatted);
}
