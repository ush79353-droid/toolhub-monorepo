import assert from 'node:assert/strict';
import { calculateCompoundGrowth } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

{
  // No contributions: 1000 at 8% monthly for 20y
  const res = calculateCompoundGrowth({
    initialDeposit: 1000,
    interestRatePercent: 8,
    termYears: 20,
    termMonths: 0,
    compoundFrequency: 'monthly',
    contributionFrequency: 'monthly',
    contributionAmount: 0,
    contributionTiming: 'beginning',
    annualContributionGrowthPercent: 0,
    periodicContributionGrowthPercent: 0,
    currency: 'PKR',
  });
  assert.ok(res);
  assert.equal(res.finalBalance, 4926.8);
  assert.equal(res.totalCompoundedGrowth, 3926.8);
}

{
  // With 50 monthly beginning — standard annuity-due + compound principal
  const res = calculateCompoundGrowth({
    initialDeposit: 1000,
    interestRatePercent: 8,
    termYears: 20,
    termMonths: 0,
    compoundFrequency: 'monthly',
    contributionFrequency: 'monthly',
    contributionAmount: 50,
    contributionTiming: 'beginning',
    annualContributionGrowthPercent: 0,
    periodicContributionGrowthPercent: 0,
    currency: 'PKR',
  });
  assert.ok(res);
  assert.equal(res.additionalPrincipal, 12000);
  assert.equal(res.finalBalance, 34574.16);
  assert.equal(res.totalCompoundedGrowth, 21574.16);
  assert.ok(res.years.length === 20);
}

{
  assert.equal(
    calculateCompoundGrowth({
      initialDeposit: -1,
      interestRatePercent: 8,
      termYears: 1,
      termMonths: 0,
      compoundFrequency: 'monthly',
      contributionFrequency: 'monthly',
      contributionAmount: 0,
      contributionTiming: 'end',
      annualContributionGrowthPercent: 0,
      periodicContributionGrowthPercent: 0,
      currency: 'PKR',
    }),
    null
  );
}

{
  const res = calculateCompoundGrowth({
    initialDeposit: WORKED_EXAMPLE.inputs.initialDeposit,
    interestRatePercent: WORKED_EXAMPLE.inputs.interestRatePercent,
    termYears: WORKED_EXAMPLE.inputs.termYears,
    termMonths: WORKED_EXAMPLE.inputs.termMonths,
    compoundFrequency: WORKED_EXAMPLE.inputs.compoundFrequency,
    contributionFrequency: WORKED_EXAMPLE.inputs.contributionFrequency,
    contributionAmount: WORKED_EXAMPLE.inputs.contributionAmount,
    contributionTiming: WORKED_EXAMPLE.inputs.contributionTiming,
    annualContributionGrowthPercent:
      WORKED_EXAMPLE.inputs.annualContributionGrowthPercent,
    periodicContributionGrowthPercent:
      WORKED_EXAMPLE.inputs.periodicContributionGrowthPercent,
    currency: WORKED_EXAMPLE.inputs.currency,
  });
  assert.ok(res);
  assert.ok(
    Math.abs(res.finalBalance - WORKED_EXAMPLE.outputs.finalBalance) < 1e-6,
  );
  assert.ok(
    Math.abs(
      res.totalCompoundedGrowth - WORKED_EXAMPLE.outputs.totalCompoundedGrowth,
    ) < 1e-6,
  );
  assert.equal(res.totalDeposits, WORKED_EXAMPLE.outputs.totalDeposits);
  assert.equal(
    res.additionalPrincipal,
    WORKED_EXAMPLE.outputs.additionalPrincipal,
  );
  assert.equal(
    res.formattedFinalBalance,
    WORKED_EXAMPLE.outputs.formattedFinalBalance,
  );
  assert.equal(
    res.formattedTotalCompoundedGrowth,
    WORKED_EXAMPLE.outputs.formattedTotalCompoundedGrowth,
  );
}

console.log('compound-growth calculation.test ok');
