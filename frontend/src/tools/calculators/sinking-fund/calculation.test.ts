import assert from 'node:assert/strict';
import {
  buildSinkingFundResult,
  calculateRequiredContribution,
  calculateUssfFactor,
  durationYears,
} from './calculation';
import { createDefaultInput } from './types';
import { validateSinkingFund } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

{
  const ussf = calculateUssfFactor(0.05, 5);
  assert.ok(ussf !== null);
  assert.ok(Math.abs(ussf - 0.18097479812826792) < 1e-6);
  const pay = calculateRequiredContribution(100_000, ussf);
  assert.ok(pay !== null);
  assert.ok(Math.abs(pay - 18_097.47981282679) < 1e-6);
}

{
  assert.equal(calculateUssfFactor(0, 5), 0.2);
  assert.equal(calculateRequiredContribution(100_000, 0.2), 20_000);
  assert.equal(calculateUssfFactor(-1, 5), null);
  assert.equal(calculateUssfFactor(0.05, 0), null);
}

{
  assert.equal(durationYears(5, 0), 5);
  assert.equal(durationYears(1, 6), 1.5);
  assert.equal(durationYears(0, 0), null);
  assert.equal(durationYears(1, 12), null);
}

{
  const res = buildSinkingFundResult(100_000, 5, 'annually', 5, 0, 'PKR');
  assert.ok(res);
  assert.ok(Math.abs(res.ussfFactor - 0.18097479812826792) < 1e-6);
  assert.ok(Math.abs(res.requiredContribution - 18_097.47981282679) < 1e-6);
}

{
  const monthly = buildSinkingFundResult(100_000, 5, 'monthly', 5, 0, 'PKR');
  assert.ok(monthly);
  assert.equal(monthly.periodsPerYear, 12);
  assert.equal(monthly.totalPeriods, 60);
}

{
  const v = validateSinkingFund({
    ...createDefaultInput(),
    moneyToAccumulate: '100000',
    annualInterestRatePercent: '5',
    periodYears: '5',
    periodMonths: '0',
  });
  assert.equal(v.isValid, true);
  assert.ok(v.result);
  assert.ok(Math.abs(v.result.ussfFactor - 0.18097479812826792) < 1e-6);
}

{
  const zeroRate = validateSinkingFund({
    ...createDefaultInput(),
    moneyToAccumulate: '100000',
    annualInterestRatePercent: '0',
    periodYears: '5',
    periodMonths: '0',
  });
  assert.equal(zeroRate.isValid, true);
  assert.equal(zeroRate.result?.ussfFactor, 0.2);
  assert.equal(zeroRate.result?.requiredContribution, 20_000);
}

{
  const example = buildSinkingFundResult(
    WORKED_EXAMPLE.inputs.futureValue,
    WORKED_EXAMPLE.inputs.annualRatePercent,
    WORKED_EXAMPLE.inputs.compounding,
    WORKED_EXAMPLE.inputs.years,
    WORKED_EXAMPLE.inputs.months,
    WORKED_EXAMPLE.inputs.currency,
  );
  assert.ok(example);
  assert.ok(Math.abs(example.ussfFactor - WORKED_EXAMPLE.outputs.ussfFactor) < 1e-6);
  assert.ok(
    Math.abs(example.requiredContribution - WORKED_EXAMPLE.outputs.requiredContribution) < 1e-6,
  );
  assert.equal(example.periodsPerYear, WORKED_EXAMPLE.outputs.periodsPerYear);
  assert.equal(example.totalPeriods, WORKED_EXAMPLE.outputs.totalPeriods);
  assert.equal(example.durationYears, WORKED_EXAMPLE.outputs.durationYears);
  assert.equal(example.ussfDisplay, WORKED_EXAMPLE.outputs.ussfDisplay);
  assert.equal(example.contributionDisplay, WORKED_EXAMPLE.outputs.contributionDisplay);
  assert.equal(example.currency, WORKED_EXAMPLE.outputs.currency);
}

console.log('sinking-fund calculation.test ok');
