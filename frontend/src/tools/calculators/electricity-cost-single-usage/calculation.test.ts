/**
 * Electricity Cost – Single Usage — assert self-check.
 * Run: npx tsx src/tools/calculators/electricity-cost-single-usage/calculation.test.ts
 */

import {
  calculatePowerFromEnergy,
  calculateRateFromCost,
  calculateSingleUsage,
  calculateSingleUsageCost,
  calculateSingleUsageEnergy,
  calculateTimeFromEnergy,
  convertEnergyToKWh,
  convertPowerToWatts,
  convertTimeToHours,
} from './calculation';
import { createBlankInput, createEmptyInput } from './types';
import { evaluateSingleUsage, validateSingleUsageInputs } from './validation';
import { WORKED_EXAMPLE } from './worked-example';
import nodeAssert from 'node:assert/strict';

function assert(cond: boolean, msg: string): void {
  if (!cond) throw new Error(msg);
}

function approx(a: number, b: number, eps = 1e-9): boolean {
  return Math.abs(a - b) <= eps * Math.max(1, Math.abs(b));
}

// Test 5 — power conversion
assert(approx(convertPowerToWatts(2, 'kW'), 2000), '2 kW → 2000 W');

// Test 6 — energy conversion
assert(approx(convertEnergyToKWh(500, 'Wh'), 0.5), '500 Wh → 0.5 kWh');
assert(approx(convertEnergyToKWh(3_600_000, 'J'), 1), '3.6e6 J → 1 kWh');

// Time
assert(approx(convertTimeToHours(30, 'min'), 0.5), '30 min');
assert(approx(convertTimeToHours(90, 's'), 0.025), '90 s');

// Test 1
{
  assert(approx(calculateSingleUsageEnergy(100, 1), 0.1), 'T1 E');
  assert(approx(calculateSingleUsageCost(0.1, 50), 5), 'T1 C');
  const r = calculateSingleUsage({
    ...createEmptyInput(),
    power: '100',
    duration: '1',
    durationUnit: 'h',
    rate: '50',
  })!;
  assert(approx(r.energyKWh, 0.1), 'T1 result E');
  assert(approx(r.totalCost, 5), 'T1 result C');
}

// Test 2 — 1500 W × 30 min × 50
{
  const r = calculateSingleUsage({
    ...createEmptyInput(),
    power: '1500',
    duration: '30',
    durationUnit: 'min',
    rate: '50',
  })!;
  assert(approx(r.energyKWh, 0.75), 'T2 E');
  assert(approx(r.totalCost, 37.5), 'T2 C');
}

// Test 3 — kettle
{
  const r = calculateSingleUsage({
    ...createEmptyInput(),
    power: '2000',
    duration: '5',
    durationUnit: 'min',
    rate: '40',
  })!;
  assert(approx(r.energyKWh, 2000 * (5 / 60) / 1000), 'T3 E');
  assert(approx(r.totalCost, r.energyKWh * 40), 'T3 C');
  assert(approx(r.totalCost, 6.6666666667, 1e-6), 'T3 ≈6.67');
}

// Test 4 — compound 2h 30m
{
  const r = calculateSingleUsage({
    ...createEmptyInput(),
    power: '1000',
    timeEntry: 'compound',
    hoursPart: '2',
    minutesPart: '30',
    rate: '20',
  })!;
  assert(approx(r.durationHours, 2.5), 'T4 t');
  assert(approx(r.energyKWh, 2.5), 'T4 E');
  assert(approx(r.totalCost, 50), 'T4 C');
}

// Test 7 — reverse power
assert(approx(calculatePowerFromEnergy(2, 4), 500), 'T7');
{
  const r = calculateSingleUsage({
    ...createEmptyInput(),
    mode: 'power',
    energy: '2',
    energyUnit: 'kWh',
    duration: '4',
    durationUnit: 'h',
  })!;
  assert(approx(r.powerWatts, 500), 'T7 result');
}

// Test 8 — reverse time
assert(approx(calculateTimeFromEnergy(1, 200), 5), 'T8');
{
  const r = calculateSingleUsage({
    ...createEmptyInput(),
    mode: 'time',
    energy: '1',
    power: '200',
  })!;
  assert(approx(r.durationHours, 5), 'T8 result');
}

// Test 9 — reverse rate
assert(approx(calculateRateFromCost(100, 2), 50), 'T9');
{
  const r = calculateSingleUsage({
    ...createEmptyInput(),
    mode: 'rate',
    cost: '100',
    energy: '2',
  })!;
  assert(approx(r.ratePerKWh, 50), 'T9 result');
}

// Test 10 — zero usage
{
  const r = calculateSingleUsage({
    ...createEmptyInput(),
    power: '1000',
    duration: '0',
    rate: '50',
  })!;
  assert(approx(r.energyKWh, 0), 'T10 E');
  assert(approx(r.totalCost, 0), 'T10 C');
}

// Test 11 — reset defaults
{
  const d = createEmptyInput();
  assert(d.power === '1500' && d.duration === '30' && d.rate === '50', 'T11');
  assert(createBlankInput().power === '', 'T11 blank');
}

// Test 12 — invalid
{
  const errors = validateSingleUsageInputs({
    ...createEmptyInput(),
    duration: '-5',
  });
  assert(!!errors.duration, 'T12 neg');
  const { result } = evaluateSingleUsage({
    ...createEmptyInput(),
    power: 'abc',
  });
  assert(result === null, 'T12 no result');
  assert(Number.isNaN(calculatePowerFromEnergy(1, 0)), 'T12 div0');
}

{
  const r = calculateSingleUsage({
    ...createEmptyInput(),
    ...WORKED_EXAMPLE.inputs,
  })!;
  nodeAssert.equal(r.powerWatts, WORKED_EXAMPLE.outputs.powerWatts);
  nodeAssert.equal(r.durationHours, WORKED_EXAMPLE.outputs.durationHours);
  nodeAssert.ok(Math.abs(r.energyKWh - WORKED_EXAMPLE.outputs.energyKWh) < 1e-6);
  nodeAssert.equal(r.ratePerKWh, WORKED_EXAMPLE.outputs.ratePerKWh);
  nodeAssert.ok(Math.abs(r.totalCost - WORKED_EXAMPLE.outputs.totalCost) < 1e-6);
}

console.log('electricity-cost-single-usage calculation.test.ts: ok');
