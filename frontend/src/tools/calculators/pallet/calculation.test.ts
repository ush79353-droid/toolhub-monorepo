import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculatePackagesPerLayer,
  calculateStackingLayers,
  convertLength,
  generatePackageOrientations,
  generatePalletResult,
  optimizePackagePlacement,
  calculateMaxPackagesByWeight,
} from './calculation';
import { evaluatePallet } from './validation';
import { createEmptyInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('fixture 1200×1000 / 150×200×200 → 200', () => {
  it('specified orientation yields 40×5=200', () => {
    const perLayer = calculatePackagesPerLayer(1.2, 1.0, 0.15, 0.2);
    assert.equal(perLayer.alongL, 8);
    assert.equal(perLayer.alongW, 5);
    assert.equal(perLayer.count, 40);
    assert.equal(calculateStackingLayers(1.0, 0.2), 5);

    const place = optimizePackagePlacement(1.2, 1.0, 1.0, 0.15, 0.2, 0.2);
    assert.ok(place.packages >= 200);
    assert.equal(place.packagesPerLayer >= 40 || place.packages >= 200, true);

    // Exact grid path exists among orientations
    const orients = generatePackageOrientations(0.15, 0.2, 0.2);
    const match = orients.find(
      (o) =>
        Math.abs(o.footprintL - 0.15) < 1e-12 &&
        Math.abs(o.footprintW - 0.2) < 1e-12 &&
        Math.abs(o.height - 0.2) < 1e-12
    );
    assert.ok(match);
    const g = calculatePackagesPerLayer(1.2, 1.0, 0.15, 0.2);
    assert.equal(g.count * 5, 200);
  });

  it('evaluate defaults → ≥200 packages', () => {
    const { result, errors } = evaluatePallet(createEmptyInput());
    assert.equal(Object.keys(errors).length, 0);
    assert.ok(result);
    assert.ok(result!.maxPackages >= 200);
    assert.ok(result!.packagesPerLayer >= 40 || result!.maxPackages >= 200);
  });
});

describe('conversions and weight', () => {
  it('mm ↔ m', () => {
    assert.equal(convertLength(1200, 'mm', 'm'), 1.2);
  });

  it('weight cap reduces count', () => {
    assert.equal(calculateMaxPackagesByWeight(100, 20, 10), 8);
  });

  it('rejects zero package side', () => {
    const input = createEmptyInput();
    input.sideA = '0';
    const { result, errors } = evaluatePallet(input);
    assert.equal(result, null);
    assert.ok(errors.sideA);
  });
});

{
  const example = generatePalletResult({
    presetId: WORKED_EXAMPLE.inputs.presetId,
    palletLengthM: WORKED_EXAMPLE.inputs.palletLengthM,
    palletWidthM: WORKED_EXAMPLE.inputs.palletWidthM,
    maxLoadHeightM: WORKED_EXAMPLE.inputs.maxLoadHeightM,
    sideAM: WORKED_EXAMPLE.inputs.sideAM,
    sideBM: WORKED_EXAMPLE.inputs.sideBM,
    sideCM: WORKED_EXAMPLE.inputs.sideCM,
    weightEnabled: WORKED_EXAMPLE.inputs.weightEnabled,
    packageWeightKg: null,
    palletTareKg: null,
    maxLoadKg: null,
  });
  assert.equal(example.maxPackages, WORKED_EXAMPLE.outputs.maxPackages);
  assert.equal(example.packagesPerLayer, WORKED_EXAMPLE.outputs.packagesPerLayer);
  assert.equal(example.layers, WORKED_EXAMPLE.outputs.layers);
  assert.equal(example.geometricPackages, WORKED_EXAMPLE.outputs.geometricPackages);
  assert.equal(example.packingMethod, WORKED_EXAMPLE.outputs.packingMethod);
  assert.equal(example.orientationLabel, WORKED_EXAMPLE.outputs.orientationLabel);
  assert.equal(example.summaryText, WORKED_EXAMPLE.outputs.summaryText);
}
