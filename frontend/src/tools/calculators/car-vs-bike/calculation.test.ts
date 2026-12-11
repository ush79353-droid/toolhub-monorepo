import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateCarVsBike } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('calculateCarVsBike', () => {
  it('10 km, rush, petrol 2016, 5d, 10y → CO₂ and life days', () => {
    const r = calculateCarVsBike({
      distanceKm: '10',
      daysPerWeek: '5',
      congestionId: 'rush',
      customCarSpeedKmh: '',
      bikeSpeedKmh: '16',
      engineId: 'petrol-2016-or-newer',
      co2GKm: '95',
      noxGKm: '0.06',
      gasPricePkrPerL: '250',
      fuelEconomyLPer100Km: '7',
      otherExpensesPkrYear: '0',
      horizonYears: '10',
    });
    // hours = 20/16 * 5 * 52.1429 * 10 = 3260.18125; days = hours/24
    assert.equal(r.lifeExpectancyDays, 135.8);
    const kmYear = 2 * 10 * 5 * (365.25 / 7);
    assert.equal(r.co2ReductionKg, Math.round(((95 * kmYear * 10) / 1000) * 100) / 100);
  });

  it('rejects days > 7', () => {
    assert.throws(
      () =>
        calculateCarVsBike({
          distanceKm: '5',
          daysPerWeek: '8',
          congestionId: 'average',
          customCarSpeedKmh: '',
          bikeSpeedKmh: '16',
          engineId: 'petrol-2016-or-newer',
          co2GKm: '95',
          noxGKm: '0.06',
          gasPricePkrPerL: '1',
          fuelEconomyLPer100Km: '8',
          otherExpensesPkrYear: '0',
          horizonYears: '10',
        }),
      /7/,
    );
  });
});

{
  const example = calculateCarVsBike({ ...WORKED_EXAMPLE.inputs });
  assert.ok(
    Math.abs(
      example.lifeExpectancyDays - WORKED_EXAMPLE.outputs.lifeExpectancyDays,
    ) < 1e-6,
  );
  assert.ok(
    Math.abs(example.co2ReductionKg - WORKED_EXAMPLE.outputs.co2ReductionKg) <
      1e-6,
  );
  assert.ok(
    Math.abs(example.noxReductionKg - WORKED_EXAMPLE.outputs.noxReductionKg) <
      1e-6,
  );
  assert.ok(
    Math.abs(
      example.treesEquivalent - WORKED_EXAMPLE.outputs.treesEquivalent,
    ) < 1e-6,
  );
  assert.equal(example.moneySavedPkr, WORKED_EXAMPLE.outputs.moneySavedPkr);
  assert.equal(
    example.interpretation,
    WORKED_EXAMPLE.outputs.interpretation,
  );
}

console.log('car-vs-bike/calculation.test.ts: ok');
