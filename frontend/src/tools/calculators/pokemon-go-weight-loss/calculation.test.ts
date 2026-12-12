import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  KCAL_PER_KG_FAT,
  calculatePokemonGoWeightLoss,
  walkingCaloriesFlat,
} from './calculation';
import { createDefaultInput } from './types';
import { validatePokemonGoWeightLossInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('ShapeSense flat walking calories', () => {
  it('independent fixture: 5 km/h · 70 kg · 1 h', () => {
    const k = 5;
    const expected =
      (0.0215 * k ** 3 - 0.1765 * k ** 2 + 0.871 * k + 1.4577) * 70 * 1;
    assert.ok(Math.abs(walkingCaloriesFlat(5, 70, 1) - expected) < 1e-9);
  });
});

describe('egg hatching path', () => {
  it('10× 2 km eggs at 5 km/h · 70 kg', () => {
    const r = calculatePokemonGoWeightLoss({
      weight: '70',
      weightUnit: 'kg',
      eggTypeKm: 2,
      eggCount: '10',
      speed: '5',
      speedUnit: 'km/h',
    })!;
    assert.equal(r.distanceKm, 20);
    assert.equal(r.timeHours, 4);
    const expectedCal = walkingCaloriesFlat(5, 70, 4);
    assert.ok(Math.abs(r.calories - expectedCal) < 1e-9);
    assert.ok(Math.abs(r.weightLostKg - expectedCal / KCAL_PER_KG_FAT) < 1e-9);
  });
});

describe('validation', () => {
  it('defaults with blank weight/eggs → no result', () => {
    const v = validatePokemonGoWeightLossInput(createDefaultInput());
    assert.equal(v.result, null);
  });

  it('rejects running-speed > 7.5 km/h', () => {
    const v = validatePokemonGoWeightLossInput({
      ...createDefaultInput(),
      weight: '70',
      eggCount: '1',
      speed: '8',
    });
    assert.equal(v.result, null);
    assert.ok(v.errors.speed);
  });
});

describe('worked example', () => {
  it('literals match engine', () => {
    const r = calculatePokemonGoWeightLoss({
      weight: String(WORKED_EXAMPLE.inputs.weightKg),
      weightUnit: 'kg',
      eggTypeKm: WORKED_EXAMPLE.inputs.eggTypeKm,
      eggCount: String(WORKED_EXAMPLE.inputs.eggCount),
      speed: String(WORKED_EXAMPLE.inputs.speedKmh),
      speedUnit: 'km/h',
    })!;
    assert.equal(r.distanceKm, WORKED_EXAMPLE.outputs.distanceKm);
    assert.equal(r.timeHours, WORKED_EXAMPLE.outputs.timeHours);
    assert.ok(Math.abs(r.calories - WORKED_EXAMPLE.outputs.calories) < 1e-6);
    assert.ok(
      Math.abs(r.weightLostKg - WORKED_EXAMPLE.outputs.weightLostKg) < 1e-6,
    );
  });
});
