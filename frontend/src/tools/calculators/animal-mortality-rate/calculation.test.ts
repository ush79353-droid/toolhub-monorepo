import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateAnimalMortalityRate } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('animal-mortality-rate', () => {
  it('Omni FarmOne-style stock: 200 open, 0 born/sold, 182 close → 18 deaths / 9%', () => {
    const r = calculateAnimalMortalityRate({
      openingStock: 200,
      newborns: 0,
      animalsSold: 0,
      closingStock: 182,
      diseaseCases: 53,
      diseaseDeaths: 18,
    });
    assert.equal(r.availableStock, 200);
    assert.equal(r.deaths, 18);
    assert.ok(Math.abs(r.mortalityRatePercent - 9) < 1e-9);
    assert.ok(r.cumulativeMortality != null);
    assert.ok(Math.abs(r.cumulativeMortality! - 18 / 182) < 1e-7);
    assert.ok(r.caseMortalityPercent != null);
    assert.ok(Math.abs(r.caseMortalityPercent! - (18 / 53) * 100) < 1e-6);
  });

  it('newborns and sales: 100 + 20 − 10 − 95 = 15 deaths → 12.5%', () => {
    const r = calculateAnimalMortalityRate({
      openingStock: 100,
      newborns: 20,
      animalsSold: 10,
      closingStock: 95,
    });
    assert.equal(r.availableStock, 120);
    assert.equal(r.deaths, 15);
    assert.ok(Math.abs(r.mortalityRatePercent - 12.5) < 1e-9);
  });

  it('rejects closing+sales above available', () => {
    assert.throws(() =>
      calculateAnimalMortalityRate({
        openingStock: 10,
        newborns: 0,
        animalsSold: 5,
        closingStock: 6,
      }),
    );
  });
});

{
  const example = calculateAnimalMortalityRate({ ...WORKED_EXAMPLE.inputs });
  assert.equal(example.availableStock, WORKED_EXAMPLE.outputs.availableStock);
  assert.equal(example.deaths, WORKED_EXAMPLE.outputs.deaths);
  assert.ok(
    Math.abs(example.mortalityRatePercent - WORKED_EXAMPLE.outputs.mortalityRatePercent) < 1e-6,
  );
  assert.ok(example.cumulativeMortality != null);
  assert.ok(
    Math.abs(example.cumulativeMortality! - WORKED_EXAMPLE.outputs.cumulativeMortality) < 1e-6,
  );
  assert.ok(example.caseMortalityPercent != null);
  assert.ok(
    Math.abs(example.caseMortalityPercent! - WORKED_EXAMPLE.outputs.caseMortalityPercent) < 1e-6,
  );
  assert.equal(example.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}

console.log('animal-mortality-rate calculation.test.ts: ok');
