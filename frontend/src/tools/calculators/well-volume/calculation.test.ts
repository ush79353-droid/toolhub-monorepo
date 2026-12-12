import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateCrossSectionArea,
  calculateWaterColumnHeight,
  calculateWellVolume,
  convertLengthToMeters,
  convertVolume,
} from './calculation';
import { createEmptyInput, LITERS_PER_M3, US_GALLONS_PER_M3 } from './types';
import { evaluateWellVolume } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('well-volume', () => {
  it('length conversions', () => {
    assert.equal(convertLengthToMeters(1000, 'mm'), 1);
    assert.equal(convertLengthToMeters(100, 'cm'), 1);
    assert.equal(convertLengthToMeters(1, 'm'), 1);
    assert.ok(Math.abs(convertLengthToMeters(1, 'in') - 0.0254) < 1e-12);
    assert.ok(Math.abs(convertLengthToMeters(1, 'ft') - 0.3048) < 1e-12);
  });

  it('worked example 0.2 m × 30 m − 10 m', () => {
    // A = π*(0.1)^2 = π/100
    // Vw = A*20 = π/5 ≈ 0.62831853 m³
    const r = calculateWellVolume({
      diameter: 0.2,
      diameterUnit: 'm',
      totalDepth: 30,
      totalDepthUnit: 'm',
      staticWaterDepth: 10,
      staticWaterDepthUnit: 'm',
      resultUnit: 'm3',
    });
    const rawA = Math.PI * 0.1 ** 2;
    const rawVw = rawA * 20;
    assert.equal(r.crossSectionAreaM2, Math.round(rawA * 1e6) / 1e6);
    assert.equal(r.waterColumnHeightMeters, 20);
    assert.equal(r.wellWaterVolumeM3, Math.round(rawVw * 1e6) / 1e6);
    assert.equal(r.threeWellVolumesM3, Math.round(3 * rawVw * 1e6) / 1e6);
    assert.equal(
      r.totalGeometricVolumeM3,
      Math.round(rawA * 30 * 1e6) / 1e6
    );
    assert.ok(Math.abs(r.liters - r.wellWaterVolumeM3 * LITERS_PER_M3) < 0.01);
    assert.ok(
      Math.abs(r.usGallons - r.wellWaterVolumeM3 * US_GALLONS_PER_M3) < 0.01
    );
  });

  it('zero static depth → full water column', () => {
    const h = calculateWaterColumnHeight(30, 0);
    assert.equal(h, 30);
  });

  it('rejects static > total via evaluate', () => {
    const input = createEmptyInput();
    input.totalDepth = '10';
    input.staticWaterDepth = '12';
    const { result, errors } = evaluateWellVolume(input);
    assert.equal(result, null);
    assert.ok(errors.staticWaterDepth);
  });

  it('rejects non-positive diameter', () => {
    const input = createEmptyInput();
    input.diameter = '0';
    const { result, errors } = evaluateWellVolume(input);
    assert.equal(result, null);
    assert.ok(errors.diameter);
  });

  it('cross section for 1 m diameter', () => {
    const a = calculateCrossSectionArea(1);
    assert.ok(Math.abs(a - Math.PI / 4) < 1e-12);
  });

  it('volume unit conversions', () => {
    assert.equal(convertVolume(1, 'liters'), 1000);
    assert.ok(Math.abs(convertVolume(1, 'us-gallons') - 264.172052) < 1e-9);
    assert.ok(Math.abs(convertVolume(1, 'ft3') - 35.314667) < 1e-9);
  });

  it('default empty input evaluates', () => {
    const { result, errors } = evaluateWellVolume(createEmptyInput());
    assert.deepEqual(errors, {});
    assert.ok(result);
    assert.equal(result!.waterColumnHeightMeters, 20);
  });

  it('locks WORKED_EXAMPLE to calculateWellVolume', () => {
    const r = calculateWellVolume(WORKED_EXAMPLE.inputs);
    assert.equal(r.waterColumnHeightMeters, WORKED_EXAMPLE.outputs.waterColumnHeightMeters);
    assert.equal(r.wellWaterVolumeM3, WORKED_EXAMPLE.outputs.wellWaterVolumeM3);
    assert.equal(r.threeWellVolumesM3, WORKED_EXAMPLE.outputs.threeWellVolumesM3);
    assert.equal(r.wellWaterVolumeDisplay, WORKED_EXAMPLE.outputs.wellWaterVolumeDisplay);
    assert.equal(r.liters, WORKED_EXAMPLE.outputs.liters);
  });
});
