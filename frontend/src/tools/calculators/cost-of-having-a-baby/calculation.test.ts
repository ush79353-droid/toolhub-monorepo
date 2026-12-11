import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateBabyCost,
  normalizeLineToCurrency,
  parseExpenseAmount,
} from './calculation';
import { createBlankInput, createEmptyInput, EXPENSE_CATEGORIES } from './types';
import { evaluateBabyCost } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

const USD_RATES = { USD: 1, EUR: 0.9, GBP: 0.8 };

function setAmount(
  expenses: ReturnType<typeof createEmptyInput>['expenses'],
  id: string,
  amount: string,
  currency: 'USD' | 'EUR' = 'USD'
) {
  expenses[id] = { amount, currency };
}

describe('cost-of-having-a-baby', () => {
  it('all zero totals', () => {
    const input = createEmptyInput();
    const { result, error } = calculateBabyCost({
      childrenCount: 1,
      expenses: input.expenses,
      displayCurrency: 'USD',
      rates: USD_RATES,
      ratesAvailable: true,
    });
    assert.equal(error, null);
    assert.ok(result);
    assert.equal(result!.grandTotal, 0);
  });

  it('sums category example 500+250+100+600+50', () => {
    const input = createEmptyInput();
    setAmount(input.expenses, 'cot-mattress', '500');
    setAmount(input.expenses, 'nursing-bras', '250');
    setAmount(input.expenses, 'bathtub', '100');
    setAmount(input.expenses, 'car-seats', '600');
    setAmount(input.expenses, 'pacifier', '50');
    const { result } = calculateBabyCost({
      childrenCount: 1,
      expenses: input.expenses,
      displayCurrency: 'USD',
      rates: USD_RATES,
      ratesAvailable: true,
    });
    assert.equal(result!.nurseryTotal, 500);
    assert.equal(result!.feedingTotal, 250);
    assert.equal(result!.bathTotal, 100);
    assert.equal(result!.transportationTotal, 600);
    assert.equal(result!.otherTotal, 50);
    assert.equal(result!.grandTotal, 1500);
  });

  it('child count does not multiply', () => {
    const input = createEmptyInput();
    setAmount(input.expenses, 'stroller', '200');
    const one = calculateBabyCost({
      childrenCount: 1,
      expenses: input.expenses,
      displayCurrency: 'USD',
      rates: USD_RATES,
      ratesAvailable: true,
    }).result!;
    const three = calculateBabyCost({
      childrenCount: 3,
      expenses: input.expenses,
      displayCurrency: 'USD',
      rates: USD_RATES,
      ratesAvailable: true,
    }).result!;
    assert.equal(one.grandTotal, three.grandTotal);
    assert.equal(one.grandTotal, 200);
  });

  it('converts EUR line into USD display', () => {
    const input = createEmptyInput();
    setAmount(input.expenses, 'stroller', '90', 'EUR');
    // 90 EUR → USD: 90 * 1 / 0.9 = 100
    const { result } = calculateBabyCost({
      childrenCount: 1,
      expenses: input.expenses,
      displayCurrency: 'USD',
      rates: USD_RATES,
      ratesAvailable: true,
    });
    assert.equal(result!.transportationTotal, 100);
    assert.equal(result!.grandTotal, 100);
  });

  it('normalizeLineToCurrency same currency', () => {
    const r = normalizeLineToCurrency({
      amount: 12.345,
      from: 'USD',
      to: 'USD',
      rates: USD_RATES,
    });
    assert.equal(r.ok, true);
    if (r.ok) assert.equal(r.amount, 12.35);
  });

  it('breakdown percentages', () => {
    const input = createEmptyInput();
    setAmount(input.expenses, 'cot-mattress', '75');
    setAmount(input.expenses, 'pacifier', '25');
    const { result } = calculateBabyCost({
      childrenCount: 1,
      expenses: input.expenses,
      displayCurrency: 'USD',
      rates: USD_RATES,
      ratesAvailable: true,
    });
    const nursery = result!.breakdown.find((b) => b.id === 'nursery')!;
    const other = result!.breakdown.find((b) => b.id === 'other')!;
    assert.equal(nursery.percent, 75);
    assert.equal(other.percent, 25);
  });

  it('rejects negatives in evaluation', () => {
    const input = createEmptyInput();
    setAmount(input.expenses, 'stroller', '-1');
    const ev = evaluateBabyCost(input, USD_RATES, true);
    assert.equal(ev.result, null);
    assert.ok(ev.errors.stroller);
  });

  it('parseExpenseAmount', () => {
    assert.equal(parseExpenseAmount(''), 0);
    assert.equal(parseExpenseAmount('12.5'), 12.5);
    assert.equal(parseExpenseAmount('abc'), null);
  });

  it('catalog covers five categories', () => {
    assert.equal(EXPENSE_CATEGORIES.length, 5);
    const ids = EXPENSE_CATEGORIES.flatMap((c) => c.fields.map((f) => f.id));
    assert.ok(ids.includes('milk-feeding-equipment'));
    assert.equal(new Set(ids).size, ids.length);
  });

  it('blank evaluation fails empty numeric? empty is zero', () => {
    // blank amounts '' parse as 0
    const blank = createBlankInput();
    const ev = evaluateBabyCost(blank, USD_RATES, true);
    assert.ok(ev.result);
    assert.equal(ev.result!.grandTotal, 0);
  });

  it('worked example locked outputs', () => {
    const input = createEmptyInput();
    for (const [id, line] of Object.entries(WORKED_EXAMPLE.inputs.expenses)) {
      input.expenses[id] = { amount: line.amount, currency: line.currency };
    }
    const { result, error } = calculateBabyCost({
      childrenCount: WORKED_EXAMPLE.inputs.childrenCount,
      expenses: input.expenses,
      displayCurrency: WORKED_EXAMPLE.inputs.displayCurrency,
      rates: WORKED_EXAMPLE.inputs.rates,
      ratesAvailable: WORKED_EXAMPLE.inputs.ratesAvailable,
    });
    assert.equal(error, null);
    assert.ok(result);
    assert.equal(result!.nurseryTotal, WORKED_EXAMPLE.outputs.nurseryTotal);
    assert.equal(result!.feedingTotal, WORKED_EXAMPLE.outputs.feedingTotal);
    assert.equal(result!.bathTotal, WORKED_EXAMPLE.outputs.bathTotal);
    assert.equal(result!.transportationTotal, WORKED_EXAMPLE.outputs.transportationTotal);
    assert.equal(result!.otherTotal, WORKED_EXAMPLE.outputs.otherTotal);
    assert.equal(result!.grandTotal, WORKED_EXAMPLE.outputs.grandTotal);
  });
});
