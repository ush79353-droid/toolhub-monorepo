import assert from 'node:assert/strict';
import {
  apyToNominal,
  calculateSavings,
  nominalToApy,
  simulateSavings,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

// APY ↔ nominal
{
  const apy = nominalToApy(0.013, 12);
  assert.ok(Math.abs(apy - 0.013077) < 1e-5);
  const back = apyToNominal(apy, 12);
  assert.ok(Math.abs(back - 0.013) < 1e-10);
}

// Zero interest, end deposits: final = principal + deposits
{
  const years = 1;
  const sim = simulateSavings({
    principal: 1000,
    nominalRateDecimal: 0,
    years,
    compoundN: 12,
    depositAmount: 100,
    depositN: 12,
    timing: 'end',
    depositGrowthDecimal: 0,
  });
  assert.ok(sim);
  assert.equal(sim!.finalBalance, 2200);
  assert.equal(sim!.totalAdditionalDeposits, 1200);
}

// Beginning deposits earn one extra period of interest vs end (positive rate)
{
  const shared = {
    principal: 0,
    nominalRateDecimal: 0.12,
    years: 1,
    compoundN: 12,
    depositAmount: 100,
    depositN: 12,
    depositGrowthDecimal: 0,
  };
  const begin = simulateSavings({ ...shared, timing: 'beginning' as const });
  const end = simulateSavings({ ...shared, timing: 'end' as const });
  assert.ok(begin && end);
  assert.ok(begin!.finalBalance > end!.finalBalance);
}

// Identity: final = initial + deposits + interest
{
  const result = calculateSavings({
    knownRate: 'interest-rate',
    ratePercent: 1.3,
    initialSavings: 1000,
    termYears: 6,
    termMonths: 0,
    compounding: 'monthly',
    depositAmount: 100,
    depositFrequency: 'monthly',
    depositTiming: 'beginning',
    adjustInflation: false,
    inflationPercent: 0,
    depositGrowthPercent: 0,
    resultCurrency: 'PKR',
  });
  assert.ok(result);
  assert.ok(Math.abs(result!.apyPercent - 1.3077) < 1e-3);
  const sum =
    result!.totalPrincipal - result!.totalAdditionalDeposits + // initial
    result!.totalAdditionalDeposits +
    result!.totalInterest;
  assert.ok(Math.abs(sum - result!.finalBalance) < 1e-6);
  assert.ok(
    Math.abs(
      result!.finalBalance -
        (1000 + result!.totalAdditionalDeposits + result!.totalInterest)
    ) < 1e-6
  );
}

// APY input derives matching nominal for compounding
{
  const fromApy = calculateSavings({
    knownRate: 'apy',
    ratePercent: 1.3077,
    initialSavings: 1000,
    termYears: 1,
    termMonths: 0,
    compounding: 'monthly',
    depositAmount: 0,
    depositFrequency: 'monthly',
    depositTiming: 'end',
    adjustInflation: false,
    inflationPercent: 0,
    depositGrowthPercent: 0,
    resultCurrency: 'PKR',
  });
  assert.ok(fromApy);
  assert.ok(Math.abs(fromApy!.nominalRatePercent - 1.3) < 1e-2);
}

// Inflation purchasing power
{
  const result = calculateSavings({
    knownRate: 'interest-rate',
    ratePercent: 0,
    initialSavings: 1000,
    termYears: 2,
    termMonths: 0,
    compounding: 'annually',
    depositAmount: 0,
    depositFrequency: 'annually',
    depositTiming: 'end',
    adjustInflation: true,
    inflationPercent: 10,
    depositGrowthPercent: 0,
    resultCurrency: 'PKR',
  });
  assert.ok(result && result.realFinalBalance != null);
  assert.ok(Math.abs(result!.realFinalBalance! - 1000 / 1.1 ** 2) < 1e-9);
}

// Reject invalid
{
  assert.equal(
    calculateSavings({
      knownRate: 'interest-rate',
      ratePercent: 5,
      initialSavings: -1,
      termYears: 1,
      termMonths: 0,
      compounding: 'monthly',
      depositAmount: 0,
      depositFrequency: 'monthly',
      depositTiming: 'end',
      adjustInflation: false,
      inflationPercent: 0,
      depositGrowthPercent: 0,
      resultCurrency: 'PKR',
    }),
    null
  );
}

{
  const example = calculateSavings({
    knownRate: WORKED_EXAMPLE.inputs.knownRate,
    ratePercent: WORKED_EXAMPLE.inputs.ratePercent,
    initialSavings: WORKED_EXAMPLE.inputs.initialSavings,
    termYears: WORKED_EXAMPLE.inputs.termYears,
    termMonths: WORKED_EXAMPLE.inputs.termMonths,
    compounding: WORKED_EXAMPLE.inputs.compounding,
    depositAmount: WORKED_EXAMPLE.inputs.depositAmount,
    depositFrequency: WORKED_EXAMPLE.inputs.depositFrequency,
    depositTiming: WORKED_EXAMPLE.inputs.depositTiming,
    adjustInflation: WORKED_EXAMPLE.inputs.adjustInflation,
    inflationPercent: WORKED_EXAMPLE.inputs.inflationPercent,
    depositGrowthPercent: WORKED_EXAMPLE.inputs.depositGrowthPercent,
    resultCurrency: WORKED_EXAMPLE.inputs.resultCurrency,
  });
  assert.ok(example);
  assert.ok(
    Math.abs(example.apyPercent - WORKED_EXAMPLE.outputs.apyPercent) < 1e-6,
  );
  assert.ok(
    Math.abs(
      example.nominalRatePercent - WORKED_EXAMPLE.outputs.nominalRatePercent,
    ) < 1e-6,
  );
  assert.ok(
    Math.abs(example.finalBalance - WORKED_EXAMPLE.outputs.finalBalance) < 1e-6,
  );
  assert.ok(
    Math.abs(
      example.totalAdditionalDeposits -
        WORKED_EXAMPLE.outputs.totalAdditionalDeposits,
    ) < 1e-6,
  );
  assert.ok(
    Math.abs(example.totalPrincipal - WORKED_EXAMPLE.outputs.totalPrincipal) <
      1e-6,
  );
  assert.ok(
    Math.abs(example.totalInterest - WORKED_EXAMPLE.outputs.totalInterest) <
      1e-6,
  );
  assert.equal(example.realFinalBalance, WORKED_EXAMPLE.outputs.realFinalBalance);
  assert.equal(example.inflationPercent, WORKED_EXAMPLE.outputs.inflationPercent);
  assert.equal(example.years, WORKED_EXAMPLE.outputs.years);
}

console.log('savings calculation.test.ts: all assertions passed');
