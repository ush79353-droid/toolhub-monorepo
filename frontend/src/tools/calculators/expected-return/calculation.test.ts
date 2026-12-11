import assert from 'node:assert/strict';
import { calculateExpectedReturns, probabilitiesSumTo100 } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

{
  const r = calculateExpectedReturns([
    { probability: 60, stockA: 10, stockB: 6 },
    { probability: 40, stockA: -5, stockB: 12 },
  ]);
  assert.ok(r);
  assert.ok(Math.abs(r!.expectedReturnA - 4) < 1e-9);
  assert.ok(Math.abs(r!.expectedReturnB - 8.4) < 1e-9);
}

{
  assert.equal(probabilitiesSumTo100(100), true);
  assert.equal(probabilitiesSumTo100(99.995), true);
  assert.equal(probabilitiesSumTo100(90), false);
}

{
  assert.equal(
    calculateExpectedReturns([{ probability: 50, stockA: 10, stockB: 10 }]),
    null
  );
}

{
  const example = calculateExpectedReturns(WORKED_EXAMPLE.inputs.scenarios);
  assert.ok(example);
  assert.ok(
    Math.abs(example.expectedReturnA - WORKED_EXAMPLE.outputs.expectedReturnA) < 1e-6,
  );
  assert.ok(
    Math.abs(example.expectedReturnB - WORKED_EXAMPLE.outputs.expectedReturnB) < 1e-6,
  );
  assert.equal(
    example.formattedExpectedReturnA,
    WORKED_EXAMPLE.outputs.formattedExpectedReturnA,
  );
  assert.equal(
    example.formattedExpectedReturnB,
    WORKED_EXAMPLE.outputs.formattedExpectedReturnB,
  );
  assert.equal(example.probabilityTotal, WORKED_EXAMPLE.outputs.probabilityTotal);
}

console.log('expected-return calculation.test.ts: ok');
