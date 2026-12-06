import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateStairCarpet,
  exposedNosingPerimeterCm,
} from './calculation';

describe('stair-carpet', () => {
  it('matches Omni rounded-nosing 4-step example ≈ 273.57 cm length', () => {
    const p = exposedNosingPerimeterCm('rounded', 2.5, 2);
    const v = 18 - 2 + p;
    assert.ok(Math.abs(v - 22.1415926535) < 1e-6);

    const r = calculateStairCarpet({
      steps: 4,
      riserCm: 18,
      treadCm: 25,
      landingCm: 100,
      widthCm: 100,
      withNosing: true,
      nosingShape: 'rounded',
      nosingThicknessCm: 2,
      nosingOverhangCm: 2.5,
      extraLengthCm: 10,
      extraWidthCm: 2,
      pricePerM2: 32,
    });
    assert.ok(Math.abs(r.carpetLengthCm - 273.5664) < 1e-3);
    assert.equal(r.carpetWidthCm, 102);
    assert.ok(Math.abs(r.carpetAreaM2 - 2.790377) < 1e-4);
    assert.equal(r.totalCost, 89.29);
  });

  it('uses simple path without nosing', () => {
    // L = 3*20 + 2*25 + 0 = 110
    const r = calculateStairCarpet({
      steps: 3,
      riserCm: 20,
      treadCm: 25,
      landingCm: 0,
      widthCm: 100,
      withNosing: false,
      nosingShape: 'rounded',
      nosingThicknessCm: 2,
      nosingOverhangCm: 2.5,
      extraLengthCm: 0,
      extraWidthCm: 0,
      pricePerM2: null,
    });
    assert.equal(r.carpetLengthCm, 110);
    assert.equal(r.carpetAreaM2, 1.1);
  });
});
