import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculatePlugInHybridEconomy } from './calculation';
import { KM_PER_MI, l100ToMpg, mpgToL100 } from './presets';
import { WORKED_EXAMPLE } from './worked-example';

describe('calculatePlugInHybridEconomy', () => {
  it('Prius-like: all short trips → full electric share', () => {
    // 20 short trips × 20 km; 0 long; range 40.2 km; 25 kWh/100mi; 4.4 L/100km
    const r = calculatePlugInHybridEconomy({
      rangeKm: 25 * KM_PER_MI,
      kwhPer100Mi: 25,
      l100GasOnly: mpgToL100(54),
      shortTripKm: 20,
      shortTripsPerMonth: 20,
      longTripKm: 0,
      longTripsPerMonth: 0,
      gasPricePkrPerL: 280,
      electricityPkrPerKwh: 40,
      regularL100: 8,
    });
    assert.equal(r.gasKmPerMonth, 0);
    assert.ok(r.batteryKmPerMonth > 399 && r.batteryKmPerMonth < 401);
    // Independent: 400 km ≈ 248.55 mi; kWh = 248.55*25/100 ≈ 62.14
    // cost = 62.14*40 ≈ 2485.5 PKR; regular uses gas only
    assert.ok(r.phevMonthlyCostPkr > 2400 && r.phevMonthlyCostPkr < 2600);
    assert.ok(r.monthlySavingsPkr > 0);
  });

  it('long trips consume range miles on battery then gas', () => {
    const r = calculatePlugInHybridEconomy({
      rangeKm: 25 * KM_PER_MI,
      kwhPer100Mi: 25,
      l100GasOnly: mpgToL100(54),
      shortTripKm: 0,
      shortTripsPerMonth: 0,
      longTripKm: 100,
      longTripsPerMonth: 4,
      gasPricePkrPerL: 280,
      electricityPkrPerKwh: 40,
      regularL100: 8,
    });
    // total 400 km; battery = 4 * 25 mi = 100 mi ≈ 160.9 km; gas ≈ 239.1 km
    assert.ok(r.batteryKmPerMonth > 160 && r.batteryKmPerMonth < 162);
    assert.ok(r.gasKmPerMonth > 238 && r.gasKmPerMonth < 240);
    assert.ok(r.yourL100 > 0);
    // Display L/100 km is rounded; round-trip to MPG stays within 0.2
    assert.ok(Math.abs(l100ToMpg(r.yourL100) - r.yourMpg) < 0.2);
  });
});

{
  const example = calculatePlugInHybridEconomy({ ...WORKED_EXAMPLE.inputs });
  assert.equal(example.batteryKmPerMonth, WORKED_EXAMPLE.outputs.batteryKmPerMonth);
  assert.equal(example.gasKmPerMonth, WORKED_EXAMPLE.outputs.gasKmPerMonth);
  assert.equal(example.yourL100, WORKED_EXAMPLE.outputs.yourL100);
  assert.equal(example.phevMonthlyCostPkr, WORKED_EXAMPLE.outputs.phevMonthlyCostPkr);
  assert.equal(example.monthlySavingsPkr, WORKED_EXAMPLE.outputs.monthlySavingsPkr);
}
