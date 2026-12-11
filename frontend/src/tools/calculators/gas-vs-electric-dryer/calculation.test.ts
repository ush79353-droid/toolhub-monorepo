/**
 * Gas vs Electric Dryer — assert self-check.
 * Run: npx tsx src/tools/calculators/gas-vs-electric-dryer/calculation.test.ts
 */

import assertEqual from 'node:assert/strict';
import {
  calculateAnnualLoads,
  calculateDryerComparison,
  calculateDryerPaybackPeriod,
  calculateElectricDryerConsumption,
  calculateElectricDryerCost,
  calculateGasDryerCost,
  calculateGasDryerElectricity,
  calculateGasDryerGasConsumption,
  convertGasEnergyToKWh,
  convertPowerToKW,
  convertTimeToHours,
} from './calculation';
import { createBlankInput, createEmptyInput, DAYS_PER_YEAR } from './types';
import { evaluateDryer, validateDryerInputs } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function assert(cond: boolean, msg: string): void {
  if (!cond) throw new Error(msg);
}

function approx(a: number, b: number, eps = 1e-9): boolean {
  return Math.abs(a - b) <= eps * Math.max(1, Math.abs(b));
}

// Test 1
assert(approx(calculateElectricDryerConsumption(3, 1), 3), 'T1');

// Test 2
assert(approx(calculateElectricDryerCost(3, 0.12), 0.36), 'T2');

// Test 3
assert(approx(calculateGasDryerElectricity(0.3, 1), 0.3), 'T3');

// Test 4
assert(approx(calculateGasDryerGasConsumption(6.448, 1), 6.448), 'T4');

// Test 5
{
  const c = calculateGasDryerCost({
    elecKWh: 0.3,
    gasKWh: 6.448,
    elecPrice: 0.12,
    gasPricePerKWh: 0.03,
  });
  assert(approx(c.total, 0.22944), `T5 ${c.total}`);
}

// Test 6
assert(approx(calculateAnnualLoads(5), 5 * (DAYS_PER_YEAR / 7), 1e-9), 'T6');
assert(approx(calculateAnnualLoads(5), 260.8875, 1e-4), 'T6 ~260.89');

// Test 7 — full example
{
  const r = calculateDryerComparison(createEmptyInput())!;
  assert(approx(r.electric.totalCostPerLoad, 0.36), 'T7 elec/load');
  assert(approx(r.gas.totalCostPerLoad, 0.22944), 'T7 gas/load');
  assert(approx(r.electric.annualCost, 0.36 * r.cyclesPerYear, 1e-9), 'T7 ea');
  assert(approx(r.gas.annualCost, 0.22944 * r.cyclesPerYear, 1e-9), 'T7 ga');
  assert(approx(r.annualCostDifference, r.electric.annualCost - r.gas.annualCost), 'T7 diff');
  assert(approx(r.annualCostDifference, 34.06, 1e-2), `T7 ~34.06 got ${r.annualCostDifference}`);
  assert(r.cheaperDryer === 'gas', 'T7 cheaper gas');
}

// Test 8 — zero loads
{
  const r = calculateDryerComparison({
    ...createEmptyInput(),
    loadsPerWeek: '0',
  })!;
  assert(approx(r.electric.annualCost, 0), 'T8 e');
  assert(approx(r.gas.annualCost, 0), 'T8 g');
}

// Test 9 — zero electricity price
{
  const r = calculateDryerComparison({
    ...createEmptyInput(),
    electricityPrice: '0',
  })!;
  assert(approx(r.electric.totalCostPerLoad, 0), 'T9 e');
  assert(approx(r.gas.electricityCostPerLoad, 0), 'T9 ge');
}

// Test 10 — W vs kW
assert(approx(convertPowerToKW(3000, 'W'), 3), 'T10');

// Test 11 — time
assert(approx(convertTimeToHours(60, 'min'), 1), 'T11');

