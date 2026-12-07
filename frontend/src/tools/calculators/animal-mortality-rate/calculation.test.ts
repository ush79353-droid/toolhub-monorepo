import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateAnimalMortalityRate } from './calculation';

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
