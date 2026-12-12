import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildPricePerOunceResult,
  calculateOption,
  calculatePricePerOunce,
  convertOuncesToUnit,
  convertWeightToOunces,
  roundN,
} from './calculation';
import {
  createBlankInput,
  createEmptyInput,
  OZ_PER_GRAM,
  OZ_PER_KG,
  OZ_PER_LB,
} from './types';
import { evaluatePricePerOunce } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('price-per-ounce-calculator', () => {
  it('price per ounce fixtures', () => {
    assert.equal(calculatePricePerOunce(10, 1, 'oz'), 10);
    assert.equal(calculatePricePerOunce(100, 10, 'oz'), 10);
    assert.equal(calculatePricePerOunce(250, 50, 'oz'), 5);
    assert.equal(calculatePricePerOunce(500, 100, 'oz'), 5);
    assert.equal(calculatePricePerOunce(1200, 200, 'oz'), 6);
    assert.equal(calculatePricePerOunce(50, 25, 'oz'), 2);
  });

  it('weight conversions to ounces', () => {
    assert.equal(convertWeightToOunces(16, 'oz'), 16);
    assert.equal(convertWeightToOunces(1, 'lb'), OZ_PER_LB);
    assert.equal(convertWeightToOunces(2, 'lb'), 32);
    assert.ok(Math.abs(convertWeightToOunces(100, 'g') - 100 * OZ_PER_GRAM) < 1e-12);
    assert.ok(Math.abs(convertWeightToOunces(500, 'g') - 500 * OZ_PER_GRAM) < 1e-12);
    assert.ok(Math.abs(convertWeightToOunces(1, 'kg') - OZ_PER_KG) < 1e-12);
    assert.ok(
      Math.abs(convertWeightToOunces(1000, 'mg') - 1000 * (OZ_PER_GRAM / 1000)) <
        1e-12
    );
    assert.equal(convertOuncesToUnit(16, 'lb'), 1);
  });

  it('example comparison: A $2/oz vs B $1.50/oz → B saves $0.50 (~33.33%)', () => {
    const a = calculateOption(10, 'oz', 20, 'USD')!;
    const b = calculateOption(20, 'oz', 30, 'USD')!;
    assert.equal(a.pricePerOunce, 2);
    assert.equal(b.pricePerOunce, 1.5);
    const built = buildPricePerOunceResult(a, b);
    assert.ok(!('error' in built));
    if ('error' in built) return;
    assert.equal(built.cheaperOption, 'B');
    assert.equal(built.savingsPerOunce, 0.5);
    assert.ok(built.savingsPercentage != null);
    assert.equal(roundN(built.savingsPercentage!, 2), 33.33);
  });

  it('equal prices', () => {
    const a = calculateOption(10, 'oz', 20, 'USD')!;
    const b = calculateOption(5, 'oz', 10, 'USD')!;
    const built = buildPricePerOunceResult(a, b);
    assert.ok(!('error' in built));
    if ('error' in built) return;
    assert.equal(built.cheaperOption, 'equal');
  });

  it('different units normalize to ounces', () => {
    // 1 lb = 16 oz at $16 → $1/oz; 16 oz at $20 → $1.25/oz
    const a = calculateOption(1, 'lb', 16, 'USD')!;
    const b = calculateOption(16, 'oz', 20, 'USD')!;
    assert.equal(a.weightInOunces, 16);
    const built = buildPricePerOunceResult(a, b);
    assert.ok(!('error' in built));
    if ('error' in built) return;
    assert.equal(built.cheaperOption, 'A');
    assert.equal(a.pricePerOunce, 1);
    assert.equal(b.pricePerOunce, 1.25);
  });

  it('currency mismatch blocks comparison', () => {
    const a = calculateOption(10, 'oz', 20, 'USD')!;
    const b = calculateOption(10, 'oz', 20, 'PKR')!;
    const built = buildPricePerOunceResult(a, b);
    assert.ok('error' in built);
  });

  it('zero cost: percentage undefined when cheaper is 0', () => {
    const a = calculateOption(10, 'oz', 0, 'USD')!;
    const b = calculateOption(10, 'oz', 20, 'USD')!;
    const built = buildPricePerOunceResult(a, b);
    assert.ok(!('error' in built));
    if ('error' in built) return;
    assert.equal(built.cheaperOption, 'A');
    assert.equal(built.savingsPerOunce, 2);
    assert.equal(built.savingsPercentage, null);
  });

  it('defaults evaluate to example comparison', () => {
    const { result, optionA, optionB, errors } = evaluatePricePerOunce(
      createEmptyInput()
    );
    assert.equal(Object.keys(errors).length, 0);
    assert.ok(result);
    assert.equal(result!.cheaperOption, 'B');
    assert.equal(optionA!.pricePerOunce, 2);
    assert.equal(optionB!.pricePerOunce, 1.5);
    assert.equal(result!.savingsPerOunce, 0.5);
  });

  it('blank input has no result', () => {
    const { result, optionA, optionB } = evaluatePricePerOunce(
      createBlankInput()
    );
    assert.equal(result, null);
    assert.equal(optionA, null);
    assert.equal(optionB, null);
  });

  it('rejects zero weight', () => {
    const { errors, optionA } = evaluatePricePerOunce({
      measureType: 'weight',
      optionA: {
        weight: '0',
        weightUnit: 'oz',
        cost: '10',
        currency: 'USD',
      },
      optionB: {
        weight: '',
        weightUnit: 'oz',
        cost: '',
        currency: 'USD',
      },
    });
    assert.equal(optionA, null);
    assert.ok(errors['optionA.weight']);
  });

  it('FAQ: 50 oz · $5 → $0.10/oz', () => {
    assert.equal(calculatePricePerOunce(5, 50, 'oz'), 0.1);
  });
});

{
  const a = calculateOption(
    WORKED_EXAMPLE.inputs.optionA.weight,
    WORKED_EXAMPLE.inputs.optionA.weightUnit,
    WORKED_EXAMPLE.inputs.optionA.cost,
    WORKED_EXAMPLE.inputs.optionA.currency,
  );
  const b = calculateOption(
    WORKED_EXAMPLE.inputs.optionB.weight,
    WORKED_EXAMPLE.inputs.optionB.weightUnit,
    WORKED_EXAMPLE.inputs.optionB.cost,
    WORKED_EXAMPLE.inputs.optionB.currency,
  );
  assert.ok(a && b);
  assert.equal(a!.pricePerOunce, WORKED_EXAMPLE.outputs.pricePerOunceA);
  assert.equal(b!.pricePerOunce, WORKED_EXAMPLE.outputs.pricePerOunceB);
  const built = buildPricePerOunceResult(a!, b!);
  assert.ok(!('error' in built));
  if (!('error' in built)) {
    assert.equal(built.cheaperOption, WORKED_EXAMPLE.outputs.cheaperOption);
    assert.equal(built.savingsPerOunce, WORKED_EXAMPLE.outputs.savingsPerOunce);
    assert.ok(built.savingsPercentage != null);
    assert.ok(
      Math.abs(
        built.savingsPercentage! - WORKED_EXAMPLE.outputs.savingsPercentage,
      ) < 1e-6,
    );
  }
}
