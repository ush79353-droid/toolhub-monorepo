/**
 * Run: cd frontend && npx tsx src/tools/calculators/cost-function/calculation.test.ts
 */
import assert from 'node:assert/strict';
import { calculateFromFixedVariable } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

{
  const r = calculateFromFixedVariable(
    WORKED_EXAMPLE.inputs.fixedCost,
    WORKED_EXAMPLE.inputs.variableCostPerUnit,
    WORKED_EXAMPLE.inputs.quantity,
    WORKED_EXAMPLE.inputs.currency
  );
  assert.equal(r.method, WORKED_EXAMPLE.outputs.method);
  assert.equal(r.fixedCost, WORKED_EXAMPLE.outputs.fixedCost);
  assert.equal(r.variableCostPerUnit, WORKED_EXAMPLE.outputs.variableCostPerUnit);
  assert.equal(r.quantity, WORKED_EXAMPLE.outputs.quantity);
  assert.equal(r.totalCost, WORKED_EXAMPLE.outputs.totalCost);
  assert.equal(r.costFunction, WORKED_EXAMPLE.outputs.costFunction);
  assert.equal(r.formattedTotalCost, WORKED_EXAMPLE.outputs.formattedTotalCost);
  assert.equal(r.shareTotalCost, WORKED_EXAMPLE.outputs.shareTotalCost);
}

console.log('cost-function calculation.test.ts: ok');
