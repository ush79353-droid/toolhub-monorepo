import assert from 'node:assert/strict';
import {
  calculateEmi,
  calculateHomeLoanEmiTotals,
  formatHomeLoanEmiMoney,
  termToPaymentCount,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const paymentCount = termToPaymentCount(
  WORKED_EXAMPLE.inputs.term,
  WORKED_EXAMPLE.inputs.termUnit,
);
assert.equal(paymentCount, WORKED_EXAMPLE.outputs.paymentCount);

const emi = calculateEmi({
  principal: WORKED_EXAMPLE.inputs.principal,
  annualRatePercent: WORKED_EXAMPLE.inputs.annualRatePercent,
  paymentCount: WORKED_EXAMPLE.outputs.paymentCount,
});
assert.ok(emi !== null);
assert.ok(Math.abs(emi! - WORKED_EXAMPLE.outputs.emi) < 1e-6);
assert.equal(
  formatHomeLoanEmiMoney(emi!, 'PKR'),
  WORKED_EXAMPLE.outputs.formattedEmi,
);

const totals = calculateHomeLoanEmiTotals({
  principal: WORKED_EXAMPLE.inputs.principal,
  emi: emi!,
  paymentCount: WORKED_EXAMPLE.outputs.paymentCount,
});
assert.ok(totals);
assert.ok(Math.abs(totals.totalPayable - WORKED_EXAMPLE.outputs.totalPayable) < 1e-6);
assert.ok(Math.abs(totals.totalInterest - WORKED_EXAMPLE.outputs.totalInterest) < 1e-6);
assert.equal(
  formatHomeLoanEmiMoney(totals.totalPayable, 'PKR'),
  WORKED_EXAMPLE.outputs.formattedTotalPayable,
);
assert.equal(
  formatHomeLoanEmiMoney(totals.totalInterest, 'PKR'),
  WORKED_EXAMPLE.outputs.formattedTotalInterest,
);

console.log('home-loan-emi/calculation.test.ts: ok');
