import assert from 'node:assert/strict';
import { calculateDebtSnowball } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const example = calculateDebtSnowball({
  debts: WORKED_EXAMPLE.inputs.debts.map((d) => ({ ...d })),
  paymentIncrease: WORKED_EXAMPLE.inputs.paymentIncrease,
});
assert.ok(example);
assert.equal(example.totalDebt, WORKED_EXAMPLE.outputs.totalDebt);
assert.equal(
  example.totalCurrentMonthlyPayment,
  WORKED_EXAMPLE.outputs.totalCurrentMonthlyPayment,
);
assert.equal(example.newMonthlyPayment, WORKED_EXAMPLE.outputs.newMonthlyPayment);

const minRow = example.rows.find((r) => r.method === 'min');
assert.ok(minRow?.ok);
assert.equal(minRow.payoffMonths, WORKED_EXAMPLE.outputs.minPayoffMonths);
assert.ok(Math.abs(minRow.totalInterest - WORKED_EXAMPLE.outputs.minTotalInterest) < 1e-6);

const snowballRow = example.rows.find((r) => r.method === 'snowball');
assert.ok(snowballRow?.ok);
assert.equal(snowballRow.payoffMonths, WORKED_EXAMPLE.outputs.snowballPayoffMonths);
assert.ok(
  Math.abs(snowballRow.totalInterest - WORKED_EXAMPLE.outputs.snowballTotalInterest) < 1e-6,
);

console.log('debt-snowball calculation.test.ts: ok');
