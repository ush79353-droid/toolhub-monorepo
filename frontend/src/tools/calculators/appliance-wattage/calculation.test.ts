/**
 * Appliance Wattage Calculator — assert-based self-check.
 * Run: npx tsx src/tools/calculators/appliance-wattage/calculation.test.ts
 */

import nodeAssert from 'node:assert/strict';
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
import { WORKED_EXAMPLE } from './worked-example';

function check(cond: boolean, msg: string): void {
  if (!cond) throw new Error(msg);
}

function approx(a: number, b: number, eps = 1e-9): boolean {
  return Math.abs(a - b) <= eps;
}

// W ↔ kW
{
  check(approx(convertWattsToKilowatts(500), 0.5), '500W');
  check(approx(convertKilowattsToWatts(0.5), 500), '0.5kW');
}

// Daily / monthly / annual
{
  check(approx(calculateDailyEnergy({ powerWatts: 1000, quantity: 1, hoursPerDay: 1, dutyCycleFraction: 1 }), 1), '1kWh');
  check(approx(calculateMonthlyEnergy(1, 30), 30), '30');
  check(approx(calculateAnnualEnergy(10), 120), '120');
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
  check(approx(fridge.monthlyKWh, 43.2), `fridge ${fridge.monthlyKWh}`);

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
  check(approx(tv.monthlyKWh, 15), 'tv');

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
  check(approx(fans.monthlyKWh, 36), 'fans');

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
  check(approx(house.monthlyKWh, 94.2), `total ${house.monthlyKWh}`);
  check(approx(house.monthlyEnergyCost, 11.304, 1e-9), `cost ${house.monthlyEnergyCost}`);
  check(house.highestConsumerName === 'Refrigerator', 'highest');
  check(approx(house.totalRunningWatts, 150 + 100 + 150), 'running');
}

// Minutes
{
  check(approx(normalizeHoursPerDay(1, 30), 1.5), '1.5h');
}

// Validation: negative power
{
  const input = createEmptyInput();
  input.appliances[0]!.power = '-10';
  const v = validateApplianceWattageInputs(input);
  check(v.result == null, 'neg');
}

// Validation: hours > 24
{
  const input = createEmptyInput();
  input.appliances[0]!.hoursPerDay = '25';
  input.appliances[0]!.dutyCyclePercent = '100';
  const v = validateApplianceWattageInputs(input);
  check(v.result == null, '24h');
}

// Max appliances constant
{
  check(MAX_APPLIANCES === 10, 'max10');
}

// Defaults validate
{
  const v = validateApplianceWattageInputs(createEmptyInput());
  check(v.result != null, 'defaults');
}

// Zero rate allowed → zero cost
{
  const v = validateApplianceWattageInputs({
    ...createEmptyInput(),
    pricePerKWh: '0',
  });
  check(v.result != null && approx(v.result.monthlyEnergyCost, 0), 'rate0');
}

// Fixed charges
{
  const v = validateApplianceWattageInputs({
    ...createEmptyInput(),
    fixedMonthlyCharges: '5',
    showAdvanced: true,
  });
  check(
    v.result != null &&
      approx(v.result.monthlyTotalCost, v.result.monthlyEnergyCost + 5),
    'fixed',
  );
}

// createApplianceRow unique ids
{
  const a = createApplianceRow();
  const b = createApplianceRow();
  check(a.id !== b.id, 'ids');
}

{
  const example = calculateApplianceWattage(WORKED_EXAMPLE.inputs);
  nodeAssert.ok(
    Math.abs(example.monthlyKWh - WORKED_EXAMPLE.outputs.monthlyKWh) < 1e-6,
  );
  nodeAssert.ok(
    Math.abs(
      example.monthlyEnergyCost - WORKED_EXAMPLE.outputs.monthlyEnergyCost,
    ) < 1e-6,
  );
  nodeAssert.equal(
    example.totalRunningWatts,
    WORKED_EXAMPLE.outputs.totalRunningWatts,
  );
  nodeAssert.equal(
    example.highestConsumerName,
    WORKED_EXAMPLE.outputs.highestConsumerName,
  );
}

console.log('appliance-wattage calculation.test.ts: ok');
