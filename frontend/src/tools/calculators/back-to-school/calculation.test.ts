/**
 * Assert self-check — run: npx tsx src/tools/calculators/back-to-school/calculation.test.ts
 */

import {
  calculateBackToSchoolBudget,
  calculateBudgetUtilization,
  calculateCategoryPercentages,
  calculateCostPerStudent,
  calculateDiscountSavings,
  calculateItemSubtotal,
  calculateRemainingBudget,
  calculateSavingsRequired,
  calculateWeeklySavingsTarget,
  calculateWeeksUntilSchool,
  expandSeasonCost,
} from './calculation';
import { createEmptyInput } from './types';
import { validateBackToSchoolInputs } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function assert(cond: boolean, msg: string): void {
  if (!cond) throw new Error(msg);
}

function nearly(a: number, b: number, eps = 1e-9): boolean {
  return Math.abs(a - b) <= eps;
}

// 1–3 item math
assert(calculateItemSubtotal(2, 1000, 0) === 2000, 'qty×price');
assert(calculateItemSubtotal(1, 2000, 20) === 1600, '20% discount');
assert(calculateItemSubtotal(1, 2000, 20, 100) === 1500, 'pct + fixed');
assert(calculateItemSubtotal(1, 100, 0, 200) === 0, 'fixed clamp ≥ 0');
assert(calculateDiscountSavings(1, 2000, 20) === 400, 'discount savings');

// 4–5 category / total via fixture
const validated = validateBackToSchoolInputs(createEmptyInput());
assert(validated.isValid && validated.result != null, 'default input validates');
const r = validated.result!;
assert(nearly(r.categoryTotals.clothing, 15000), `clothing ${r.categoryTotals.clothing}`);
assert(nearly(r.categoryTotals.electronics, 8000), 'electronics');
assert(nearly(r.categoryTotals.shoes, 7000), 'shoes');
assert(nearly(r.categoryTotals.supplies, 10000), 'supplies');
assert(nearly(r.categoryTotals.miscellaneous, 5000), 'misc');
assert(nearly(r.totalCost, 45000), `total ${r.totalCost}`);

// 6–9 remaining / over / util / per student
assert(nearly(r.remainingBudget, 5000), 'remaining');
assert(r.overBudgetAmount === 0, 'not over');
assert(nearly(r.utilizationPercent!, 90), `util ${r.utilizationPercent}`);
assert(nearly(r.costPerStudent, 22500), 'per student');
assert(calculateRemainingBudget(50000, 45000) === 5000, 'remaining fn');
assert(calculateRemainingBudget(40000, 45000) === -5000, 'negative remaining');
assert(calculateBudgetUtilization(45000, 50000) === 90, 'util fn');
assert(calculateBudgetUtilization(100, 0) === null, 'util zero budget');
assert(calculateCostPerStudent(45000, 2) === 22500, 'cps fn');

// 10–11 discounts + percents
assert(r.discountSavings === 0, 'no discounts in fixture');
const pcts = calculateCategoryPercentages(r.categoryTotals, r.totalCost);
assert(nearly(pcts.clothing!, (15000 / 45000) * 100), 'clothing %');
assert(
  calculateCategoryPercentages(r.categoryTotals, 0).clothing === null,
  'zero total %',
);

// 12–14 savings
assert(nearly(r.savingsRequired, 30000), 'need 45k−15k');
assert(calculateSavingsRequired(45000, 15000) === 30000, 'savings needed');
assert(calculateSavingsRequired(10000, 15000) === 0, 'enough savings');
assert(calculateWeeksUntilSchool('2026-12-26', '2026-11-28') === 4, 'weeks');
assert(calculateWeeksUntilSchool('2026-11-28', '2026-11-28') === 0, 'same day');
assert(calculateWeeklySavingsTarget(30000, 4) === 7500, 'weekly');
assert(calculateWeeklySavingsTarget(100, 0) === null, 'zero weeks + need');
assert(calculateWeeklySavingsTarget(0, 0) === 0, 'zero weeks zero need');

// 15 purchased
assert(r.purchasedCount === 0, 'none purchased');
assert(nearly(r.remainingShoppingCost, 45000), 'all remaining');

const withPurchase = createEmptyInput();
withPurchase.items = withPurchase.items.map((it, i) =>
  i === 0 ? { ...it, purchased: true } : it,
);
const p = validateBackToSchoolInputs(withPurchase).result!;
assert(p.purchasedCount === 1, 'one purchased');
assert(nearly(p.purchasedSpending, 10000), 'uniforms 2×5000 purchased');

// recurring misc
assert(expandSeasonCost(100, 'weekly', 4) === 400, 'weekly expand');
assert(expandSeasonCost(100, 'one-time', 99) === 100, 'one-time ignores periods');

const over = calculateBackToSchoolBudget({
  plannedBudget: 10000,
  currency: 'PKR',
  numberOfStudents: 1,
  currentSavings: 0,
  schoolStartDate: null,
  items: [
    {
      id: 'a',
      name: 'Kit',
      category: 'supplies',
      quantity: 1,
      unitPrice: 12000,
      discountPercent: 0,
      fixedDiscount: 0,
      purchased: false,
      frequency: 'one-time',
      periods: 1,
    },
  ],
})!;
assert(over.budgetStatus === 'over', 'over status');
assert(nearly(over.overBudgetAmount, 2000), 'over amount');

const example = calculateBackToSchoolBudget(WORKED_EXAMPLE.inputs)!;
assert(nearly(example.totalCost, WORKED_EXAMPLE.outputs.totalCost), 'worked totalCost');
assert(nearly(example.remainingBudget, WORKED_EXAMPLE.outputs.remainingBudget), 'worked remaining');
assert(nearly(example.overBudgetAmount, WORKED_EXAMPLE.outputs.overBudgetAmount), 'worked over');
assert(nearly(example.utilizationPercent!, WORKED_EXAMPLE.outputs.utilizationPercent), 'worked util');
assert(nearly(example.costPerStudent, WORKED_EXAMPLE.outputs.costPerStudent), 'worked cps');
assert(example.budgetStatus === WORKED_EXAMPLE.outputs.budgetStatus, 'worked status');
assert(example.statusMessage === WORKED_EXAMPLE.outputs.statusMessage, 'worked statusMessage');

console.log('back-to-school calculation.test.ts: ok');
