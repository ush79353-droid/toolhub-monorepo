import assert from 'node:assert/strict';
import { calculateMortgagePoints } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const example = calculateMortgagePoints(WORKED_EXAMPLE.inputs);
assert.ok(example);
assert.ok(
  Math.abs(example.baselineMonthlyPayment - WORKED_EXAMPLE.outputs.baselineMonthlyPayment) <
    1e-6,
);
assert.ok(
  Math.abs(example.optionI.monthlyPayment - WORKED_EXAMPLE.outputs.optionIMonthlyPayment) <
    1e-6,
);
assert.ok(
  Math.abs(example.optionII.monthlyPayment - WORKED_EXAMPLE.outputs.optionIIMonthlyPayment) <
    1e-6,
);
assert.ok(
  Math.abs(example.optionII.monthlySavings - WORKED_EXAMPLE.outputs.optionIIMonthlySavings) <
    1e-6,
);
assert.equal(
  example.optionII.breakEvenMonths,
  WORKED_EXAMPLE.outputs.optionIIBreakEvenMonths,
);
assert.ok(
  Math.abs(example.optionII.totalInterest - WORKED_EXAMPLE.outputs.optionIITotalInterest) <
    1e-6,
);

console.log('mortgage-points/calculation.test.ts: ok');
