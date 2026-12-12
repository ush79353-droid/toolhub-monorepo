import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  ITEM_GRAMS,
  LIFETIME_YEARS,
  calculatePlasticFootprint,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('calculatePlasticFootprint', () => {
  it('all zeros → zero footprint', () => {
    const r = calculatePlasticFootprint({
      petBottlesPerWeek: 0,
      bagsPerWeek: 0,
      foodWrappersPerWeek: 0,
      yogurtPerWeek: 0,
      cottonSwabsPerWeek: 0,
      detergentPerHalfYear: 0,
      bathBottlesPerHalfYear: 0,
      refillPerHalfYear: 0,
      toothbrushesPerYear: 0,
      toothpastePerYear: 0,
      takeAwayBoxPerWeek: 0,
      takeAwayCupPerWeek: 0,
      strawsPerMonth: 0,
      cutleryPerMonth: 0,
      platesPerMonth: 0,
      otherKgPerYear: 0,
    });
    assert.equal(r.kgPerYear, 0);
    assert.equal(r.lifetimeKg, 0);
  });

  it('1 PET bottle/week matches Omni grams/year', () => {
    const r = calculatePlasticFootprint({
      petBottlesPerWeek: 1,
      bagsPerWeek: 0,
      foodWrappersPerWeek: 0,
      yogurtPerWeek: 0,
      cottonSwabsPerWeek: 0,
      detergentPerHalfYear: 0,
      bathBottlesPerHalfYear: 0,
      refillPerHalfYear: 0,
      toothbrushesPerYear: 0,
      toothpastePerYear: 0,
      takeAwayBoxPerWeek: 0,
      takeAwayCupPerWeek: 0,
      strawsPerMonth: 0,
      cutleryPerMonth: 0,
      platesPerMonth: 0,
      otherKgPerYear: 0,
    });
    // Independent: (1/7)*36*365.25 / 1000 kg
    const expectedKg = ((1 / 7) * ITEM_GRAMS.petBottles * 365.25) / 1000;
    assert.ok(Math.abs(r.kgPerYear - expectedKg) < 0.001);
    assert.ok(
      Math.abs(r.lifetimeKg - expectedKg * LIFETIME_YEARS) < 0.01,
    );
  });

  it('other kg/year adds directly', () => {
    const r = calculatePlasticFootprint({
      petBottlesPerWeek: 0,
      bagsPerWeek: 0,
      foodWrappersPerWeek: 0,
      yogurtPerWeek: 0,
      cottonSwabsPerWeek: 0,
      detergentPerHalfYear: 0,
      bathBottlesPerHalfYear: 0,
      refillPerHalfYear: 0,
      toothbrushesPerYear: 0,
      toothpastePerYear: 0,
      takeAwayBoxPerWeek: 0,
      takeAwayCupPerWeek: 0,
      strawsPerMonth: 0,
      cutleryPerMonth: 0,
      platesPerMonth: 0,
      otherKgPerYear: 2.5,
    });
    assert.equal(r.kgPerYear, 2.5);
  });
});

{
  const example = calculatePlasticFootprint({ ...WORKED_EXAMPLE.inputs });
  assert.equal(example.kgPerYear, WORKED_EXAMPLE.outputs.kgPerYear);
  assert.equal(example.lbPerYear, WORKED_EXAMPLE.outputs.lbPerYear);
  assert.ok(
    Math.abs(example.lifetimeKg - WORKED_EXAMPLE.outputs.lifetimeKg) < 1e-6,
  );
}
