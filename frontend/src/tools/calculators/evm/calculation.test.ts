import assert from 'node:assert/strict';
import { calculateEvm } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

{
  const example = calculateEvm(WORKED_EXAMPLE.inputs);
  assert.ok(example);
  assert.equal(example.plannedValue, WORKED_EXAMPLE.outputs.plannedValue);
  assert.equal(example.earnedValue, WORKED_EXAMPLE.outputs.earnedValue);
  assert.equal(example.actualCost, WORKED_EXAMPLE.outputs.actualCost);
  assert.equal(example.costVariance, WORKED_EXAMPLE.outputs.costVariance);
  assert.equal(example.scheduleVariance, WORKED_EXAMPLE.outputs.scheduleVariance);
  assert.ok(
    Math.abs(
      example.costPerformanceIndex! - WORKED_EXAMPLE.outputs.costPerformanceIndex,
    ) < 1e-6,
  );
  assert.ok(
    Math.abs(
      example.schedulePerformanceIndex! -
        WORKED_EXAMPLE.outputs.schedulePerformanceIndex,
    ) < 1e-6,
  );
}

console.log('evm calculation.test.ts: ok');
