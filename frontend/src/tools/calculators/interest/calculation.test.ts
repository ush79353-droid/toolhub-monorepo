import assert from 'node:assert/strict';
import { calculateInterest, formatUsdAmount } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const example = calculateInterest(WORKED_EXAMPLE.inputs);
assert.ok(example);
assert.ok(
  Math.abs(example.endingBalance - WORKED_EXAMPLE.outputs.endingBalance) < 1e-6,
);
assert.equal(example.totalPrincipal, WORKED_EXAMPLE.outputs.totalPrincipal);
assert.equal(example.totalContributions, WORKED_EXAMPLE.outputs.totalContributions);
assert.ok(
  Math.abs(example.totalInterest - WORKED_EXAMPLE.outputs.totalInterest) < 1e-6,
);
assert.ok(
  Math.abs(example.interestOnInitial - WORKED_EXAMPLE.outputs.interestOnInitial) <
    1e-6,
);
assert.ok(
  Math.abs(
    example.interestOnContributions -
      WORKED_EXAMPLE.outputs.interestOnContributions,
  ) < 1e-6,
);
assert.ok(
  Math.abs(
    example.inflationAdjustedBalance -
      WORKED_EXAMPLE.outputs.inflationAdjustedBalance,
  ) < 1e-6,
);
assert.equal(
  formatUsdAmount(example.endingBalance),
  WORKED_EXAMPLE.outputs.formattedEndingBalance,
);
assert.equal(
  formatUsdAmount(example.totalInterest),
  WORKED_EXAMPLE.outputs.formattedTotalInterest,
);

console.log('interest/calculation.test.ts: ok');
