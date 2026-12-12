/**
 * Self-check for unit price formulas.
 * Run: npx tsx --test src/tools/calculators/unit-price/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  applyDiscount,
  applyTax,
  compareProducts,
  priceAtReference,
  toBase,
  unitPrice,
  volumeToL,
  weightToKg,
} from './calculation';
import { evaluateUnitPrice, validateUnitPriceInputs } from './validation';
import { createEmptyInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

// Test 1 — Basic unit price 750 / 1.5 kg = 500
assert.equal(unitPrice(750, 1.5), 500);

// Test 2 — Weight comparison A 500/1kg vs B 690/1.5kg
{
  const a = unitPrice(500, weightToKg(1, 'kg'));
  const b = unitPrice(690, weightToKg(1500, 'g'));
  assert.equal(a, 500);
  assert.equal(b, 460);
  const cmp = compareProducts(
    {
      name: 'A',
      quantityBase: 1,
      packages: 1,
      totalQuantityBase: 1,
      listPrice: 500,
      afterDiscount: 500,
      afterTax: 500,
      effectiveCost: 500,
      unitPriceBase: a,
      pricePerReference: a,
    },
    {
      name: 'B',
      quantityBase: 1.5,
      packages: 1,
      totalQuantityBase: 1.5,
      listPrice: 690,
      afterDiscount: 690,
      afterTax: 690,
      effectiveCost: 690,
      unitPriceBase: b,
      pricePerReference: b,
    }
  );
  assert.equal(cmp.cheaper, 'B');
  assert.equal(cmp.absoluteDiff, 40);
  // Test 3 — 8%
  assert.ok(Math.abs(cmp.percentSavings - 8) < 1e-9);
  // Test 4 — savings on 5 kg
  assert.equal(cmp.absoluteDiff * 5, 200);
}

// Test 5 — Bulk 12 × 330 mL @ 1800
{
  const totalL = volumeToL(330, 'ml') * 12;
  assert.ok(Math.abs(totalL - 3.96) < 1e-12);
  const perL = unitPrice(1800, totalL);
  assert.ok(Math.abs(perL - 1800 / 3.96) < 1e-9);
  assert.ok(Math.abs(perL - 454.545454545) < 0.01);
}

// Test 6 — Discount 20%
{
  const { afterDiscount } = applyDiscount(1000, 'percent', 20, 0, 1, 1, 1);
  assert.equal(afterDiscount, 800);
}

// Test 7 — Tax excluded 10%
assert.equal(applyTax(1000, 'excluded', 10), 1100);

// Test 8 — Invalid quantity
{
  const input = createEmptyInput();
  input.optionA.quantity = '0';
  const { ok, errors } = validateUnitPriceInputs(input);
  assert.equal(ok, false);
  assert.ok(errors['optionA.quantity']);
}

// Test 9 — Incompatible units blocked by kind switching + unit allowlist
{
  const input = createEmptyInput();
  input.kind = 'weight';
  // Force B to a volume unit string while kind is weight
  (input.optionB as { unit: string }).unit = 'l';
  const { ok, errors } = validateUnitPriceInputs(input);
  assert.equal(ok, false);
  assert.ok(errors.form);
}

// Test 10 — 1 kg = 1000 g
assert.equal(toBase(1, 'kg', 'weight'), toBase(1000, 'g', 'weight'));

// Test 11 — Same unit price tie
{
  const cmp = compareProducts(
    {
      name: 'A',
      quantityBase: 1,
      packages: 1,
      totalQuantityBase: 1,
      listPrice: 100,
      afterDiscount: 100,
      afterTax: 100,
      effectiveCost: 100,
      unitPriceBase: 50,
      pricePerReference: 50,
    },
    {
      name: 'B',
      quantityBase: 2,
      packages: 1,
      totalQuantityBase: 2,
      listPrice: 100,
      afterDiscount: 100,
      afterTax: 100,
      effectiveCost: 100,
      unitPriceBase: 50,
      pricePerReference: 50,
    }
  );
  assert.equal(cmp.cheaper, 'tie');
}

// Default example evaluation
{
  const { result, errors } = evaluateUnitPrice(createEmptyInput());
  assert.equal(Object.keys(errors).length, 0);
  assert.ok(result);
  assert.equal(result!.cheaper, 'B');
  assert.ok(Math.abs(result!.optionA.pricePerReference - 500) < 1e-6);
  assert.ok(Math.abs(result!.optionB.pricePerReference - 460) < 1e-6);
}

// Reference 100 g
assert.equal(priceAtReference(240, 0.6, 0.1), 40);

{
  const { result } = evaluateUnitPrice(createEmptyInput());
  assert.ok(result);
  assert.equal(result!.cheaper, WORKED_EXAMPLE.outputs.cheaper);
  assert.ok(
    Math.abs(result!.optionA.pricePerReference - WORKED_EXAMPLE.outputs.pricePerReferenceA) <
      1e-6,
  );
  assert.ok(
    Math.abs(result!.optionB.pricePerReference - WORKED_EXAMPLE.outputs.pricePerReferenceB) <
      1e-6,
  );
  assert.equal(result!.absoluteDiff, WORKED_EXAMPLE.outputs.absoluteDiff);
  assert.ok(
    Math.abs(result!.percentSavings - WORKED_EXAMPLE.outputs.percentSavings) < 1e-6,
  );
}

console.log('unit-price calculation.test.ts: ok');
