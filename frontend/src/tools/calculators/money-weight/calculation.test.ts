/**
 * Self-check for money weight formulas.
 * Run: npx tsx --test src/tools/calculators/money-weight/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  BILL_100,
  BILL_20,
  DIME,
  NICKEL,
  PENNY_ZINC,
  QUARTER,
} from './denominations';
import {
  calculatePiecesFromAmount,
  calculateWeightGrams,
  compareDenominationWeights,
  computeFromAmount,
  computeFromDenominations,
  computeFromWeight,
  convertWeightUnits,
  estimatePiecesFromWeight,
  formatMoneyCents,
} from './calculation';
import { createEmptyInput, emptyQuantities } from './types';
import { evaluateMoneyWeight, validateMoneyWeightInputs } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function nearly(a: number, b: number, eps = 1e-9): void {
  assert.ok(Math.abs(a - b) <= eps, `${a} ≉ ${b}`);
}

// Test 1 — 100 zinc pennies = 250 g
nearly(calculateWeightGrams(100, PENNY_ZINC.weightGrams), 250);

// Test 2 — 100 nickels = 500 g
nearly(calculateWeightGrams(100, NICKEL.weightGrams), 500);

// Test 3 — 100 quarters = 567 g
nearly(calculateWeightGrams(100, QUARTER.weightGrams), 567);

// Test 4 — mixed coins
{
  const q = emptyQuantities();
  q.penny = '100';
  q.nickel = '50';
  q.dime = '40';
  q.quarter = '20';
  const r = computeFromDenominations(q, 'zinc');
  nearly(r.totalWeightGrams, 704.12);
  assert.equal(r.totalValueCents, 1250);
  assert.equal(formatMoneyCents(r.totalValueCents), '$12.50');
}

// Test 5 — 100 × $100 bills
{
  const q = emptyQuantities();
  q['bill-100'] = '100';
  const r = computeFromDenominations(q, 'zinc');
  assert.equal(r.totalValueCents, 1_000_000);
  nearly(r.totalWeightGrams, 100);
  assert.equal(r.banknoteWeightApproximate, true);
}

// Test 6 — $1M in $100 bills → 10 kg
{
  const r = computeFromAmount(100_000_000, 'bill-100', 'exact');
  assert.equal(r.pieces, 10_000);
  nearly(r.totalWeightGrams, 10_000);
}

// Test 7 — $1B in $100 bills → 10,000 kg
{
  const r = computeFromAmount(100_000_000_000, 'bill-100', 'exact');
  assert.equal(r.pieces, 10_000_000);
  nearly(r.totalWeightGrams, 10_000_000);
}

// Test 8 — $1000 in $20 → 50
{
  const fit = calculatePiecesFromAmount(100_000, BILL_20, 'exact');
  assert.equal(fit.pieces, 50);
  assert.equal(fit.exactFit, true);
  const r = computeFromAmount(100_000, 'bill-20', 'exact');
  nearly(r.totalWeightGrams, 50);
}

// Test 9 — 500 g zinc pennies → 200 / $2
{
  const est = estimatePiecesFromWeight(500, PENNY_ZINC);
  assert.equal(est.pieces, 200);
  assert.equal(est.estimatedValueCents, 200);
  const r = computeFromWeight(500, 'penny-zinc');
  assert.equal(r.totalValueCents, 200);
}

// Test 10 — unit conversion 1000 g → 1 kg
nearly(convertWeightUnits(1000, 'g', 'kg'), 1);

// Test 11 — negative quantity
{
  const input = createEmptyInput();
  input.quantities.penny = '-5';
  assert.equal(validateMoneyWeightInputs(input).ok, false);
}

// Test 12 — decimal quantity
{
  const input = createEmptyInput();
  input.quantities.quarter = '2.5';
  assert.equal(validateMoneyWeightInputs(input).ok, false);
}

// Test 13 — invalid denomination
{
  const input = createEmptyInput();
  input.mode = 'fromAmount';
  input.amountDenomId = 'unknown';
  assert.equal(validateMoneyWeightInputs(input).ok, false);
}

// Test 14 — zero
{
  const r = computeFromDenominations(emptyQuantities(), 'zinc');
  nearly(r.totalWeightGrams, 0);
  assert.equal(r.totalValueCents, 0);
}

// Test 15 — mixed bills + coins
{
  const q = emptyQuantities();
  q.penny = '100';
  q['bill-1'] = '10';
  const r = computeFromDenominations(q, 'zinc');
  nearly(r.coinWeightGrams, 250);
  nearly(r.banknoteWeightGrams, 10);
  nearly(r.totalWeightGrams, 260);
  assert.equal(r.totalValueCents, 1100);
}

// Test 16 — large amount safe
{
  const r = computeFromAmount(100_000_000_000, 'bill-100', 'exact');
  assert.ok(Number.isSafeInteger(r.pieces!));
  assert.ok(Number.isFinite(r.totalWeightGrams));
}

// Test 17 — reverse discrepancy
{
  const est = estimatePiecesFromWeight(501, PENNY_ZINC);
  assert.equal(est.pieces, 200);
  nearly(est.weightDiscrepancyGrams, 1);
}

// Test 18 — compare $10,000
{
  const c = compareDenominationWeights(1_000_000, [
    'bill-1',
    'bill-10',
    'bill-20',
    'bill-50',
    'bill-100',
  ]);
  assert.equal(c!.rows.find((r) => r.id === 'bill-100')?.pieces, 100);
  nearly(c!.rows.find((r) => r.id === 'bill-100')!.weightGrams!, 100);
  assert.equal(c!.lightestId, 'bill-100');
}

// Dime check in mixed
nearly(calculateWeightGrams(40, DIME.weightGrams), 90.72);

// evaluate fixture
{
  const input = createEmptyInput();
  input.quantities.penny = '100';
  const { result, errors } = evaluateMoneyWeight(input);
  assert.equal(Object.keys(errors).length, 0);
  assert.ok(result);
  nearly(result!.totalWeightGrams, 250);
}

// Bill 100 value
assert.equal(BILL_100.valueCents, 10000);

{
  const example = calculateWeightGrams(
    WORKED_EXAMPLE.inputs.quantity,
    WORKED_EXAMPLE.inputs.weightPerPieceGrams,
  );
  assert.equal(example, WORKED_EXAMPLE.outputs.weightGrams);
}

console.log('money-weight calculation.test.ts: ok');
