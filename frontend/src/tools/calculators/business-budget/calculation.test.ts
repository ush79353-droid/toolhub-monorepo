import assert from 'node:assert/strict';
import { calculateBusinessBudget, toMonthly } from './calculation';
import { createDefaultInput, type BusinessBudgetInput } from './types';
import { validateBusinessBudget } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function check(cond: unknown, msg: string): asserts cond {
  if (!cond) throw new Error(msg);
}

check(toMonthly(12, 'year') === 1, 'year → month');
check(Math.abs(toMonthly(52, 'week') - (52 * 52) / 12) < 1e-9, 'week → month');
check(Math.abs(toMonthly(1, 'day') - 365 / 12) < 1e-9, 'day → month');
check(toMonthly(100, 'month') === 100, 'month passthrough');

const zeros = createDefaultInput();
const zeroResult = calculateBusinessBudget(zeros);
check(zeroResult, 'zeros produce a result');
check(zeroResult.totalIncome === 0, 'zero income');
check(zeroResult.totalExpenses === 0, 'zero expenses');
check(zeroResult.budgetBalance === 0, 'zero balance');
check(zeroResult.initialInvestment === 0, 'zero investment');

const sample: BusinessBudgetInput = {
  ...createDefaultInput(),
  income1: { amount: 10_000, period: 'month' },
  income2: { amount: 12_000, period: 'year' }, // 1,000 / mo
  interestIncome: { amount: 600, period: 'year' }, // 50 / mo
  dividends: { amount: 100, period: 'month' },
  furniture: 5_000,
  startingInventory: 3_000,
  managerSalary: { amount: 2_000, period: 'month' },
  rent: { amount: 1_500, period: 'month' },
  utilities: { amount: 1_200, period: 'year' }, // 100 / mo
};

const result = calculateBusinessBudget(sample);
check(result, 'sample produces a result');
check(Math.abs(result.totalOperatingIncome - 11_000) < 1e-9, 'operating income');
check(Math.abs(result.totalNonOperatingIncome - 150) < 1e-9, 'non-operating income');
check(Math.abs(result.totalIncome - 11_150) < 1e-9, 'total income');
check(Math.abs(result.totalOneTimeCosts - 8_000) < 1e-9, 'one-time');
check(Math.abs(result.initialInvestment - 8_000) < 1e-9, 'initial investment mirrors one-time');
check(Math.abs(result.totalSalaries - 2_000) < 1e-9, 'salaries');
check(Math.abs(result.totalMonthlyExpenses - 1_600) < 1e-9, 'monthly expenses');
check(Math.abs(result.totalExpenses - 3_600) < 1e-9, 'expenses exclude one-time');
check(Math.abs(result.budgetBalance - 7_550) < 1e-9, 'budget balance');

const bad = validateBusinessBudget({
  ...createDefaultInput(),
  income1: { amount: -1, period: 'month' },
});
check(!bad.isValid && bad.errors.income1, 'rejects negative');

const ok = validateBusinessBudget(sample);
check(ok.isValid && ok.result, 'valid sample');

{
  const example = calculateBusinessBudget({
    ...createDefaultInput(),
    ...WORKED_EXAMPLE.inputs,
  });
  assert.ok(example);
  assert.ok(Math.abs(example.totalOperatingIncome - WORKED_EXAMPLE.outputs.totalOperatingIncome) < 1e-6);
  assert.ok(Math.abs(example.totalNonOperatingIncome - WORKED_EXAMPLE.outputs.totalNonOperatingIncome) < 1e-6);
  assert.ok(Math.abs(example.totalOneTimeCosts - WORKED_EXAMPLE.outputs.totalOneTimeCosts) < 1e-6);
  assert.ok(Math.abs(example.totalSalaries - WORKED_EXAMPLE.outputs.totalSalaries) < 1e-6);
  assert.ok(Math.abs(example.totalMonthlyExpenses - WORKED_EXAMPLE.outputs.totalMonthlyExpenses) < 1e-6);
  assert.ok(Math.abs(example.initialInvestment - WORKED_EXAMPLE.outputs.initialInvestment) < 1e-6);
  assert.ok(Math.abs(example.totalIncome - WORKED_EXAMPLE.outputs.totalIncome) < 1e-6);
  assert.ok(Math.abs(example.totalExpenses - WORKED_EXAMPLE.outputs.totalExpenses) < 1e-6);
  assert.ok(Math.abs(example.budgetBalance - WORKED_EXAMPLE.outputs.budgetBalance) < 1e-6);
  assert.equal(example.totalIncomeDisplay, WORKED_EXAMPLE.outputs.totalIncomeDisplay);
  assert.equal(example.totalExpensesDisplay, WORKED_EXAMPLE.outputs.totalExpensesDisplay);
  assert.equal(example.budgetBalanceDisplay, WORKED_EXAMPLE.outputs.budgetBalanceDisplay);
}

console.log('business-budget calculation.test.ts: ok');
