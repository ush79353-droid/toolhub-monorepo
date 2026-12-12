import assert from 'node:assert/strict';
import { calculateSafetyStock } from './calculation.ts';
import { WORKED_EXAMPLE } from './worked-example.ts';

const result = calculateSafetyStock(
  WORKED_EXAMPLE.inputs.maxDailyUsage,
  WORKED_EXAMPLE.inputs.maxLeadTime,
  WORKED_EXAMPLE.inputs.averageDailyUsage,
  WORKED_EXAMPLE.inputs.averageLeadTime
);
assert.ok(result);
assert.equal(result.safetyStock, WORKED_EXAMPLE.outputs.safetyStock);
assert.equal(result.reorderPoint, WORKED_EXAMPLE.outputs.reorderPoint);
assert.equal(result.formattedSafetyStock, WORKED_EXAMPLE.outputs.formattedSafetyStock);
assert.equal(result.formattedReorderPoint, WORKED_EXAMPLE.outputs.formattedReorderPoint);

console.log('safety-stock calculation.test.ts: ok');
