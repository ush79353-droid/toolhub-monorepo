import assert from 'node:assert/strict';
import {
  buildBreakdown,
  calculateBeachPriceIndex,
  calculateBudget,
  calculateVacationCost,
  formatMoney,
  percentageDifference,
  priceDifference,
  roundMoney,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateBeachPriceIndex } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

const sample = {
  sunscreen: 12,
  water: 2.5,
  beer: 5,
  iceCream: 4,
  lunch: 18,
  facilityFee: 8,
};

assert.equal(calculateBeachPriceIndex(sample), 49.5);
assert.equal(roundMoney(49.5, 'USD'), 49.5);

{
  const rows = buildBreakdown(sample, 'USD');
  assert.equal(rows.length, 6);
  const lunch = rows.find((r) => r.category === 'lunch')!;
  assert.equal(lunch.amount, 18);
  assert.ok(Math.abs((lunch.percentage ?? 0) - 36.36) < 0.01);
}

assert.equal(calculateBeachPriceIndex({ ...sample, beer: 0 }), 44.5);
assert.throws(() =>
  calculateBeachPriceIndex({ ...sample, sunscreen: -1 })
);

assert.equal(priceDifference(49.5, 65), -15.5);
assert.ok(Math.abs((percentageDifference(49.5, 65) ?? 0) - ((49.5 - 65) / 65) * 100) < 1e-9);
assert.equal(percentageDifference(10, 0), null);

{
  const v = calculateVacationCost(
    [
      { category: 'sunscreen', label: 'Sunscreen', unitPrice: 12, quantity: 1 },
      { category: 'water', label: 'Water', unitPrice: 2.5, quantity: 12 },
      { category: 'beer', label: 'Beer', unitPrice: 5, quantity: 6 },
      { category: 'iceCream', label: 'Ice cream', unitPrice: 4, quantity: 4 },
      { category: 'lunch', label: 'Lunch', unitPrice: 18, quantity: 6 },
      {
        category: 'facilityFee',
        label: 'Facility fee',
        unitPrice: 8,
        quantity: 6,
      },
    ],
    0,
    3,
    'USD'
  );
  assert.equal(v.vacationTotal, 244);
}

{
  const b = calculateBudget(500, 244, 3, 'USD');
  assert.equal(b.remaining, 256);
  assert.equal(b.utilizationPercent, 48.8);
}

{
  const { result, errors } = evaluateBeachPriceIndex(createEmptyInput());
  assert.equal(errors.form, undefined);
  assert.ok(result);
  assert.equal(result!.complete, true);
  assert.equal(result!.total, 49.5);
}

{
  const input = createEmptyInput();
  input.beer = '';
  const { result } = evaluateBeachPriceIndex(input);
  assert.ok(result);
  assert.equal(result!.complete, false);
  assert.equal(result!.filledCount, 5);
  assert.equal(result!.total, 44.5);
}

{
  const input = createEmptyInput();
  input.sunscreen = '-2';
  const { result, errors } = evaluateBeachPriceIndex(input);
  assert.ok(errors.sunscreen);
  assert.equal(result, null);
}

{
  const input = createEmptyInput();
  input.vacationOpen = true;
  input.budgetOpen = true;
  const { result } = evaluateBeachPriceIndex(input);
  assert.ok(result?.vacation);
  assert.equal(result!.vacation!.vacationTotal, 244);
  assert.equal(result!.budget!.remaining, 256);
}

{
  const prices = {
    sunscreen: WORKED_EXAMPLE.inputs.sunscreen,
    water: WORKED_EXAMPLE.inputs.water,
    beer: WORKED_EXAMPLE.inputs.beer,
    iceCream: WORKED_EXAMPLE.inputs.iceCream,
    lunch: WORKED_EXAMPLE.inputs.lunch,
    facilityFee: WORKED_EXAMPLE.inputs.facilityFee,
  };
  const total = calculateBeachPriceIndex(prices);
  assert.ok(Math.abs(total - WORKED_EXAMPLE.outputs.total) < 1e-6);
  assert.equal(
    formatMoney(total, WORKED_EXAMPLE.inputs.currency),
    WORKED_EXAMPLE.outputs.display,
  );
}

console.log('beach-price-index calculation.test.ts: ok');
