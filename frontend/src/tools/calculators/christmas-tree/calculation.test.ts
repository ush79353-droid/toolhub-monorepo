import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateBaubleCoveragePercent,
  calculateConeLateralArea,
  calculateConicalHelixLength,
  calculateTreeVolume,
  generateChristmasTreeResult,
  rotationsFromSpacing,
  toMeters,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateChristmasTree } from './validation';

describe('christmas-tree-calculator', () => {
  it('unit conversions', () => {
    assert.equal(toMeters(100, 'cm'), 1);
    assert.equal(toMeters(1, 'm'), 1);
    assert.ok(Math.abs(toMeters(12, 'in') - 0.3048) < 1e-12);
    assert.equal(toMeters(1, 'ft'), 0.3048);
  });

  it('cone volume and lateral area', () => {
    const h = 1.8;
    const r = 0.5;
    const V = calculateTreeVolume(h, r);
    const A = calculateConeLateralArea(h, r);
    assert.ok(Math.abs(V - (1 / 3) * Math.PI * r * r * h) < 1e-12);
    assert.ok(
      Math.abs(A - Math.PI * r * Math.sqrt(r * r + h * h)) < 1e-12
    );
  });

  it('helix length grows with rotations', () => {
    const short = calculateConicalHelixLength(1.8, 0.5, 4);
    const long = calculateConicalHelixLength(1.8, 0.5, 12);
    assert.ok(long > short);
    assert.ok(short > 1.8); // longer than height alone
  });

  it('spacing ↔ rotations', () => {
    assert.ok(Math.abs(rotationsFromSpacing(1.8, 0.15) - 12) < 1e-12);
  });

  it('default fixture evaluates', () => {
    const { result, errors } = evaluateChristmasTree(createEmptyInput());
    assert.equal(Object.keys(errors).length, 0);
    assert.ok(result);
    assert.equal(result!.heightM, 1.8);
    assert.equal(result!.diameterM, 1);
    assert.equal(result!.rotations, 12);
    assert.ok(result!.strandLengthM > 0);
    assert.ok(result!.baubleCount > 0);
  });

  it('bauble coverage capped at 100%', () => {
    const pct = calculateBaubleCoveragePercent(10_000, 0.2, 1);
    assert.equal(pct, 100);
  });

  it('rejects non-positive height', () => {
    const bad = evaluateChristmasTree({
      ...createEmptyInput(),
      height: '0',
    });
    assert.ok(bad.errors.height);
    assert.equal(bad.result, null);
  });

  it('generate result medium density', () => {
    const r = generateChristmasTreeResult({
      heightM: 1.8,
      diameterM: 1,
      lengthUnit: 'cm',
      rotations: 12,
      baubleDiameterM: 0.06,
      baubleDensity: 'medium',
      customBaubleCount: null,
    });
    const area = calculateConeLateralArea(1.8, 0.5);
    assert.equal(r.baubleCount, Math.round(18 * area));
  });
});

import { WORKED_EXAMPLE } from './worked-example';

{
  const r = generateChristmasTreeResult({
    heightM: WORKED_EXAMPLE.inputs.heightM,
    diameterM: WORKED_EXAMPLE.inputs.diameterM,
    lengthUnit: WORKED_EXAMPLE.inputs.lengthUnit,
    rotations: WORKED_EXAMPLE.inputs.rotations,
    baubleDiameterM: WORKED_EXAMPLE.inputs.baubleDiameterM,
    baubleDensity: WORKED_EXAMPLE.inputs.baubleDensity,
    customBaubleCount: WORKED_EXAMPLE.inputs.customBaubleCount,
  });
  assert.ok(Math.abs(r.lateralAreaM2 - WORKED_EXAMPLE.outputs.lateralAreaM2) < 1e-6);
  assert.equal(r.lateralAreaFormatted, WORKED_EXAMPLE.outputs.lateralAreaFormatted);
  assert.ok(Math.abs(r.coneVolumeM3 - WORKED_EXAMPLE.outputs.coneVolumeM3) < 1e-6);
  assert.equal(r.coneVolumeFormatted, WORKED_EXAMPLE.outputs.coneVolumeFormatted);
  assert.ok(Math.abs(r.strandLengthM - WORKED_EXAMPLE.outputs.strandLengthM) < 1e-6);
  assert.equal(r.strandLengthFormatted, WORKED_EXAMPLE.outputs.strandLengthFormatted);
  assert.equal(r.baubleCount, WORKED_EXAMPLE.outputs.baubleCount);
  assert.ok(
    Math.abs(r.baubleCoveragePercent - WORKED_EXAMPLE.outputs.baubleCoveragePercent) < 1e-6
  );
  assert.equal(r.baubleSummary, WORKED_EXAMPLE.outputs.baubleSummary);
}
