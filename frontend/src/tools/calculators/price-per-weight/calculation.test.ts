import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildPricePerWeightResult,
  calculateOption,
  calculatePricePerWeight,
  convertGramsToWeight,
  convertWeightToGrams,
  roundN,
  toBase,
} from './calculation';
import { createBlankInput, createEmptyInput, G_PER } from './types';
import { evaluatePricePerWeight } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('price-per-weight-calculator', () => {
  it('weight fixtures', () => {
    assert.equal(calculatePricePerWeight(400, 10), 40);
    assert.equal(calculatePricePerWeight(1200, 2), 600);
    assert.ok(Math.abs(calculatePricePerWeight(8.4, 10) - 0.84) < 1e-12);
    assert.equal(calculatePricePerWeight(5, 16), 0.3125);
    assert.equal(calculatePricePerWeight(1000, 1000), 1);
  });

  it('weight conversions to grams', () => {
    assert.equal(convertWeightToGrams(1, 'g'), 1);
    assert.equal(convertWeightToGrams(1, 'kg'), 1000);
    assert.equal(convertWeightToGrams(1, 'mg'), 0.001);
    assert.equal(convertWeightToGrams(1, 'lb'), G_PER.lb);
    assert.equal(convertWeightToGrams(1, 'oz'), G_PER.oz);
    assert.equal(convertWeightToGrams(1, 't'), 1_000_000);
    assert.equal(convertWeightToGrams(1, 'short_ton'), G_PER.short_ton);
    assert.equal(convertGramsToWeight(1000, 'kg'), 1);
    assert.equal(toBase(1, 'g', 'weight'), 1);
  });

  it('required comparison: A PKR 1/g vs B PKR 1.20/g', () => {
    const a = calculateOption(1, 'kg', 1000, 'PKR', 'weight')!;
    const b = calculateOption(500, 'g', 600, 'PKR', 'weight')!;
    assert.equal(a.quantityBase, 1000);
    assert.equal(a.pricePerBase, 1);
    assert.equal(b.pricePerBase, 1.2);
    assert.equal(a.pricePerWeight, 1000);
    assert.equal(b.pricePerWeight, 1.2);
    const built = buildPricePerWeightResult(a, b, 'weight');
    assert.ok(!('error' in built));
    if ('error' in built) return;
    assert.equal(built.cheaperOption, 'A');
    assert.ok(Math.abs(built.savingsPerBase - 0.2) < 1e-12);
    assert.ok(built.savingsPercentage != null);
    assert.equal(roundN(built.savingsPercentage!, 2), 20);
  });

  it('equal prices', () => {
    const a = calculateOption(10, 'g', 400, 'PKR', 'weight')!;
    const b = calculateOption(5, 'g', 200, 'PKR', 'weight')!;
    const built = buildPricePerWeightResult(a, b, 'weight');
    assert.ok(!('error' in built));
    if ('error' in built) return;
    assert.equal(built.cheaperOption, 'equal');
  });

  it('currency mismatch blocks comparison', () => {
    const a = calculateOption(10, 'g', 400, 'PKR', 'weight')!;
    const b = calculateOption(10, 'g', 400, 'USD', 'weight')!;
    const built = buildPricePerWeightResult(a, b, 'weight');
    assert.ok('error' in built);
  });

  it('defaults evaluate to PKR comparison example', () => {
    const { result, optionA, optionB, errors } = evaluatePricePerWeight(
      createEmptyInput()
    );
    assert.equal(Object.keys(errors).length, 0);
    assert.ok(result);
    assert.equal(result!.kind, 'weight');
    assert.equal(result!.cheaperOption, 'A');
    assert.equal(optionA!.pricePerBase, 1);
    assert.equal(optionB!.pricePerBase, 1.2);
    assert.ok(Math.abs(result!.savingsPerBase - 0.2) < 1e-12);
  });

  it('blank input has no result', () => {
    const { result, optionA, optionB } = evaluatePricePerWeight(
      createBlankInput()
    );
    assert.equal(result, null);
    assert.equal(optionA, null);
    assert.equal(optionB, null);
  });

  it('rejects zero weight', () => {
    const { errors, optionA } = evaluatePricePerWeight({
      kind: 'weight',
      optionA: { quantity: '0', unit: 'g', cost: '10', currency: 'PKR' },
      optionB: { quantity: '', unit: 'g', cost: '', currency: 'PKR' },
    });
    assert.equal(optionA, null);
    assert.ok(errors['optionA.quantity']);
  });

  it('FAQ gold example', () => {
    assert.ok(Math.abs(calculatePricePerWeight(250, 3) - 250 / 3) < 1e-12);
  });

  it('volume and item modes still work', () => {
    const vol = calculateOption(128, 'us_floz', 3.5, 'USD', 'volume')!;
    assert.ok(Math.abs(vol.pricePerWeight - 3.5 / 128) < 1e-12);
    const item = calculateOption(12, 'item', 48, 'USD', 'item')!;
    assert.equal(item.pricePerWeight, 4);
  });
});

{
  const a = calculateOption(
    WORKED_EXAMPLE.inputs.optionA.quantity,
    WORKED_EXAMPLE.inputs.optionA.unit,
    WORKED_EXAMPLE.inputs.optionA.cost,
    WORKED_EXAMPLE.inputs.optionA.currency,
    WORKED_EXAMPLE.kind,
  );
  const b = calculateOption(
    WORKED_EXAMPLE.inputs.optionB.quantity,
    WORKED_EXAMPLE.inputs.optionB.unit,
    WORKED_EXAMPLE.inputs.optionB.cost,
    WORKED_EXAMPLE.inputs.optionB.currency,
    WORKED_EXAMPLE.kind,
  );
  assert.ok(a && b);
  assert.equal(a!.pricePerBase, WORKED_EXAMPLE.outputs.pricePerBaseA);
  assert.equal(b!.pricePerBase, WORKED_EXAMPLE.outputs.pricePerBaseB);
  const built = buildPricePerWeightResult(a!, b!, WORKED_EXAMPLE.kind);
  assert.ok(!('error' in built));
  if (!('error' in built)) {
    assert.equal(built.cheaperOption, WORKED_EXAMPLE.outputs.cheaperOption);
    assert.ok(
      Math.abs(
        built.savingsPerBase - WORKED_EXAMPLE.outputs.savingsPerBase,
      ) < 1e-6,
    );
    assert.ok(built.savingsPercentage != null);
    assert.ok(
      Math.abs(
        built.savingsPercentage! - WORKED_EXAMPLE.outputs.savingsPercentage,
      ) < 1e-6,
    );
  }
}
