import assert from 'node:assert/strict';
import {
  calculateDebtToEquityRatio,
  formatDebtToEquityRatio,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const ratio = calculateDebtToEquityRatio({
  totalLiabilities: 50,
  stockholdersEquity: 100,
});
assert.equal(ratio, 0.5);
assert.equal(formatDebtToEquityRatio(0.5), '0.50');

assert.equal(
  calculateDebtToEquityRatio({
    totalLiabilities: 10,
    stockholdersEquity: 0,
  }),
  null
);
assert.equal(
  calculateDebtToEquityRatio({
    totalLiabilities: Number.NaN,
    stockholdersEquity: 1,
  }),
  null
);

{
  const { inputs, outputs } = WORKED_EXAMPLE;
  const exampleRatio = calculateDebtToEquityRatio(inputs);
  assert.ok(exampleRatio !== null);
  assert.ok(Math.abs(exampleRatio! - outputs.ratio) < 1e-6);
  assert.equal(formatDebtToEquityRatio(exampleRatio!), outputs.display);
}

console.log('debt-to-equity calculation.test.ts: ok');
