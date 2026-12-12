import assert from 'node:assert/strict';
import { calculateRentVsBuy } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

{
  const example = calculateRentVsBuy(WORKED_EXAMPLE.inputs);
  assert.ok(example);
  assert.ok(
    Math.abs(
      example.depositInterestEarned -
        WORKED_EXAMPLE.outputs.depositInterestEarned
    ) < 1e-6
  );
  assert.ok(
    Math.abs(example.totalRentCost - WORKED_EXAMPLE.outputs.totalRentCost) <
      1e-6
  );
  assert.ok(
    Math.abs(
      example.rentCostMonthly - WORKED_EXAMPLE.outputs.rentCostMonthly
    ) < 1e-6
  );
  assert.equal(example.loanAmount, WORKED_EXAMPLE.outputs.loanAmount);
  assert.ok(
    Math.abs(
      example.monthlyMortgagePayment -
        WORKED_EXAMPLE.outputs.monthlyMortgagePayment
    ) < 1e-6
  );
  assert.ok(
    Math.abs(example.mortgageLeft - WORKED_EXAMPLE.outputs.mortgageLeft) <
      1e-6
  );
  assert.ok(
    Math.abs(
      example.futurePropertyValue -
        WORKED_EXAMPLE.outputs.futurePropertyValue
    ) < 1e-6
  );
  assert.equal(
    example.buyingCommissionAmount,
    WORKED_EXAMPLE.outputs.buyingCommissionAmount
  );
  assert.ok(
    Math.abs(
      example.sellingCommissionAmount -
        WORKED_EXAMPLE.outputs.sellingCommissionAmount
    ) < 1e-6
  );
  assert.equal(example.otherFeesTotal, WORKED_EXAMPLE.outputs.otherFeesTotal);
  assert.ok(
    Math.abs(
      example.totalMortgagePayments -
        WORKED_EXAMPLE.outputs.totalMortgagePayments
    ) < 1e-6
  );
  assert.ok(
    Math.abs(example.totalBuyCost - WORKED_EXAMPLE.outputs.totalBuyCost) <
      1e-6
  );
  assert.ok(
    Math.abs(example.buyCostMonthly - WORKED_EXAMPLE.outputs.buyCostMonthly) <
      1e-6
  );
}

console.log('rent-vs-buy/calculation.test.ts: ok');
