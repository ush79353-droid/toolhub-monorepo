/**
 * Data Usage Calculator — runnable self-check
 * npx tsx src/tools/calculators/data-usage/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  calculateDownloadUsage,
  calculateGamingUsage,
  calculateMonthlyCost,
  calculateMonthlyUsage,
  calculateMusicUsage,
  calculateOverage,
  calculatePlanUtilization,
  calculateRemainingData,
  calculateVideoUsage,
  convertDataUnits,
  calculateDataUsageResults,
} from './calculation';
import { validateDataUsageInputs } from './validation';
import { createBlankInput, createEmptyInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

function nearly(a: number, b: number, eps = 1e-9) {
  assert.ok(Math.abs(a - b) <= eps, `expected ${b}, got ${a}`);
}

// Test A — video
nearly(calculateVideoUsage(3, 2, 30), 180);

// Test B — music
nearly(calculateMusicUsage(0.07, 3, 30), 6.3);

// Test C — gaming
nearly(calculateGamingUsage(0.15, 4, 30), 18);

// Test D — download
nearly(calculateDownloadUsage(5, 4, 'GB'), 20);

// Test E — monthly total
nearly(calculateMonthlyUsage([180, 6.3, 18, 20]), 224.3);

// Test F — plan utilization
nearly(calculatePlanUtilization(200, 250), 80);
nearly(calculateRemainingData(250, 200), 50);
nearly(calculateOverage(200, 250), 0);

// Test G — overage bill
{
  const overage = calculateOverage(300, 250);
  nearly(overage, 50);
  const total = calculateMonthlyCost({
    pricingModel: 'fixed',
    unlimited: false,
    monthlyGb: 300,
    planAllowanceGb: 250,
    baseMonthlyCost: 50,
    overagePerGb: 2,
    paygPerGb: 0,
  });
  nearly(total, 150);
}

// Test H — pay-as-you-go
nearly(
  calculateMonthlyCost({
    pricingModel: 'pay-as-you-go',
    unlimited: false,
    monthlyGb: 120,
    planAllowanceGb: null,
    baseMonthlyCost: 0,
    overagePerGb: 0,
    paygPerGb: 0.5,
  }),
  60,
);

// Test I — unit conversion
nearly(convertDataUnits(1, 'GB', 'MB'), 1000);
nearly(convertDataUnits(1, 'GB', 'B'), 1_000_000_000);
nearly(convertDataUnits(1, 'GiB', 'MiB'), 1024);

// Test J — multiple devices via extras
{
  const r = calculateDataUsageResults({
    daysInMonth: 30,
    videoGB: 0,
    musicGB: 0,
    gamingGB: 0,
    socialGB: 0,
    callsGB: 0,
    emailGB: 0,
    smartGB: 0,
    browseGB: 0,
    downloadGB: 0,
    cloudGB: 0,
    devicesGB: 50 + 80 + 20,
    plan: null,
  });
  assert.ok(r);
  nearly(r!.monthlyGB, 150);
}

// Test K — unlimited no division by zero
{
  const cost = calculateMonthlyCost({
    pricingModel: 'fixed',
    unlimited: true,
    monthlyGb: 5000,
    planAllowanceGb: null,
    baseMonthlyCost: 70,
    overagePerGb: 2,
    paygPerGb: 0,
  });
  nearly(cost, 70);
  const r = calculateDataUsageResults({
    daysInMonth: 30,
    videoGB: 100,
    musicGB: 0,
    gamingGB: 0,
    socialGB: 0,
    callsGB: 0,
    emailGB: 0,
    smartGB: 0,
    browseGB: 0,
    downloadGB: 0,
    cloudGB: 0,
    devicesGB: 0,
    plan: {
      pricingModel: 'fixed',
      unlimited: true,
      planAllowanceGb: null,
      baseMonthlyCost: 70,
      overagePerGb: 2,
      paygPerGb: 0,
      currency: 'USD',
    },
  });
  assert.ok(r);
  assert.equal(r!.planUtilizationPercentage, null);
  nearly(r!.overageGB, 0);
  nearly(r!.estimatedMonthlyCost!, 70);
}

// Test L — defaults + blank reset
{
  const ok = validateDataUsageInputs(createEmptyInput());
  assert.equal(ok.isValid, true);
  assert.ok(ok.result);
  nearly(ok.result!.videoGB, 180);
  nearly(ok.result!.musicGB, 6.3);
  nearly(ok.result!.gamingGB, 18);
  nearly(ok.result!.downloadGB, 20);
  nearly(ok.result!.monthlyGB, 224.3);
  assert.equal(validateDataUsageInputs(createBlankInput()).isValid, false);
}

{
  const worked = calculateVideoUsage(
    WORKED_EXAMPLE.inputs.rateGbH,
    WORKED_EXAMPLE.inputs.hoursPerDay,
    WORKED_EXAMPLE.inputs.daysPerMonth,
  );
  assert.ok(Math.abs(worked - WORKED_EXAMPLE.outputs.monthlyGb) < 1e-6);
}

console.log('data-usage calculation.test.ts: ok');
