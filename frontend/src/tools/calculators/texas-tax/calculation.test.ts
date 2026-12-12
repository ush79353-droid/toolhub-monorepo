/**
 * Run: npx --yes tsx src/tools/calculators/texas-tax/calculation.test.ts
 */
import assert from 'node:assert/strict';
import { calculateTexasTax, annualizeAgi } from './calculation';
import { TEXAS_COUNTY_RATES } from './counties';
import {
  federalOrdinaryBrackets,
  federalStandardDeduction,
  taxFromBrackets,
  TEXAS_STATE_INCOME_TAX,
} from './tax-parameters';
import { validateTexasTaxInput } from './validation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(TEXAS_COUNTY_RATES.length, 250);
assert.equal(annualizeAgi(1000, 'month'), 12_000);
assert.equal(TEXAS_STATE_INCOME_TAX, 0);

const example = calculateTexasTax({
  taxYear: 2026,
  agiEntered: 80_000,
  incomePeriod: 'year',
  payFrequency: 'weekly',
  filingStatus: 'single',
  additionalDependents: 0,
  itemizedDeductions: 0,
  postTaxDeductions: 0,
  assessedHomeValue: 200_000,
  propertyTaxRatePercent: 0.919,
  county: 'anderson',
});
assert.ok(example);
assert.equal(example.texasStateIncomeTax, 0);
assert.equal(example.combinedIncomeTax, example.federalIncomeTax);

const fedTaxable = Math.max(
  0,
  80_000 - federalStandardDeduction(2026, 'single')
);
const expectedFederal = taxFromBrackets(
  fedTaxable,
  federalOrdinaryBrackets(2026, 'single')
);
assert.ok(Math.abs(example.federalIncomeTax - expectedFederal) < 0.02);
assert.ok(Math.abs(example.estimatedPropertyTax - 200_000 * 0.00919) < 0.01);
assert.equal(example.incomeTaxPerPayPeriod, example.combinedIncomeTax / 52);

const validated = validateTexasTaxInput({
  ...createDefaultInput(),
  agi: '80000',
});
assert.equal(validated.isValid, true);
assert.equal(validated.result?.texasStateIncomeTax, 0);

const worked = calculateTexasTax(WORKED_EXAMPLE.inputs);
assert.ok(worked);
assert.equal(worked.annualAgi, WORKED_EXAMPLE.outputs.annualAgi);
assert.equal(
  worked.federalDeductionUsed,
  WORKED_EXAMPLE.outputs.federalDeductionUsed
);
assert.equal(
  worked.federalTaxableIncome,
  WORKED_EXAMPLE.outputs.federalTaxableIncome
);
assert.ok(
  Math.abs(worked.federalIncomeTax - WORKED_EXAMPLE.outputs.federalIncomeTax) <
    1e-6
);
assert.equal(
  worked.texasStateIncomeTax,
  WORKED_EXAMPLE.outputs.texasStateIncomeTax
);
assert.ok(
  Math.abs(
    worked.combinedIncomeTax - WORKED_EXAMPLE.outputs.combinedIncomeTax
  ) < 1e-6
);
assert.ok(
  Math.abs(
    worked.incomeTaxPerPayPeriod -
      WORKED_EXAMPLE.outputs.incomeTaxPerPayPeriod
  ) < 1e-6
);
assert.equal(worked.afterIncomeTax, WORKED_EXAMPLE.outputs.afterIncomeTax);
assert.equal(
  worked.postTaxDeductionsAnnual,
  WORKED_EXAMPLE.outputs.postTaxDeductionsAnnual
);
assert.equal(worked.netAfterPostTax, WORKED_EXAMPLE.outputs.netAfterPostTax);
assert.ok(
  Math.abs(
    worked.takeHomePerPayPeriod - WORKED_EXAMPLE.outputs.takeHomePerPayPeriod
  ) < 1e-6
);
assert.equal(
  worked.payPeriodsPerYear,
  WORKED_EXAMPLE.outputs.payPeriodsPerYear
);
assert.ok(
  Math.abs(
    worked.propertyTaxRatePercent -
      WORKED_EXAMPLE.outputs.propertyTaxRatePercent
  ) < 1e-6
);
assert.ok(
  Math.abs(
    worked.estimatedPropertyTax - WORKED_EXAMPLE.outputs.estimatedPropertyTax
  ) < 1e-6
);
assert.equal(worked.countyLabel, WORKED_EXAMPLE.outputs.countyLabel);
assert.equal(
  worked.propertyRateSourceYear,
  WORKED_EXAMPLE.outputs.propertyRateSourceYear
);

console.log('texas-tax calculation.test.ts: all assertions passed');
