/**
 * Optimal hedge ratio — minimal assert file + worked-example lock.
 * Run: npx tsx src/tools/calculators/optimal-hedge-ratio/calculation.test.ts
 */
import assert from 'node:assert/strict';
import { calculateOptimalHedgeRatio } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

{
  const r = calculateOptimalHedgeRatio({
    spotStdDev: 0.25,
    futuresStdDev: 0.2,
    correlation: 0.8,
  });
  assert.ok(r);
  assert.ok(Math.abs(r.hedgeRatio - 1) < 1e-6);
  assert.equal(r.formattedHedgeRatio, '1');
}

{
  assert.equal(
    calculateOptimalHedgeRatio({
      spotStdDev: 0.2,
      futuresStdDev: 0,
      correlation: 0.5,
    }),
    null,
  );
  assert.equal(
    calculateOptimalHedgeRatio({
      spotStdDev: 0.2,
      futuresStdDev: 0.2,
      correlation: 1.5,
    }),
    null,
  );
}

{
  const example = calculateOptimalHedgeRatio(WORKED_EXAMPLE.inputs);
  assert.ok(example);
  assert.ok(
    Math.abs(example.hedgeRatio - WORKED_EXAMPLE.outputs.hedgeRatio) < 1e-6,
  );
  assert.equal(
    example.formattedHedgeRatio,
    WORKED_EXAMPLE.outputs.formattedHedgeRatio,
  );
}

console.log('optimal-hedge-ratio calculation.test.ts: ok');
