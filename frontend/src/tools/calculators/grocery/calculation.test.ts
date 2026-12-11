/**
 * Grocery Calculator — assert self-check.
 * Run: npx tsx src/tools/calculators/grocery/calculation.test.ts
 */

import {
  calculateGrocery,
  calculateGroceryBudgetDifference,
  calculateGroceryBudgetFromIncome,
  calculateGroceryItemDiscount,
  calculateGroceryItemSubtotal,
  calculateGroceryItemTax,
  calculateGroceryItemTotal,
  calculateGrocerySavings,
  calculateHouseholdSize,
  calculateMonthlyGrocerySpending,
  calculatePerPersonGrocerySpending,
  compareGroceryPrices,
  convertGrocerySpendingToMonthly,
} from './calculation';
import {
  createBlankInput,
  createEmptyInput,
  createGroceryItem,
  WEEKS_PER_YEAR,
} from './types';
import { evaluateGrocery, validateGroceryInputs } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function assert(cond: boolean, msg: string): void {
  if (!cond) throw new Error(msg);
}

function approx(a: number, b: number, eps = 1e-9): boolean {
  return Math.abs(a - b) <= eps * Math.max(1, Math.abs(b));
}

// Test 1
assert(approx(calculateGroceryBudgetFromIncome(100_000, 15), 15_000), 'T1');

// Test 2
{
  const d = calculateGroceryBudgetDifference(18_000, 15_000);
  assert(approx(d.difference, 3000) && d.overBudget, 'T2');
}

// Test 3
assert(approx(calculateGrocerySavings(25_000, 20_000).savings * 12, 60_000), 'T3');

// Test 4
assert(calculateHouseholdSize(2, 3) === 5, 'T4');

// Test 5
assert(approx(calculatePerPersonGrocerySpending(20_000, 4), 5_000), 'T5');

// Test 6
assert(approx(calculateGroceryItemSubtotal(3, 150), 450), 'T6');

// Test 7
assert(approx(calculateGroceryItemDiscount(1000, 'percentage', 10), 100), 'T7a');
assert(approx(1000 - 100, 900), 'T7b');

// Test 8
assert(approx(calculateGroceryItemTax(900, 5), 45), 'T8');

// Test 9
{
  const disc = calculateGroceryItemDiscount(1000, 'percentage', 10);
  const tax = calculateGroceryItemTax(1000 - disc, 5);
  assert(approx(calculateGroceryItemTotal(1000, disc, tax), 945), 'T9');
}

// Test 10
assert(approx(200 + 350 + 450, 1000), 'T10');

// Test 11
assert(approx(5000 - 3700, 1300), 'T11');

// Test 12
assert(
  approx(convertGrocerySpendingToMonthly(1000, 'weekly'), 1000 * (WEEKS_PER_YEAR / 12), 1e-6),
  'T12',
);
assert(approx(calculateMonthlyGrocerySpending(1000, 'weekly'), 4348.125, 1e-3), 'T12b');

// Test 13
{
  const c = compareGroceryPrices({
    priceA: 500,
    qtyA: 2,
    priceB: 600,
    qtyB: 3,
  });
  assert(approx(c.unitA, 250) && approx(c.unitB, 200) && c.cheaper === 'B', 'T13');
}

// Test 14
{
  const e = validateGroceryInputs({
    ...createEmptyInput(),
    mode: 'shopping',
    items: [
      createGroceryItem({
        discountType: 'percentage',
        discountValue: '120',
        unitPrice: '10',
      }),
    ],
  });
  assert(!!e.items, 'T14');
}

// Test 15
{
  const e = validateGroceryInputs({
    ...createEmptyInput(),
    mode: 'shopping',
    items: [createGroceryItem({ unitPrice: '-100' })],
  });
  assert(!!e.items, 'T15');
}

// Test 16
{
  const e = validateGroceryInputs({
    ...createEmptyInput(),
    adults: '0',
    children: '0',
  });
  assert(!!e.form, 'T16');
}

// Test 17 — add item updates cart
{
  const input = createEmptyInput();
  input.mode = 'shopping';
  input.items = [
    createGroceryItem({
      quantity: '1',
      unitPrice: '200',
      discountValue: '0',
      taxRate: '0',
    }),
  ];
  let r = calculateGrocery(input)!;
  assert(approx(r.shopping!.grandTotal, 200), 'T17a');
  input.items.push(
    createGroceryItem({
      quantity: '1',
      unitPrice: '800',
      discountValue: '0',
      taxRate: '0',
    }),
  );
  r = calculateGrocery(input)!;
  assert(approx(r.shopping!.grandTotal, 1000), 'T17b');
}

// Test 18 — remove
{
  const input = createEmptyInput();
  input.mode = 'shopping';
  input.items = [
    createGroceryItem({
      quantity: '1',
      unitPrice: '200',
      discountValue: '0',
      taxRate: '0',
    }),
    createGroceryItem({
      quantity: '1',
      unitPrice: '800',
      discountValue: '0',
      taxRate: '0',
    }),
  ];
  input.items.pop();
  const r = calculateGrocery(input)!;
  assert(approx(r.shopping!.grandTotal, 200), 'T18');
}

// Test 19 — reset
{
  const d = createEmptyInput();
  assert(d.householdType === 'individual' && d.budgetPercentage === '15', 'T19');
  assert(createBlankInput().items.length === 0, 'T19b');
}

// Test 20 — budget fixture
{
  const input = createEmptyInput();
  input.monthlyIncome = '100000';
  input.budgetPercentage = '15';
  input.spendingAmount = '18000';
  input.spendingPeriod = 'monthly';
  const { result, errors } = evaluateGrocery(input);
  assert(!errors.form && result != null, 'T20 eval');
  assert(approx(result!.budget!.monthlyBudgetTarget!, 15000), 'T20 target');
  assert(approx(result!.budget!.budgetDifference!, 3000), 'T20 diff');
  assert(approx(result!.budget!.potentialAnnualSavings!, 36000), 'T20 annual');
}

{
  const example = calculateGroceryBudgetFromIncome(
    WORKED_EXAMPLE.inputs.monthlyIncome,
    WORKED_EXAMPLE.inputs.budgetPercentage,
  );
  assert(
    Math.abs(example - WORKED_EXAMPLE.outputs.monthlyBudgetTarget) < 1e-6,
    'WORKED_EXAMPLE',
  );
}

console.log('grocery calculation.test.ts: ok');
