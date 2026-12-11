import assert from 'node:assert/strict';
import { calculateMarriageTax, type SpouseAmounts } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const baseSpouse = (overrides: Partial<SpouseAmounts> = {}): SpouseAmounts => ({
  salaryBusiness: 65_000,
  interestDividends: 0,
  rentalPassive: 0,
  shortTermGain: 0,
  longTermGain: 0,
  qualifiedDividends: 0,
  retirementSavings: 10_000,
  fileStatus: 'single',
  dependents: 0,
  useStandardDeduction: true,
  stateCityTaxRatePercent: 5,
  selfEmployed: false,
  ...overrides,
});

{
  const result = calculateMarriageTax({
    spouse1: baseSpouse({ salaryBusiness: 65_000, retirementSavings: 10_000 }),
    spouse2: baseSpouse({ salaryBusiness: 45_000, retirementSavings: 6_000 }),
  });
  assert.ok(result);
  assert.ok(result.before.totalTax > 0);
  assert.ok(result.after.totalTax > 0);
  assert.ok(Number.isFinite(result.difference));
}

{
  assert.equal(
    calculateMarriageTax({
      spouse1: baseSpouse({ salaryBusiness: -1 }),
      spouse2: baseSpouse(),
    }),
    null
  );
}

{
  const worked = calculateMarriageTax({
    spouse1: { ...WORKED_EXAMPLE.inputs.spouse1 },
    spouse2: { ...WORKED_EXAMPLE.inputs.spouse2 },
  });
  assert.ok(worked);
  assert.equal(worked.before.agi, WORKED_EXAMPLE.outputs.before.agi);
  assert.equal(
    worked.before.taxableIncome,
    WORKED_EXAMPLE.outputs.before.taxableIncome,
  );
  assert.equal(
    worked.before.federalTax,
    WORKED_EXAMPLE.outputs.before.federalTax,
  );
  assert.equal(worked.before.seTax, WORKED_EXAMPLE.outputs.before.seTax);
  assert.equal(worked.before.stateTax, WORKED_EXAMPLE.outputs.before.stateTax);
  assert.equal(worked.before.totalTax, WORKED_EXAMPLE.outputs.before.totalTax);
  assert.equal(worked.after.agi, WORKED_EXAMPLE.outputs.after.agi);
  assert.equal(
    worked.after.taxableIncome,
    WORKED_EXAMPLE.outputs.after.taxableIncome,
  );
  assert.equal(worked.after.federalTax, WORKED_EXAMPLE.outputs.after.federalTax);
  assert.equal(worked.after.seTax, WORKED_EXAMPLE.outputs.after.seTax);
  assert.equal(worked.after.stateTax, WORKED_EXAMPLE.outputs.after.stateTax);
  assert.equal(worked.after.totalTax, WORKED_EXAMPLE.outputs.after.totalTax);
  assert.equal(worked.difference, WORKED_EXAMPLE.outputs.difference);
}

console.log('marriage-tax calculation.test.ts: all assertions passed');
