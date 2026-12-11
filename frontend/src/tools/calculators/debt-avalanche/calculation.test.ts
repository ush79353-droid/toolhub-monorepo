import assert from 'node:assert/strict';
import { calculateDebtAvalanche } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const example = calculateDebtAvalanche({
  debts: WORKED_EXAMPLE.inputs.debts.map((d) => ({ ...d })),
  currency: WORKED_EXAMPLE.inputs.currency,
});
assert.ok(example);
assert.equal(example.totalDebt, WORKED_EXAMPLE.outputs.totalDebt);
assert.equal(example.formattedTotalDebt, WORKED_EXAMPLE.outputs.formattedTotalDebt);
assert.ok(
  Math.abs(example.interestSavings - WORKED_EXAMPLE.outputs.interestSavings) < 1e-6,
);
assert.equal(
  example.formattedInterestSavings,
  WORKED_EXAMPLE.outputs.formattedInterestSavings,
);
assert.equal(example.monthsSaved, WORKED_EXAMPLE.outputs.monthsSaved);
assert.equal(example.baseline.payoffMonths, WORKED_EXAMPLE.outputs.baselinePayoffMonths);
assert.ok(
  Math.abs(example.baseline.totalInterest - WORKED_EXAMPLE.outputs.baselineTotalInterest) <
    1e-6,
);
assert.equal(example.avalanche.payoffMonths, WORKED_EXAMPLE.outputs.avalanchePayoffMonths);
assert.ok(
  Math.abs(
    example.avalanche.totalInterest - WORKED_EXAMPLE.outputs.avalancheTotalInterest,
  ) < 1e-6,
);
assert.equal(
  example.avalanche.formattedTotalInterest,
  WORKED_EXAMPLE.outputs.formattedAvalancheTotalInterest,
);

console.log('debt-avalanche calculation.test.ts: ok');
