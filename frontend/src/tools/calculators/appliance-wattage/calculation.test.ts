/**
 * Appliance Wattage Calculator — assert-based self-check.
 * Run: npx tsx src/tools/calculators/appliance-wattage/calculation.test.ts
 */

import {
  calculateAnnualEnergy,
  calculateApplianceLine,
  calculateApplianceWattage,
  calculateDailyEnergy,
  calculateMonthlyEnergy,
  convertKilowattsToWatts,
  convertWattsToKilowatts,
  normalizeHoursPerDay,
} from './calculation';
import {
  createApplianceRow,
  createEmptyInput,
  MAX_APPLIANCES,
} from './types';
import { validateApplianceWattageInputs } from './validation';

function assert(cond: boolean, msg: string): void {
  if (!cond) throw new Error(msg);
}

function approx(a: number, b: number, eps = 1e-9): boolean {
  return Math.abs(a - b) <= eps;
}

// W ↔ kW
{
  assert(approx(convertWattsToKilowatts(500), 0.5), '500W');
  assert(approx(convertKilowattsToWatts(0.5), 500), '0.5kW');
}

// Daily / monthly / annual
{
  assert(approx(calculateDailyEnergy({ powerWatts: 1000, quantity: 1, hoursPerDay: 1, dutyCycleFraction: 1 }), 1), '1kWh');
  assert(approx(calculateMonthlyEnergy(1, 30), 30), '30');
  assert(approx(calculateAnnualEnergy(10), 120), '120');
}

// Example household
{
  const fridge = calculateApplianceLine({
    id: '1',
    name: 'Refrigerator',
    powerWatts: 150,
    quantity: 1,
    hoursPerDay: 24,
    daysPerMonth: 30,
    dutyCyclePercent: 40,
    standbyWatts: 0,
    useStandby: false,
    pricePerKWh: 0.12,
  });
  assert(approx(fridge.monthlyKWh, 43.2), `fridge ${fridge.monthlyKWh}`);

  const tv = calculateApplianceLine({
    id: '2',
    name: 'Television',
    powerWatts: 100,
    quantity: 1,
    hoursPerDay: 5,
    daysPerMonth: 30,
    dutyCyclePercent: 100,
    standbyWatts: 0,
    useStandby: false,
    pricePerKWh: 0.12,
  });
  assert(approx(tv.monthlyKWh, 15), 'tv');

  const fans = calculateApplianceLine({
    id: '3',
    name: 'Fans',
    powerWatts: 75,
    quantity: 2,
    hoursPerDay: 8,
    daysPerMonth: 30,
    dutyCyclePercent: 100,
    standbyWatts: 0,
    useStandby: false,
    pricePerKWh: 0.12,
  });
  assert(approx(fans.monthlyKWh, 36), 'fans');

  const house = calculateApplianceWattage({
    lines: [
      {
        id: '1',
        name: 'Refrigerator',
        powerWatts: 150,
        quantity: 1,
        hoursPerDay: 24,
        daysPerMonth: 30,
        dutyCyclePercent: 40,
        standbyWatts: 0,
        useStandby: false,
      },
      {
        id: '2',
        name: 'Television',
        powerWatts: 100,
        quantity: 1,
        hoursPerDay: 5,
        daysPerMonth: 30,
        dutyCyclePercent: 100,
        standbyWatts: 0,
        useStandby: false,
      },
      {
        id: '3',
        name: 'Fans',
        powerWatts: 75,
        quantity: 2,
        hoursPerDay: 8,
        daysPerMonth: 30,
        dutyCyclePercent: 100,
        standbyWatts: 0,
        useStandby: false,
      },
    ],
    pricePerKWh: 0.12,
    billingDays: 30,
    fixedMonthlyCharges: 0,
    currency: 'USD',
  });
  assert(approx(house.monthlyKWh, 94.2), `total ${house.monthlyKWh}`);
  assert(approx(house.monthlyEnergyCost, 11.304, 1e-9), `cost ${house.monthlyEnergyCost}`);
  assert(house.highestConsumerName === 'Refrigerator', 'highest');
  assert(approx(house.totalRunningWatts, 150 + 100 + 150), 'running');
}

// Minutes
{
  assert(approx(normalizeHoursPerDay(1, 30), 1.5), '1.5h');
}

// Validation: negative power
{
  const input = createEmptyInput();
  input.appliances[0]!.power = '-10';
  const v = validateApplianceWattageInputs(input);
  assert(v.result == null, 'neg');
}

// Validation: hours > 24
{
  const input = createEmptyInput();
  input.appliances[0]!.hoursPerDay = '25';
  input.appliances[0]!.dutyCyclePercent = '100';
  const v = validateApplianceWattageInputs(input);
  assert(v.result == null, '24h');
}

// Max appliances constant
{
  assert(MAX_APPLIANCES === 10, 'max10');
}

// Defaults validate
{
  const v = validateApplianceWattageInputs(createEmptyInput());
  assert(v.result != null, 'defaults');
}

// Zero rate allowed → zero cost
{
  const v = validateApplianceWattageInputs({
    ...createEmptyInput(),
    pricePerKWh: '0',
  });
  assert(v.result != null && approx(v.result.monthlyEnergyCost, 0), 'rate0');
}

// Fixed charges
{
  const v = validateApplianceWattageInputs({
    ...createEmptyInput(),
    fixedMonthlyCharges: '5',
    showAdvanced: true,
  });
  assert(
    v.result != null &&
      approx(v.result.monthlyTotalCost, v.result.monthlyEnergyCost + 5),
    'fixed',
  );
}

// createApplianceRow unique ids
{
  const a = createApplianceRow();
  const b = createApplianceRow();
  assert(a.id !== b.id, 'ids');
}

console.log('appliance-wattage calculation.test.ts: ok');
