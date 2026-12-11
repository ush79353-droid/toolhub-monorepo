import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateCattlePerAcre,
  lookupAumPerAc,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('cattle-per-acre', () => {
  it('Omni default table: Good + 350–450 mm → 0.8 AUM/ac', () => {
    assert.equal(lookupAumPerAc('p350_450', 'good'), 0.8);
  });

  it('1 ac, cow 1000, good/350-450, 50% util → ≈0.4044 cattle/ac', () => {
    const r = calculateCattlePerAcre({
      cattleTypeId: 'cow_1000',
      customAnimalUnits: null,
      pastureAcres: 1,
      forageMode: 'estimate',
      precipitationId: 'p350_450',
      conditionId: 'good',
      manualAumPerAc: null,
      utilizationPercent: 50,
    });
    assert.ok(Math.abs(r.estimatedKgPerAc - 335.66) < 0.02);
    assert.ok(Math.abs(r.monthlyForageKgPerAc - 167.83) < 0.02);
    assert.ok(Math.abs(r.cattlePerAc - 0.4044) < 0.001);
  });

  it('yearling AU 0.85 → higher stocking than 1000-lb cow', () => {
    const r = calculateCattlePerAcre({
      cattleTypeId: 'yearling',
      customAnimalUnits: null,
      pastureAcres: 1,
      forageMode: 'estimate',
      precipitationId: 'p350_450',
      conditionId: 'good',
      manualAumPerAc: null,
      utilizationPercent: 50,
    });
    assert.ok(Math.abs(r.cattlePerAc - 0.476) < 0.002);
  });
});

{
  const r = calculateCattlePerAcre(WORKED_EXAMPLE.inputs);
  assert.ok(
    Math.abs(r.estimatedAumPerAc - WORKED_EXAMPLE.outputs.estimatedAumPerAc) <
      1e-6,
  );
  assert.ok(
    Math.abs(r.estimatedKgPerAc - WORKED_EXAMPLE.outputs.estimatedKgPerAc) <
      1e-6,
  );
  assert.ok(
    Math.abs(
      r.monthlyForageKgPerAc - WORKED_EXAMPLE.outputs.monthlyForageKgPerAc,
    ) < 1e-6,
  );
  assert.ok(
    Math.abs(r.totalForageKg - WORKED_EXAMPLE.outputs.totalForageKg) < 1e-6,
  );
  assert.ok(
    Math.abs(r.totalForageAum - WORKED_EXAMPLE.outputs.totalForageAum) < 1e-6,
  );
  assert.ok(
    Math.abs(r.totalCattle - WORKED_EXAMPLE.outputs.totalCattle) < 1e-6,
  );
  assert.ok(
    Math.abs(r.cattlePerAc - WORKED_EXAMPLE.outputs.cattlePerAc) < 1e-6,
  );
  assert.equal(r.animalUnits, WORKED_EXAMPLE.outputs.animalUnits);
  assert.equal(r.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}
