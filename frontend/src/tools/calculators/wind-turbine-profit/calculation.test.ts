import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateWindTurbineProfit,
  dailyKwhFromWind,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('calculateWindTurbineProfit', () => {
  it('profit = kWh/day × tariff − cost', () => {
    const r = calculateWindTurbineProfit({
      generatedPowerKwhPerDay: 100,
      electricityPricePkrPerKwh: 20,
      turbineCostPkrPerDay: 500,
    });
    assert.equal(r.profitPkrPerDay, 1500);
  });

  it('physics daily kWh matches 24h × power', () => {
    const kwh = dailyKwhFromWind({
      airflowAreaM2: 38.5,
      airDensity: 1.225,
      windSpeedMs: 11,
      efficiencyPct: 30,
    });
    const powerW = 0.5 * 1.225 * 38.5 * 11 ** 3 * 0.3;
    assert.ok(Math.abs(kwh - (powerW * 24) / 1000) < 1e-6);
  });

  it('WORKED_EXAMPLE matches engine', () => {
    const worked = calculateWindTurbineProfit({ ...WORKED_EXAMPLE.inputs });
    assert.equal(worked.generatedPowerKwhPerDay, WORKED_EXAMPLE.outputs.generatedPowerKwhPerDay);
    assert.equal(worked.profitPkrPerDay, WORKED_EXAMPLE.outputs.profitPkrPerDay);
  });
});
