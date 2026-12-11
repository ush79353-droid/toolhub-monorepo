/**
 * Electricity Cost Calculator — assert-based self-check.
 * Run: npx tsx src/tools/calculators/electricity-cost/calculation.test.ts
 */

import {
  calculateElectricity,
  calculateElectricityCost,
  calculateEnergyConsumption,
  calculateEnergyFromCost,
  calculatePowerFromCost,
  calculateTieredTariff,
  calculateTimeFromCost,
  convertEnergy,
  convertPower,
  convertTime,
} from './calculation';
import {
  createAppliance,
  createBlankInput,
  createEmptyInput,
  createTier,
} from './types';
import { evaluateElectricity, validateElectricityInputs } from './validation';
import { WORKED_EXAMPLE } from './worked-example';
import nodeAssert from 'node:assert/strict';

function assert(cond: boolean, msg: string): void {
  if (!cond) throw new Error(msg);
}

function approx(a: number, b: number, eps = 1e-9): boolean {
  return Math.abs(a - b) <= eps * Math.max(1, Math.abs(b));
}

// Test F — power conversion
assert(approx(convertPower(2.5, 'kW', 'W'), 2500), '2.5 kW → 2500 W');
assert(approx(convertPower(1, 'MW', 'kW'), 1000), '1 MW → 1000 kW');

// Test G — energy conversion
assert(approx(convertEnergy(1500, 'Wh', 'kWh'), 1.5), '1500 Wh → 1.5 kWh');
assert(approx(convertEnergy(2, 'MWh', 'kWh'), 2000), '2 MWh → 2000 kWh');

// Time conversion assumptions
assert(approx(convertTime(1, 'mo', 'h'), 720), '1 mo = 720 h');
assert(approx(convertTime(1, 'y', 'h'), 8760), '1 y = 8760 h');

// Test A — 100 W × 10 h × 50
{
  assert(approx(calculateEnergyConsumption(100, 10), 1), 'A energy');
  assert(approx(calculateElectricityCost(1, 50), 50), 'A cost');
  const r = calculateElectricity({
    ...createEmptyInput(),
    mode: 'cost',
    power: '100',
    powerUnit: 'W',
    usageTime: '10',
    timeUnit: 'h',
    rate: '50',
    currency: 'PKR',
    tariffType: 'flat',
    showTariffAdvanced: false,
    showCharges: false,
  })!;
  assert(approx(r.energyKWh, 1), 'A result E');
  assert(approx(r.energyCost, 50), 'A result C');
}

// Test B — heater 1500 W × 4 h × 40
{
  const r = calculateElectricity({
    ...createEmptyInput(),
    mode: 'cost',
    power: '1500',
    usageTime: '4',
    rate: '40',
    showCharges: false,
    showTariffAdvanced: false,
  })!;
  assert(approx(r.energyKWh, 6), 'B energy');
  assert(approx(r.energyCost, 240), 'B cost');
}

// Test C — monthly 1000 W × 5 h/day × 30 × 30 rate
{
  const r = calculateElectricity({
    ...createEmptyInput(),
    mode: 'cost',
    power: '1000',
    usageTime: '5',
    timeUnit: 'h',
    rate: '30',
    showSchedule: true,
    hoursPerDay: '5',
    daysPerWeek: '7',
    billingDays: '30',
    showCharges: false,
    showTariffAdvanced: false,
  })!;
  assert(approx(r.dailyCost, 150), `C daily ${r.dailyCost}`);
  // usage period energy for the entered 5 h block:
  assert(approx(r.energyKWh, 5), 'C block energy 5 kWh');
  assert(approx(r.monthlyCost, 4500), `C monthly ${r.monthlyCost}`);
}

// Test D — reverse power
assert(approx(calculatePowerFromCost(100, 5, 20), 1000), 'D power');
{
  const r = calculateElectricity({
    ...createEmptyInput(),
    mode: 'power',
    cost: '100',
    usageTime: '5',
    rate: '20',
    showCharges: false,
  })!;
  assert(approx(r.powerWatts, 1000), 'D result P');
}

// Test E — reverse time
assert(approx(calculateTimeFromCost(100, 1000, 20), 5), 'E time');
{
  const r = calculateElectricity({
    ...createEmptyInput(),
    mode: 'time',
    cost: '100',
    power: '1000',
    rate: '20',
    showCharges: false,
  })!;
  assert(approx(r.usageHours, 5), 'E result t');
}

