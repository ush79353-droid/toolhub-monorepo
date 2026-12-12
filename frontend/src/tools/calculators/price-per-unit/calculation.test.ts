import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildPricePerUnitResult,
  calculateOption,
  calculatePricePerUnit,
  roundN,
  savingsInUnit,
  toBase,
} from './calculation';
import { createBlankInput, createEmptyInput, G_PER, ML_PER } from './types';
import { evaluatePricePerUnit } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('price-per-unit-calculator', () => {
  it('weight fixtures', () => {
    assert.ok(Math.abs(calculatePricePerUnit(8.4, 10) - 0.84) < 1e-12);
    assert.ok(Math.abs(calculatePricePerUnit(3.5, 5) - 0.7) < 1e-12);
    assert.equal(calculatePricePerUnit(10, 2), 5);
    assert.equal(calculatePricePerUnit(4, 1000), 0.004);
    assert.equal(calculatePricePerUnit(8, 16), 0.5);
  });

  it('volume fixtures', () => {
    assert.equal(calculatePricePerUnit(3.5, 128), 3.5 / 128);
    assert.equal(calculatePricePerUnit(4, 1), 4);
    assert.equal(calculatePricePerUnit(6, 2), 3);
  });

  it('item fixtures', () => {
    assert.equal(calculatePricePerUnit(48, 12), 4);
    assert.ok(Math.abs(calculatePricePerUnit(4.8, 18) - 4.8 / 18) < 1e-12);
    assert.equal(calculatePricePerUnit(12, 24), 0.5);
    const dozen = calculateOption(2, 'dozen', 6, 'USD', 'item')!;
    assert.equal(dozen.quantityBase, 24);
    assert.equal(dozen.pricePerBase, 0.25);
  });

  it('weight conversions to grams', () => {
    assert.equal(toBase(1, 'g', 'weight'), 1);
    assert.equal(toBase(1, 'kg', 'weight'), 1000);
    assert.equal(toBase(1, 'lb', 'weight'), G_PER.lb);
    assert.equal(toBase(1, 'oz', 'weight'), G_PER.oz);
    assert.equal(toBase(1, 'short_ton', 'weight'), G_PER.short_ton);
  });

  it('volume conversions to milliliters', () => {
    assert.equal(toBase(1, 'ml', 'volume'), 1);
    assert.equal(toBase(1, 'l', 'volume'), 1000);
    assert.equal(toBase(1, 'us_floz', 'volume'), ML_PER.us_floz);
    assert.equal(toBase(1, 'us_gal', 'volume'), ML_PER.us_gal);
  });

  it('example comparison: A $0.84/lb vs B $0.70/lb → B saves $0.14 (20%)', () => {
    const a = calculateOption(10, 'lb', 8.4, 'USD', 'weight')!;
    const b = calculateOption(5, 'lb', 3.5, 'USD', 'weight')!;
    assert.ok(Math.abs(a.pricePerUnit - 0.84) < 1e-12);
    assert.ok(Math.abs(b.pricePerUnit - 0.7) < 1e-12);
    const built = buildPricePerUnitResult(a, b, 'weight');
    assert.ok(!('error' in built));
    if ('error' in built) return;
    assert.equal(built.cheaperOption, 'B');
    const saveLb = savingsInUnit(built.savingsPerBase, 'lb', 'weight');
    assert.ok(Math.abs(saveLb - 0.14) < 1e-10);
    assert.ok(built.savingsPercentage != null);
    assert.equal(roundN(built.savingsPercentage!, 2), 20);
  });

  it('different weight units normalize for comparison', () => {
    // 1 kg at $5 → $0.005/g; 1000 g at $4 → $0.004/g → B cheaper
    const a = calculateOption(1, 'kg', 5, 'USD', 'weight')!;
    const b = calculateOption(1000, 'g', 4, 'USD', 'weight')!;
    const built = buildPricePerUnitResult(a, b, 'weight');
    assert.ok(!('error' in built));
    if ('error' in built) return;
    assert.equal(built.cheaperOption, 'B');
  });

  it('currency mismatch blocks comparison', () => {
    const a = calculateOption(10, 'lb', 8.4, 'USD', 'weight')!;
    const b = calculateOption(5, 'lb', 3.5, 'PKR', 'weight')!;
    const built = buildPricePerUnitResult(a, b, 'weight');
    assert.ok('error' in built);
  });

  it('defaults evaluate to weight comparison example', () => {
    const { result, optionA, optionB, errors } = evaluatePricePerUnit(
      createEmptyInput()
    );
    assert.equal(Object.keys(errors).length, 0);
    assert.ok(result);
    assert.equal(result!.kind, 'weight');
    assert.equal(result!.cheaperOption, 'B');
    assert.ok(Math.abs(optionA!.pricePerUnit - 0.84) < 1e-12);
    assert.ok(Math.abs(optionB!.pricePerUnit - 0.7) < 1e-12);
  });

  it('blank input has no result', () => {
    const { result, optionA, optionB } = evaluatePricePerUnit(
      createBlankInput()
    );
    assert.equal(result, null);
    assert.equal(optionA, null);
    assert.equal(optionB, null);
  });

  it('rejects zero quantity', () => {
    const { errors, optionA } = evaluatePricePerUnit({
      kind: 'weight',
      optionA: { quantity: '0', unit: 'lb', cost: '10', currency: 'USD' },
      optionB: { quantity: '', unit: 'lb', cost: '', currency: 'USD' },
    });
    assert.equal(optionA, null);
    assert.ok(errors['optionA.quantity']);
  });

  it('length and area modes', () => {
    const len = calculateOption(10, 'ft', 50, 'USD', 'length')!;
    assert.equal(len.pricePerUnit, 5);
    const area = calculateOption(100, 'ft2', 200, 'USD', 'area')!;
    assert.equal(area.pricePerUnit, 2);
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
  assert.ok(
    Math.abs(a!.pricePerUnit - WORKED_EXAMPLE.outputs.pricePerUnitA) < 1e-6,
  );
  assert.equal(b!.pricePerUnit, WORKED_EXAMPLE.outputs.pricePerUnitB);
  const built = buildPricePerUnitResult(a!, b!, WORKED_EXAMPLE.kind);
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
