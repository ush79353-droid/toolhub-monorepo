import assert from 'node:assert/strict';
import { calculateInvestmentFee } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const worked = calculateInvestmentFee({ ...WORKED_EXAMPLE.inputs });
assert.ok(worked);
assert.equal(worked.investedAmount, WORKED_EXAMPLE.outputs.investedAmount);
assert.equal(
  worked.effectiveReturnPercent,
  WORKED_EXAMPLE.outputs.effectiveReturnPercent,
);
assert.ok(
  Math.abs(
    worked.fundValueBeforeRedemption -
      WORKED_EXAMPLE.outputs.fundValueBeforeRedemption,
  ) < 1e-6,
);
assert.ok(
  Math.abs(worked.finalFundValue - WORKED_EXAMPLE.outputs.finalFundValue) <
    1e-6,
);
assert.ok(
  Math.abs(
    worked.fundValueWithoutFees - WORKED_EXAMPLE.outputs.fundValueWithoutFees,
  ) < 1e-6,
);
assert.ok(
  Math.abs(worked.totalFees - WORKED_EXAMPLE.outputs.totalFees) < 1e-6,
);
assert.equal(
  worked.formattedInvestedAmount,
  WORKED_EXAMPLE.outputs.formattedInvestedAmount,
);
assert.equal(
  worked.formattedEffectiveReturn,
  WORKED_EXAMPLE.outputs.formattedEffectiveReturn,
);
assert.equal(
  worked.formattedFundValueBeforeRedemption,
  WORKED_EXAMPLE.outputs.formattedFundValueBeforeRedemption,
);
assert.equal(
  worked.formattedFinalFundValue,
  WORKED_EXAMPLE.outputs.formattedFinalFundValue,
);
assert.equal(
  worked.formattedFundValueWithoutFees,
  WORKED_EXAMPLE.outputs.formattedFundValueWithoutFees,
);
assert.equal(
  worked.formattedTotalFees,
  WORKED_EXAMPLE.outputs.formattedTotalFees,
);

console.log('investment-fee/calculation.test.ts: ok');
