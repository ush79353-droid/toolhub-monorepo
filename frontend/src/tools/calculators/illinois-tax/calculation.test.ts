/**
 * Run: npx --yes tsx src/tools/calculators/illinois-tax/calculation.test.ts
 */
import assert from 'node:assert/strict';
import { calculateIllinoisTax, annualizeAgi } from './calculation';
import { ILLINOIS_COUNTY_RATES } from './counties';
import { illinoisExemptionAllowance, ILLINOIS_INCOME_TAX_RATE } from './tax-parameters';
import { validateIllinoisTaxInput } from './validation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(ILLINOIS_COUNTY_RATES.length, 102);
assert.equal(annualizeAgi(1000, 'month'), 12_000);
assert.equal(illinoisExemptionAllowance(2026, 'single', 80_000, 0), 2_925);
assert.equal(illinoisExemptionAllowance(2026, 'single', 300_000, 0), 0);
assert.equal(illinoisExemptionAllowance(2025, 'married-joint', 100_000, 1), 2_850 * 3);

const example = calculateIllinoisTax({
  taxYear: 2026,
  agiEntered: 80_000,
  incomePeriod: 'year',
  payFrequency: 'weekly',
  filingStatus: 'single',
  additionalDependents: 0,
  itemizedDeductions: 0,
  postTaxDeductions: 0,
  assessedHomeValue: 200_000,
  propertyTaxRatePercent: 1.582,
  county: 'adams',
});
assert.ok(example);
assert.equal(example.illinoisTaxableIncome, 80_000 - 2_925);
assert.ok(
  Math.abs(example.illinoisIncomeTax - example.illinoisTaxableIncome * ILLINOIS_INCOME_TAX_RATE) <
    1e-6
);
assert.ok(Math.abs(example.estimatedPropertyTax - 200_000 * 0.01582) < 0.01);

const validated = validateIllinoisTaxInput({
  ...createDefaultInput(),
  agi: '80000',
});
assert.equal(validated.isValid, true);

{
  const worked = calculateIllinoisTax(WORKED_EXAMPLE.inputs);
  assert.ok(worked);
  assert.equal(worked.annualAgi, WORKED_EXAMPLE.outputs.annualAgi);
  assert.equal(
    worked.illinoisExemptionAllowance,
    WORKED_EXAMPLE.outputs.illinoisExemptionAllowance,
  );
  assert.equal(
    worked.illinoisTaxableIncome,
    WORKED_EXAMPLE.outputs.illinoisTaxableIncome,
  );
  assert.ok(
    Math.abs(
      worked.illinoisIncomeTax - WORKED_EXAMPLE.outputs.illinoisIncomeTax,
    ) < 1e-6,
  );
  assert.equal(
    worked.federalIncomeTax,
    WORKED_EXAMPLE.outputs.federalIncomeTax,
  );
  assert.ok(
    Math.abs(
      worked.combinedIncomeTax - WORKED_EXAMPLE.outputs.combinedIncomeTax,
    ) < 1e-6,
  );
  assert.equal(
    worked.estimatedPropertyTax,
    WORKED_EXAMPLE.outputs.estimatedPropertyTax,
  );
  assert.equal(worked.countyLabel, WORKED_EXAMPLE.outputs.countyLabel);
}

console.log('illinois-tax calculation.test.ts: all assertions passed');
