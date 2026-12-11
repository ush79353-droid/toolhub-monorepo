import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateAquarium,
  circularSegmentAreaCm2,
  convertLiters,
  litersFromCm3,
  toCm,
  volumeCm3BowFront,
  volumeCm3CornerBowFront,
  volumeCm3Cube,
  volumeCm3Cylinder,
  volumeCm3HalfCylinder,
  volumeCm3QuarterCylinder,
  volumeCm3Rectangular,
} from './calculation';
import { createBlankInput, createEmptyInput, LITERS_PER_US_GAL } from './types';
import { evaluateAquarium } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function approx(actual: number, expected: number, eps = 0.02) {
  assert.ok(
    Math.abs(actual - expected) <= eps,
    `expected ~${expected}, got ${actual}`
  );
}

describe('aquarium-calculator', () => {
  it('rectangular 100×40×50 cm = 200 L', () => {
    const cm3 = volumeCm3Rectangular(100, 40, 50);
    assert.equal(cm3, 200_000);
    approx(litersFromCm3(cm3), 200);
  });

  it('cube 50 cm = 125 L', () => {
    assert.equal(volumeCm3Cube(50), 125_000);
    approx(litersFromCm3(125_000), 125);
  });

  it('cylinder r=20 h=50 ≈ 62.83 L', () => {
    approx(litersFromCm3(volumeCm3Cylinder(20, 50)), 62.83, 0.02);
  });

  it('half cylinder ≈ 31.42 L', () => {
    approx(litersFromCm3(volumeCm3HalfCylinder(20, 50)), 31.42, 0.02);
  });

  it('quarter cylinder ≈ 15.71 L', () => {
    approx(litersFromCm3(volumeCm3QuarterCylinder(20, 50)), 15.71, 0.02);
  });

  it('corner bow-front equals quarter cylinder', () => {
    assert.equal(
      volumeCm3CornerBowFront(20, 50),
      volumeCm3QuarterCylinder(20, 50)
    );
  });

  it('bow-front exceeds plain rectangle of (W−B) depth', () => {
    const bow = volumeCm3BowFront(100, 40, 50, 10);
    const rect = volumeCm3Rectangular(100, 30, 50);
    assert.ok(bow > rect);
    assert.ok(Number.isFinite(circularSegmentAreaCm2(100, 10)));
  });

  it('75 US gal ≈ 283.91 L', () => {
    approx(75 * LITERS_PER_US_GAL, 283.91, 0.01);
    approx(convertLiters(283.906, 'us-gal'), 75, 0.01);
  });

  it('unit conversion: inches match cm for rectangular', () => {
    const cm = calculateAquarium({
      ...createEmptyInput(),
      shape: 'rectangular',
      length: '100',
      width: '40',
      height: '50',
      lengthUnit: 'cm',
    });
    const inch = calculateAquarium({
      ...createEmptyInput(),
      shape: 'rectangular',
      length: String(100 / 2.54),
      width: String(40 / 2.54),
      height: String(50 / 2.54),
      lengthUnit: 'in',
    });
    approx(cm.volumeLiters, inch.volumeLiters, 0.05);
    assert.equal(toCm(1, 'ft'), 30.48);
  });

  it('default empty input is 200 L rectangular', () => {
    const r = calculateAquarium(createEmptyInput());
    approx(r.volumeLiters, 200);
    assert.equal(r.shape, 'rectangular');
  });

  it('validation rejects blank and bowDepth ≥ width', () => {
    const blank = evaluateAquarium(createBlankInput());
    assert.equal(blank.result, null);
    assert.ok(blank.errors.length);

    const badBow = evaluateAquarium({
      ...createEmptyInput(),
      shape: 'bow-front',
      length: '100',
      width: '40',
      height: '50',
      bowDepth: '40',
    });
    assert.equal(badBow.result, null);
    assert.ok(badBow.errors.bowDepth);
  });

  it('rejects zero/negative via evaluate', () => {
    const z = evaluateAquarium({
      ...createEmptyInput(),
      height: '0',
    });
    assert.equal(z.result, null);
  });
});

{
  const example = calculateAquarium({
    ...createEmptyInput(),
    shape: WORKED_EXAMPLE.inputs.shape,
    length: WORKED_EXAMPLE.inputs.length,
    width: WORKED_EXAMPLE.inputs.width,
    height: WORKED_EXAMPLE.inputs.height,
    lengthUnit: WORKED_EXAMPLE.inputs.lengthUnit,
  });
  assert.equal(example.volumeCm3, WORKED_EXAMPLE.outputs.volumeCm3);
  assert.equal(example.volumeLiters, WORKED_EXAMPLE.outputs.volumeLiters);
  assert.equal(example.displayLabel, WORKED_EXAMPLE.outputs.displayLabel);
}