// Test 12 — therm
assert(approx(convertGasEnergyToKWh(1, 'therm'), 100000 / 3412.141633, 1e-9), 'T12');

// Test 13 — manual override
{
  const r = calculateDryerComparison({
    ...createEmptyInput(),
    electricMode: 'manual',
    electricKWhPerLoad: '2',
    electricPower: '99',
  })!;
  assert(approx(r.electric.electricityPerLoadKWh, 2), 'T13');
}

// Test 14 — payback
{
  const p = calculateDryerPaybackPeriod({
    electricPurchase: 0,
    gasPurchase: 100,
    gasInstallExtra: 0,
    annualSavingsElectricMinusGas: 25,
  });
  assert(approx(p.paybackYears!, 4), 'T14');
}

// Test 15 — no payback
{
  const p = calculateDryerPaybackPeriod({
    electricPurchase: 0,
    gasPurchase: 100,
    gasInstallExtra: 0,
    annualSavingsElectricMinusGas: 0,
  });
  assert(p.paybackYears === null, 'T15');
}

// Test 16 — invalid
{
  const e = validateDryerInputs({ ...createEmptyInput(), electricPower: '-1' });
  assert(!!e.electricPower, 'T16');
  const { result } = evaluateDryer({ ...createEmptyInput(), cycleDuration: '-5' });
  assert(result === null, 'T16 null');
}

// Test 17 — reset defaults
{
  const d = createEmptyInput();
  assert(d.electricPower === '3' && d.loadsPerWeek === '5', 'T17');
  assert(createBlankInput().electricPower === '', 'T17 blank');
}

// Test 18 — unit switch preserve via convert
assert(approx(convertPowerToKW(convertPowerToKW(3, 'kW') * 1000, 'W'), 3), 'T18');

{
  const example = calculateDryerComparison({
    ...createEmptyInput(),
    cycleDuration: WORKED_EXAMPLE.inputs.cycleDuration,
    cycleUnit: WORKED_EXAMPLE.inputs.cycleUnit,
    loadsPerWeek: WORKED_EXAMPLE.inputs.loadsPerWeek,
    electricPower: WORKED_EXAMPLE.inputs.electricPower,
    electricPowerUnit: WORKED_EXAMPLE.inputs.electricPowerUnit,
    electricityPrice: WORKED_EXAMPLE.inputs.electricityPrice,
    gasElectricalPower: WORKED_EXAMPLE.inputs.gasElectricalPower,
    gasThermalPower: WORKED_EXAMPLE.inputs.gasThermalPower,
    gasPrice: WORKED_EXAMPLE.inputs.gasPrice,
    gasPriceUnit: WORKED_EXAMPLE.inputs.gasPriceUnit,
  })!;
  assertEqual.ok(
    Math.abs(example.cyclesPerYear - WORKED_EXAMPLE.outputs.cyclesPerYear) <
      1e-6,
  );
  assertEqual.ok(
    Math.abs(
      example.electric.totalCostPerLoad -
        WORKED_EXAMPLE.outputs.electricTotalCostPerLoad,
    ) < 1e-6,
  );
  assertEqual.ok(
    Math.abs(
      example.gas.totalCostPerLoad - WORKED_EXAMPLE.outputs.gasTotalCostPerLoad,
    ) < 1e-6,
  );
  assertEqual.ok(
    Math.abs(
      example.electric.annualCost - WORKED_EXAMPLE.outputs.electricAnnualCost,
    ) < 1e-6,
  );
  assertEqual.ok(
    Math.abs(example.gas.annualCost - WORKED_EXAMPLE.outputs.gasAnnualCost) <
      1e-6,
  );
  assertEqual.ok(
    Math.abs(
      example.annualCostDifference -
        WORKED_EXAMPLE.outputs.annualCostDifference,
    ) < 1e-6,
  );
  assertEqual.equal(
    example.cheaperDryer,
    WORKED_EXAMPLE.outputs.cheaperDryer,
  );
}

console.log('gas-vs-electric-dryer calculation.test.ts: ok');
