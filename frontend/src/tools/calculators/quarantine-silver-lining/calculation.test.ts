import assert from 'node:assert/strict';
import {
  avoidedCommuteDays,
  calculateEcological,
  calculateFinancial,
  calculateQuarantineSilverLining,
  calculateTimeSavings,
  durationToDays,
  toKm,
  toLPer100Km,
  toMinutes,
} from './calculation';
import { DAYS_PER_YEAR, createEmptyInput, EXAMPLE_PATCH } from './types';
import { evaluateQuarantineSilverLining } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

console.log('quarantine-silver-lining calculation.test.ts: ok');

// Duration
assert.equal(durationToDays(1, 'days'), 1);
assert.equal(durationToDays(1, 'weeks'), 7);
assert.ok(Math.abs(durationToDays(1, 'months') - DAYS_PER_YEAR / 12) < 1e-9);
assert.equal(durationToDays(1, 'years'), DAYS_PER_YEAR);
assert.throws(() => durationToDays(0, 'days'));
assert.throws(() => durationToDays(-1, 'weeks'));

assert.equal(toMinutes(2, 'hours'), 120);
assert.ok(Math.abs(toKm(1, 'miles') - 1.609344) < 1e-9);
assert.ok(Math.abs(toLPer100Km(10, 'kmL') - 10) < 1e-9);

// Spec example: 8 weeks, 5 days/week
{
  const days = durationToDays(8, 'weeks');
  assert.equal(days, 56);
  const avoided = avoidedCommuteDays(days, 5);
  assert.equal(avoided, 40);
  const time = calculateTimeSavings(60, avoided);
  assert.equal(time.savedMinutes, 2400);
  assert.equal(time.savedHours, 40);
  const distance = 15 * 2 * avoided;
  assert.equal(distance, 1200);
  const eco = calculateEcological({
    method: 'car',
    avoidedDistanceKm: distance,
    engineType: 'petrol',
    congestion: 'moderate',
    fuelLPer100Km: null,
    emissionsGPerKm: 150,
    publicTransportType: 'bus',
  });
  assert.equal(eco.co2Kg, 180);
  const money = calculateFinancial({
    avoidedDays: avoided,
    durationDays: days,
    fuelLiters: null,
    fuelPricePerLiter: null,
    dailyParking: 5,
    dailyToll: 2,
    dailyTicket: 0,
    dailyOther: 0,
    dailyHomeExtra: 0,
  });
  assert.equal(money.parkingSaved, 200);
  assert.equal(money.tollSaved, 80);
  assert.equal(money.gross, 280);
  assert.equal(money.net, 280);
}

// Full calculator fixture
{
  const r = calculateQuarantineSilverLining({
    durationDays: 56,
    selectedBenefits: ['ecological', 'time', 'financial'],
    commuteMethod: 'car',
    commuteDaysPerWeek: 5,
    dailyRoundTripMinutes: 60,
    oneWayDistanceKm: 15,
    congestion: 'moderate',
    engineType: 'petrol',
    fuelLPer100Km: null,
    fuelPricePerLiter: null,
    emissionsGPerKm: 150,
    publicTransportType: 'bus',
    dailyParking: 5,
    dailyToll: 2,
    dailyTicket: 0,
    dailyOtherCommute: 0,
    dailyHomeExtra: 0,
    currency: 'USD',
  });
  assert.equal(r.avoidedCommuteDays, 40);
  assert.equal(r.savedHours, 40);
  assert.equal(r.avoidedDistanceKm, 1200);
  assert.equal(r.estimatedCO2AvoidedKg, 180);
  assert.equal(r.netFinancialSavings, 280);
}

// Walking zero emissions
{
  const eco = calculateEcological({
    method: 'walking',
    avoidedDistanceKm: 100,
    engineType: 'petrol',
    congestion: 'free',
    fuelLPer100Km: null,
    emissionsGPerKm: null,
    publicTransportType: 'bus',
  });
  assert.equal(eco.co2Kg, 0);
}

// Negative net savings
{
  const money = calculateFinancial({
    avoidedDays: 10,
    durationDays: 30,
    fuelLiters: null,
    fuelPricePerLiter: null,
    dailyParking: 1,
    dailyToll: 0,
    dailyTicket: 0,
    dailyOther: 0,
    dailyHomeExtra: 2,
  });
  assert.equal(money.gross, 10);
  assert.equal(money.homeExtraCost, 60);
  assert.equal(money.net, -50);
}

// Evaluate example patch
{
  const input = { ...createEmptyInput(), ...EXAMPLE_PATCH };
  const { result, errors } = evaluateQuarantineSilverLining(input);
  assert.equal(Object.keys(errors).length, 0);
  assert.equal(result?.avoidedCommuteDays, 40);
  assert.equal(result?.estimatedCO2AvoidedKg, 180);
  assert.equal(result?.netFinancialSavings, 280);
}

// Empty benefits
{
  const { result, errors } = evaluateQuarantineSilverLining({
    ...createEmptyInput(),
    benefits: [],
  });
  assert.ok(errors.benefits);
  assert.equal(result, null);
}

{
  const worked = calculateQuarantineSilverLining({
    ...WORKED_EXAMPLE.inputs,
    selectedBenefits: [...WORKED_EXAMPLE.inputs.selectedBenefits],
  });
  assert.equal(worked.avoidedCommuteDays, WORKED_EXAMPLE.outputs.avoidedCommuteDays);
  assert.equal(worked.savedHours, WORKED_EXAMPLE.outputs.savedHours);
  assert.equal(worked.avoidedDistanceKm, WORKED_EXAMPLE.outputs.avoidedDistanceKm);
  assert.equal(
    worked.estimatedCO2AvoidedKg,
    WORKED_EXAMPLE.outputs.estimatedCO2AvoidedKg,
  );
  assert.equal(
    worked.netFinancialSavings,
    WORKED_EXAMPLE.outputs.netFinancialSavings,
  );
}

console.log('quarantine-silver-lining tests passed');
