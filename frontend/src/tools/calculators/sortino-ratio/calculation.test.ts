import assert from 'node:assert/strict';
import { calculateSortinoRatio } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

{
  const r = calculateSortinoRatio(12, 4, 10);
  assert.ok(r);
  assert.ok(Math.abs(r!.sortinoRatio - 0.8) < 1e-9);
}

{
  const r = calculateSortinoRatio(2, 4, 5);
  assert.ok(r);
  assert.ok(Math.abs(r!.sortinoRatio - -0.4) < 1e-9);
}

{
  assert.equal(calculateSortinoRatio(12, 4, 0), null);
  assert.equal(calculateSortinoRatio(12, 4, -1), null);
}

{
  const r = calculateSortinoRatio(
    WORKED_EXAMPLE.inputs.averageReturnPercent,
    WORKED_EXAMPLE.inputs.riskFreeRatePercent,
    WORKED_EXAMPLE.inputs.downsideDeviation,
  );
  assert.ok(r);
  assert.ok(Math.abs(r!.sortinoRatio - WORKED_EXAMPLE.outputs.sortinoRatio) < 1e-6);
  assert.equal(r!.formattedSortinoRatio, WORKED_EXAMPLE.outputs.formattedSortinoRatio);
}

console.log('sortino-ratio calculation.test.ts: ok');
