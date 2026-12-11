import assert from 'node:assert/strict';
import { calculateDdmStockValue } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

{
  const stockValue = calculateDdmStockValue(WORKED_EXAMPLE.inputs);
  assert.ok(stockValue !== null);
  assert.ok(Math.abs(stockValue - WORKED_EXAMPLE.outputs.stockValue) < 1e-6);
}

console.log('dividend-discount-model calculation.test.ts: ok');
