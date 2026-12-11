import assert from 'node:assert/strict';
import { calculateImpermanentLoss } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

// Example: 50/50, deposit 10,000; A doubles, B unchanged
{
  const r = calculateImpermanentLoss({
    weights: '50/50',
    initialDeposit: 10_000,
    initialPriceA: 1,
    futurePriceA: 2,
    initialPriceB: 1,
    futurePriceB: 1,
    currency: 'PKR',
  });
  assert.ok(r);
  assert.equal(r.hodlValue, 15_000);
  assert.equal(r.poolValue, 14_142.14);
  assert.equal(r.impermanentLossPercent, -5.72);
  assert.equal(r.netLossVsHolding, 857.86);
}

assert.equal(
  calculateImpermanentLoss({
    weights: '50/50',
    initialDeposit: 0,
    initialPriceA: 1,
    futurePriceA: 2,
    initialPriceB: 1,
    futurePriceB: 1,
    currency: 'PKR',
  }),
  null,
);

{
  const example = calculateImpermanentLoss({
    weights: WORKED_EXAMPLE.inputs.weights,
    initialDeposit: WORKED_EXAMPLE.inputs.initialDeposit,
    initialPriceA: WORKED_EXAMPLE.inputs.initialPriceA,
    futurePriceA: WORKED_EXAMPLE.inputs.futurePriceA,
    initialPriceB: WORKED_EXAMPLE.inputs.initialPriceB,
    futurePriceB: WORKED_EXAMPLE.inputs.futurePriceB,
    currency: WORKED_EXAMPLE.inputs.currency,
  });
  assert.ok(example);
  assert.equal(example.hodlValue, WORKED_EXAMPLE.outputs.hodlValue);
  assert.ok(Math.abs(example.poolValue - WORKED_EXAMPLE.outputs.poolValue) < 1e-6);
  assert.ok(
    Math.abs(example.impermanentLossPercent - WORKED_EXAMPLE.outputs.impermanentLossPercent) <
      1e-6,
  );
  assert.ok(
    Math.abs(example.netLossVsHolding - WORKED_EXAMPLE.outputs.netLossVsHolding) < 1e-6,
  );
  assert.equal(
    example.formattedImpermanentLoss,
    WORKED_EXAMPLE.outputs.formattedImpermanentLoss,
  );
}

console.log('impermanent-loss/calculation.test.ts: ok');
