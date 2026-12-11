import assert from 'node:assert/strict';
import { calculateDebt } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const example = calculateDebt({
  debts: WORKED_EXAMPLE.inputs.debts.map((d) => ({ ...d })),
  consolidationRatePercent: WORKED_EXAMPLE.inputs.consolidationRatePercent,
  prepaidFee: WORKED_EXAMPLE.inputs.prepaidFee,
});
assert.ok(example);
assert.equal(example.totalDebt, WORKED_EXAMPLE.outputs.totalDebt);
assert.equal(example.monthlyPayment, WORKED_EXAMPLE.outputs.monthlyPayment);

const minRow = example.rows.find((r) => r.method === 'min');
assert.ok(minRow?.ok);
assert.equal(minRow.payoffMonths, WORKED_EXAMPLE.outputs.minPayoffMonths);
assert.ok(Math.abs(minRow.interest - WORKED_EXAMPLE.outputs.minInterest) < 1e-6);

const snowballRow = example.rows.find((r) => r.method === 'snowball');
assert.ok(snowballRow?.ok);
assert.equal(snowballRow.payoffMonths, WORKED_EXAMPLE.outputs.snowballPayoffMonths);
assert.ok(Math.abs(snowballRow.interest - WORKED_EXAMPLE.outputs.snowballInterest) < 1e-6);

const avalancheRow = example.rows.find((r) => r.method === 'avalanche');
assert.ok(avalancheRow?.ok);
assert.equal(avalancheRow.payoffMonths, WORKED_EXAMPLE.outputs.avalanchePayoffMonths);
assert.ok(Math.abs(avalancheRow.interest - WORKED_EXAMPLE.outputs.avalancheInterest) < 1e-6);

const consolRow = example.rows.find((r) => r.method === 'consolidation');
assert.ok(consolRow?.ok);
assert.equal(consolRow.payoffMonths, WORKED_EXAMPLE.outputs.consolidationPayoffMonths);
assert.ok(Math.abs(consolRow.interest - WORKED_EXAMPLE.outputs.consolidationInterest) < 1e-6);

console.log('debt calculation.test.ts: ok');
