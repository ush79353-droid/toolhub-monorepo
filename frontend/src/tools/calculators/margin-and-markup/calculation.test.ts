/**
 * Run: npx tsx src/tools/calculators/margin-and-markup/calculation.test.ts
 */
import assert from 'node:assert/strict';
import { solveScenario } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

{
  const example = solveScenario({
    cost: WORKED_EXAMPLE.inputs.cost,
    marginPercent: WORKED_EXAMPLE.inputs.marginPercent,
    markupPercent: null,
    revenue: null,
    profit: null,
    driver: WORKED_EXAMPLE.inputs.driver,
  });
  assert.ok(example);
  assert.equal(example.marginPercent, WORKED_EXAMPLE.outputs.marginPercent);
  assert.equal(example.markupPercent, WORKED_EXAMPLE.outputs.markupPercent);
  assert.equal(example.revenue, WORKED_EXAMPLE.outputs.revenue);
  assert.equal(example.profit, WORKED_EXAMPLE.outputs.profit);
}

console.log('margin-and-markup calculation.test.ts: ok');
