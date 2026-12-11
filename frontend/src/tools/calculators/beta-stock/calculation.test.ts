import assert from 'node:assert/strict';
import { calculateBeta, dailyReturns, formatBeta } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

{
  const returns = dailyReturns([50, 55, 50, 60]);
  assert.ok(returns !== null);
  assert.equal(returns!.length, 3);
  assert.ok(Math.abs(returns![0]! - 0.1) < 1e-6);
  assert.ok(Math.abs(returns![1]! - (50 / 55 - 1)) < 1e-6);
  assert.ok(Math.abs(returns![2]! - 0.2) < 1e-6);
}

{
  const beta = calculateBeta([
    { asset: 50, benchmark: 100 },
    { asset: 55, benchmark: 110 },
    { asset: 50, benchmark: 100 },
    { asset: 60, benchmark: 120 },
  ]);
  assert.ok(beta !== null);
  assert.ok(Math.abs(beta! - 1) < 1e-10);
  assert.equal(formatBeta(beta!), '1');
}

{
  assert.equal(calculateBeta([{ asset: 50, benchmark: 100 }]), null);
  assert.equal(
    calculateBeta([
      { asset: 50, benchmark: 100 },
      { asset: 55, benchmark: 100 },
      { asset: 50, benchmark: 100 },
      { asset: 60, benchmark: 100 },
    ]),
    null
  );
}

{
  const beta = calculateBeta([
    { asset: 100, benchmark: 100 },
    { asset: 90, benchmark: 110 },
    { asset: 95, benchmark: 105 },
    { asset: 80, benchmark: 120 },
  ]);
  assert.ok(beta !== null);
  assert.ok(beta! < 0);
}

{
  const workedBeta = calculateBeta([...WORKED_EXAMPLE.inputs.pairs]);
  assert.ok(workedBeta !== null);
  assert.ok(Math.abs(workedBeta! - WORKED_EXAMPLE.outputs.beta) < 1e-6);
  assert.equal(formatBeta(workedBeta!), WORKED_EXAMPLE.outputs.formattedBeta);
}

console.log('beta-stock calculation.test.ts: ok');