assert(approx(calculateEnergyFromCost(100, 50), 2), 'energy from cost');
assert(approx(calculateEnergyFromCost(50, 0), NaN) || Number.isNaN(calculateEnergyFromCost(50, 0)), 'div0');

// Test H — multiple appliances
{
  const r = calculateElectricity({
    ...createEmptyInput(),
    mode: 'multi',
    rate: '50',
    billingDays: '1',
    hoursPerDay: '10',
    daysPerWeek: '7',
    showCharges: false,
    showTariffAdvanced: false,
    tariffType: 'flat',
    appliances: [
      createAppliance({
        name: 'A',
        power: '100',
        hoursPerDay: '10',
        daysPerWeek: '7',
        quantity: '1',
      }),
      createAppliance({
        name: 'B',
        power: '200',
        hoursPerDay: '5',
        daysPerWeek: '7',
        quantity: '1',
      }),
    ],
  })!;
  assert(approx(r.energyKWh, 2), `H energy ${r.energyKWh}`);
  assert(approx(r.energyCost, 100), `H cost ${r.energyCost}`);
}

// Test I — zero usage
{
  const r = calculateElectricity({
    ...createEmptyInput(),
    mode: 'cost',
    power: '100',
    usageTime: '0',
    rate: '50',
    showCharges: false,
    showTariffAdvanced: false,
  })!;
  assert(approx(r.energyKWh, 0), 'I energy 0');
  assert(approx(r.energyCost, 0), 'I cost 0');
}

// Test J — tiered tariff 250 kWh
{
  const t = calculateTieredTariff(250, [
    { upToKWh: 100, rate: 20 },
    { upToKWh: 200, rate: 30 },
    { upToKWh: null, rate: 40 },
  ]);
  assert(approx(t.energyCost, 7000), `J ${t.energyCost}`);
  assert(t.breakdown.length === 3, 'J bands');
}

// Test K — reset defaults
{
  const d = createEmptyInput();
  assert(d.mode === 'cost' && d.power === '100' && d.rate === '50', 'K defaults');
  const blank = createBlankInput();
  assert(blank.power === '' && blank.rate === '', 'K blank');
}

// Test L — invalid
{
  const errors = validateElectricityInputs({
    ...createEmptyInput(),
    power: '-10',
  });
  assert(!!errors.power, 'L negative power');
  const badTier = validateElectricityInputs({
    ...createEmptyInput(),
    showTariffAdvanced: true,
    tariffType: 'tiered',
    tiers: [
      createTier({ upToKWh: '200', rate: '20' }),
      createTier({ upToKWh: '100', rate: '30' }),
    ],
  });
  assert(!!badTier.tiers, 'L tier order');
  assert(Number.isNaN(calculatePowerFromCost(10, 0, 5)), 'L div0 time');
  const { result } = evaluateElectricity({
    ...createEmptyInput(),
    power: 'abc',
  });
  assert(result === null, 'L no result');
}

// Example C — LED
{
  const r = calculateElectricity({
    ...createEmptyInput(),
    power: '10',
    usageTime: '8',
    rate: '30',
    showSchedule: true,
    hoursPerDay: '8',
    daysPerWeek: '7',
    billingDays: '30',
    showCharges: false,
    showTariffAdvanced: false,
  })!;
  assert(approx(r.energyKWh, 0.08), 'LED E');
  assert(approx(r.dailyCost, 2.4), 'LED daily');
  assert(approx(r.monthlyCost, 72), 'LED monthly');
}

{
  const r = calculateElectricity({
    ...createEmptyInput(),
    ...WORKED_EXAMPLE.inputs,
  })!;
  nodeAssert.equal(r.powerWatts, WORKED_EXAMPLE.outputs.powerWatts);
  nodeAssert.equal(r.usageHours, WORKED_EXAMPLE.outputs.usageHours);
  nodeAssert.ok(Math.abs(r.energyKWh - WORKED_EXAMPLE.outputs.energyKWh) < 1e-6);
  nodeAssert.equal(r.ratePerKWh, WORKED_EXAMPLE.outputs.ratePerKWh);
  nodeAssert.ok(Math.abs(r.energyCost - WORKED_EXAMPLE.outputs.energyCost) < 1e-6);
  nodeAssert.ok(Math.abs(r.totalBill - WORKED_EXAMPLE.outputs.totalBill) < 1e-6);
}

console.log('electricity-cost calculation.test.ts: ok');
