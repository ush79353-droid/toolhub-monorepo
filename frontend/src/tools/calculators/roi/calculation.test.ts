import assert from 'node:assert/strict';
import {
  calculateRoi,
  futureValueWithContributions,
  yearsBetweenDates,
} from './calculation';
import { createDefaultInput } from './types';
import { validateRoiInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

{
  const years = yearsBetweenDates('2026-11-15', '2031-11-15');
  assert.ok(years !== null);
  assert.ok(Math.abs(years! - 5) < 0.01);
}

{
  const res = calculateRoi({
    periodValue: 5,
    periodUnit: 'years',
    initialInvestment: 10_000,
    contributionFrequency: 'none',
    contributionAmount: 0,
    rateOfReturnPercent: null,
    returnedAmount: 15_000,
    sourceField: 'returned',
    startDate: '2026-11-15',
    endDate: '2031-11-15',
    currency: 'PKR',
  });
  assert.ok(res);
  assert.equal(res.totalGainLoss, 5_000);
  assert.equal(res.roiPercent, 50);
  assert.ok(res.annualizedRoiPercent !== null);
  assert.ok(Math.abs(res.annualizedRoiPercent! - 8.448381) < 0.001);
}

{
  const fromRate = calculateRoi({
    periodValue: 5,
    periodUnit: 'years',
    initialInvestment: 10_000,
    contributionFrequency: 'none',
    contributionAmount: 0,
    rateOfReturnPercent: 8.447177,
    returnedAmount: null,
    sourceField: 'rate',
    startDate: '2026-11-15',
    endDate: '2031-11-15',
    currency: 'PKR',
  });
  assert.ok(fromRate);
  assert.ok(Math.abs(fromRate.returnedAmount - 15_000) < 1);
}

{
  const fv = futureValueWithContributions(10_000, 0.06, 1, 1_000, 12);
  assert.ok(fv !== null);
  assert.ok(Math.abs(fv! - 22_952.34) < 0.05);
}

{
  const loss = calculateRoi({
    periodValue: 1,
    periodUnit: 'years',
    initialInvestment: 10_000,
    contributionFrequency: 'none',
    contributionAmount: 0,
    rateOfReturnPercent: null,
    returnedAmount: 8_000,
    sourceField: 'returned',
    startDate: '2026-01-01',
    endDate: '2027-01-01',
    currency: 'PKR',
  });
  assert.ok(loss);
  assert.equal(loss.totalGainLoss, -2_000);
  assert.equal(loss.roiPercent, -20);
}

{
  const v = validateRoiInput(createDefaultInput());
  assert.equal(v.isValid, true);
  assert.equal(v.result?.roiPercent, 50);
}

{
  const bad = validateRoiInput({
    ...createDefaultInput(),
    initialInvestment: '0',
  });
  assert.equal(bad.isValid, false);
}

{
  const r = calculateRoi(WORKED_EXAMPLE.inputs);
  assert.ok(r);
  assert.equal(r.totalInvestment, WORKED_EXAMPLE.outputs.totalInvestment);
  assert.equal(r.totalContributions, WORKED_EXAMPLE.outputs.totalContributions);
  assert.equal(r.totalGainLoss, WORKED_EXAMPLE.outputs.totalGainLoss);
  assert.ok(Math.abs(r.roiPercent - WORKED_EXAMPLE.outputs.roiPercent) < 1e-6);
  assert.equal(r.returnedAmount, WORKED_EXAMPLE.outputs.returnedAmount);
  assert.ok(
    Math.abs(r.rateOfReturnPercent - WORKED_EXAMPLE.outputs.rateOfReturnPercent) < 1e-6
  );
  assert.ok(Math.abs(r.years - WORKED_EXAMPLE.outputs.years) < 1e-6);
  assert.ok(r.annualizedRoiPercent !== null);
  assert.ok(
    Math.abs(r.annualizedRoiPercent! - WORKED_EXAMPLE.outputs.annualizedRoiPercent) <
      1e-6
  );
  assert.ok(r.annualizedYears !== null);
  assert.ok(
    Math.abs(r.annualizedYears! - WORKED_EXAMPLE.outputs.annualizedYears) < 1e-6
  );
  assert.equal(r.currency, WORKED_EXAMPLE.outputs.currency);
  assert.equal(r.formattedRoiPercent, WORKED_EXAMPLE.outputs.formattedRoiPercent);
  assert.equal(
    r.formattedRateOfReturnPercent,
    WORKED_EXAMPLE.outputs.formattedRateOfReturnPercent
  );
  assert.equal(
    r.formattedAnnualizedRoiPercent,
    WORKED_EXAMPLE.outputs.formattedAnnualizedRoiPercent
  );
}

console.log('roi calculation.test ok');
