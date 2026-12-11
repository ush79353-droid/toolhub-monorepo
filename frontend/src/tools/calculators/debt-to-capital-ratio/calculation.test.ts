import assert from 'node:assert/strict';
import {
  calculateDebtToCapitalRatio,
  formatDebtToCapitalRatio,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const ratio = calculateDebtToCapitalRatio({
  interestBearingDebt: 25,
  shareholdersEquity: 75,
});
assert.equal(ratio, 0.25);
assert.equal(formatDebtToCapitalRatio(0.25), '0.25');

assert.equal(
  calculateDebtToCapitalRatio({
    interestBearingDebt: 0,
    shareholdersEquity: 0,
  }),
  null
);
assert.equal(
  calculateDebtToCapitalRatio({
    interestBearingDebt: Number.NaN,
    shareholdersEquity: 1,
  }),
  null
);

{
  const { inputs, outputs } = WORKED_EXAMPLE;
  const exampleRatio = calculateDebtToCapitalRatio(inputs);
  assert.ok(exampleRatio !== null);
  assert.ok(Math.abs(exampleRatio! - outputs.ratio) < 1e-6);
  assert.equal(formatDebtToCapitalRatio(exampleRatio!), outputs.display);
}

console.log('debt-to-capital-ratio calculation.test.ts: ok');
