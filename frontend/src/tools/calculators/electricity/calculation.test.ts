import assert from 'node:assert/strict';
import {
  calculateElectricityCost,
  convertBtuToKwh,
  convertHorsepowerToWatts,
  convertKilowattsToWatts,
  convertPowerToWatts,
  convertTonsToWatts,
  convertUsageToDailyHours,
  convertWattsToKilowatts,
} from './calculation';
import { evaluateElectricity } from './validation';
import { createBlankInput, createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

function nearly(a: number, b: number, eps = 1e-9) {
  assert.ok(Math.abs(a - b) <= eps, `${a} ≈ ${b}`);
}

// TEST 1 — 1000 W · 100% · 24 h/day · 0.15
{
  const r = calculateElectricityCost({
    applianceLabel: 'Custom',
    power: 1000,
    powerUnit: 'W',
    usagePercent: 100,
    usageAmount: 24,
    usagePeriod: 'hours-per-day',
    pricePerKwh: 0.15,
    currency: 'USD',
  });
  nearly(r.dailyKwh, 24);
  nearly(r.weeklyKwh, 168);
  nearly(r.monthlyKwh, 720);
  nearly(r.annualKwh, 8760);
  nearly(r.dailyCost, 3.6);
  nearly(r.weeklyCost, 25.2);
  nearly(r.monthlyCost, 108);
  nearly(r.annualCost, 1314);
}

// TEST 2 — partial usage
{
  const r = calculateElectricityCost({
    applianceLabel: 'Custom',
    power: 1000,
    powerUnit: 'W',
    usagePercent: 50,
    usageAmount: 8,
    usagePeriod: 'hours-per-day',
    pricePerKwh: 0.2,
    currency: 'USD',
  });
  nearly(r.effectivePowerW, 500);
  nearly(r.dailyKwh, 4);
  nearly(r.dailyCost, 0.8);
  nearly(r.monthlyKwh, 120);
  nearly(r.monthlyCost, 24);
}

// TEST 3 — kW input
{
  const r = calculateElectricityCost({
    applianceLabel: 'Custom',
    power: 2,
    powerUnit: 'kW',
    usagePercent: 100,
    usageAmount: 5,
    usagePeriod: 'hours-per-day',
    pricePerKwh: 0.15,
    currency: 'USD',
  });
  nearly(r.effectivePowerW, 2000);
  nearly(r.dailyKwh, 10);
  nearly(r.dailyCost, 1.5);
  nearly(r.monthlyKwh, 300);
  nearly(r.monthlyCost, 45);
}

// TEST 4 — weekly usage → daily hours = 14/7 = 2
{
  const r = calculateElectricityCost({
    applianceLabel: 'Custom',
    power: 1000,
    powerUnit: 'W',
    usagePercent: 100,
    usageAmount: 14,
    usagePeriod: 'hours-per-week',
    pricePerKwh: 0.2,
    currency: 'USD',
  });
  nearly(r.hoursPerDay, 2);
  nearly(r.weeklyKwh, 14);
  nearly(r.weeklyCost, 2.8);
  nearly(r.monthlyKwh, 60);
  nearly(r.monthlyCost, 12);
}

// Time conversions
{
  nearly(convertUsageToDailyHours(60, 'minutes-per-day'), 1);
  nearly(convertUsageToDailyHours(14, 'hours-per-week'), 2);
  nearly(convertUsageToDailyHours(60, 'hours-per-month'), 2);
  nearly(convertUsageToDailyHours(365, 'hours-per-year'), 1);
}

// Unit helpers
{
  nearly(convertPowerToWatts(2, 'kW'), 2000);
  nearly(convertPowerToWatts(1000, 'mW'), 1);
  nearly(convertWattsToKilowatts(2000), 2);
  nearly(convertKilowattsToWatts(1.5), 1500);
  nearly(convertBtuToKwh(1), 0.000293071);
  nearly(convertHorsepowerToWatts(1, 'mechanical'), 745.7);
  nearly(convertHorsepowerToWatts(1, 'metric'), 735.5);
  nearly(convertTonsToWatts(1), 3517);
}

// Default input
{
  const e = evaluateElectricity(createDefaultInput());
  assert.ok(e.result);
  nearly(e.result!.totals.dailyKwh, 24);
  nearly(e.result!.totals.monthlyCost, 108);
}

// Validation
{
  const blank = evaluateElectricity(createBlankInput());
  assert.equal(blank.result, null);

  const bad = evaluateElectricity({
    ...createDefaultInput(),
    power: '-10',
  });
  assert.ok(bad.errors.power);
}

// Multi mode totals
{
  const base = createDefaultInput();
  const e = evaluateElectricity({
    ...base,
    mode: 'multi',
    rows: [
      {
        id: 'a',
        applianceId: 'custom',
        customName: 'A',
        power: '1000',
        powerUnit: 'W',
        usagePercent: '100',
        usageAmount: '24',
        usagePeriod: 'hours-per-day',
        pricePerKwh: '0.15',
      },
      {
        id: 'b',
        applianceId: 'led',
        customName: '',
        power: '10',
        powerUnit: 'W',
        usagePercent: '100',
        usageAmount: '5',
        usagePeriod: 'hours-per-day',
        pricePerKwh: '0.15',
      },
    ],
  });
  assert.ok(e.result);
  nearly(e.result!.totals.dailyKwh, 24.05);
  nearly(e.result!.items.length, 2);
}

{
  const r = calculateElectricityCost({ ...WORKED_EXAMPLE.inputs });
  assert.equal(r.ratedPowerW, WORKED_EXAMPLE.outputs.ratedPowerW);
  assert.equal(r.effectivePowerW, WORKED_EXAMPLE.outputs.effectivePowerW);
  assert.equal(r.hoursPerDay, WORKED_EXAMPLE.outputs.hoursPerDay);
  assert.equal(r.dailyKwh, WORKED_EXAMPLE.outputs.dailyKwh);
  assert.equal(r.weeklyKwh, WORKED_EXAMPLE.outputs.weeklyKwh);
  assert.equal(r.monthlyKwh, WORKED_EXAMPLE.outputs.monthlyKwh);
  assert.equal(r.annualKwh, WORKED_EXAMPLE.outputs.annualKwh);
  assert.ok(Math.abs(r.dailyCost - WORKED_EXAMPLE.outputs.dailyCost) < 1e-6);
  assert.ok(Math.abs(r.weeklyCost - WORKED_EXAMPLE.outputs.weeklyCost) < 1e-6);
  assert.equal(r.monthlyCost, WORKED_EXAMPLE.outputs.monthlyCost);
  assert.equal(r.annualCost, WORKED_EXAMPLE.outputs.annualCost);
}

console.log('electricity calculation.test.ts: ok');
