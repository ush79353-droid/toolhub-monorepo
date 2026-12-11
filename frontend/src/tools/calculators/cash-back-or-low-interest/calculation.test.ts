import assert from 'node:assert/strict';
import { calculateCashBackOrLowInterest } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

{
  const r = calculateCashBackOrLowInterest(WORKED_EXAMPLE.inputs);
  assert.ok(r);
  assert.equal(r.loanTermMonths, WORKED_EXAMPLE.outputs.loanTermMonths);
  assert.equal(r.cashBackAmount, WORKED_EXAMPLE.outputs.cashBackAmount);
  assert.equal(r.betterOffer, WORKED_EXAMPLE.outputs.betterOffer);
  assert.equal(r.verdictTitle, WORKED_EXAMPLE.outputs.verdictTitle);
  assert.equal(r.verdictExplanation, WORKED_EXAMPLE.outputs.verdictExplanation);
  assert.ok(Math.abs(r.totalCostSavings - WORKED_EXAMPLE.outputs.totalCostSavings) < 1e-6);
  assert.ok(
    Math.abs(r.interestSavingsVsCashBack - WORKED_EXAMPLE.outputs.interestSavingsVsCashBack) <
      1e-6,
  );

  assert.equal(
    r.cashBackOffer.totalLoanAmount,
    WORKED_EXAMPLE.outputs.cashBackOffer.totalLoanAmount,
  );
  assert.ok(
    Math.abs(r.cashBackOffer.salesTax - WORKED_EXAMPLE.outputs.cashBackOffer.salesTax) < 1e-6,
  );
  assert.equal(
    r.cashBackOffer.upfrontPayment,
    WORKED_EXAMPLE.outputs.cashBackOffer.upfrontPayment,
  );
  assert.ok(
    Math.abs(
      r.cashBackOffer.monthlyPayment - WORKED_EXAMPLE.outputs.cashBackOffer.monthlyPayment,
    ) < 1e-6,
  );
  assert.ok(
    Math.abs(
      r.cashBackOffer.totalLoanPayments -
        WORKED_EXAMPLE.outputs.cashBackOffer.totalLoanPayments,
    ) < 1e-6,
  );
  assert.ok(
    Math.abs(
      r.cashBackOffer.totalLoanInterest -
        WORKED_EXAMPLE.outputs.cashBackOffer.totalLoanInterest,
    ) < 1e-6,
  );
  assert.ok(
    Math.abs(r.cashBackOffer.totalCost - WORKED_EXAMPLE.outputs.cashBackOffer.totalCost) <
      1e-6,
  );

  assert.equal(
    r.lowInterestOffer.totalLoanAmount,
    WORKED_EXAMPLE.outputs.lowInterestOffer.totalLoanAmount,
  );
  assert.ok(
    Math.abs(
      r.lowInterestOffer.salesTax - WORKED_EXAMPLE.outputs.lowInterestOffer.salesTax,
    ) < 1e-6,
  );
  assert.equal(
    r.lowInterestOffer.upfrontPayment,
    WORKED_EXAMPLE.outputs.lowInterestOffer.upfrontPayment,
  );
  assert.ok(
    Math.abs(
      r.lowInterestOffer.monthlyPayment -
        WORKED_EXAMPLE.outputs.lowInterestOffer.monthlyPayment,
    ) < 1e-6,
  );
  assert.ok(
    Math.abs(
      r.lowInterestOffer.totalLoanPayments -
        WORKED_EXAMPLE.outputs.lowInterestOffer.totalLoanPayments,
    ) < 1e-6,
  );
  assert.ok(
    Math.abs(
      r.lowInterestOffer.totalLoanInterest -
        WORKED_EXAMPLE.outputs.lowInterestOffer.totalLoanInterest,
    ) < 1e-6,
  );
  assert.ok(
    Math.abs(
      r.lowInterestOffer.totalCost - WORKED_EXAMPLE.outputs.lowInterestOffer.totalCost,
    ) < 1e-6,
  );
}

console.log('cash-back-or-low-interest/calculation.test.ts: ok');
