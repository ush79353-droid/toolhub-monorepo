import assert from 'node:assert/strict';
import { calculateTrueCostOfRealEstateCommission } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const result = calculateTrueCostOfRealEstateCommission({
  propertyPrice: 300000,
  downPayment: 60000,
  sellerCommissionPercent: 6,
  buyerCommissionPercent: 0,
  termYears: 30,
  termMonths: 0,
  interestRatePercent: 7.83,
});
assert.ok(result);
assert.equal(result.loanAmount, 240000);
assert.equal(result.commissionAmount, 18000);
assert.equal(result.numberOfPayments, 360);

assert.equal(
  calculateTrueCostOfRealEstateCommission({
    propertyPrice: 0,
    downPayment: 0,
    sellerCommissionPercent: 6,
    buyerCommissionPercent: 0,
    termYears: 30,
    termMonths: 0,
    interestRatePercent: 7.83,
  }),
  null
);

const example = calculateTrueCostOfRealEstateCommission(WORKED_EXAMPLE.inputs);
assert.ok(example);
assert.equal(example.loanAmount, WORKED_EXAMPLE.outputs.loanAmount);
assert.equal(example.loanCommission, WORKED_EXAMPLE.outputs.loanCommission);
assert.ok(
  Math.abs(example.monthlyPayment - WORKED_EXAMPLE.outputs.monthlyPayment) < 1e-6
);
assert.ok(
  Math.abs(example.monthlyCommission - WORKED_EXAMPLE.outputs.monthlyCommission) < 1e-6
);
assert.ok(
  Math.abs(example.totalPayments - WORKED_EXAMPLE.outputs.totalPayments) < 1e-6
);
assert.equal(example.apparentCommission, WORKED_EXAMPLE.outputs.apparentCommission);
assert.equal(example.commissionAmount, WORKED_EXAMPLE.outputs.commissionAmount);
assert.ok(
  Math.abs(example.realCommissionCost - WORKED_EXAMPLE.outputs.realCommissionCost) < 1e-6
);
assert.equal(example.numberOfPayments, WORKED_EXAMPLE.outputs.numberOfPayments);

console.log('true-cost-real-estate-commission/calculation.test.ts: ok');
