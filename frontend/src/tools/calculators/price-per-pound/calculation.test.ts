import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildPricePerPoundResult,
  calculateOption,
  calculatePricePerPound,
  convertPoundsToUnit,
  convertWeightToPounds,
  roundN,
} from './calculation';
import {
  createBlankInput,
  createEmptyInput,
  LB_PER_GRAM,
  LB_PER_KG,
  LB_PER_MG,
  LB_PER_OZ,
} from './types';
import { evaluatePricePerPound } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('price-per-pound-calculator', () => {
  it('price per pound fixtures', () => {
    assert.equal(calculatePricePerPound(10, 1, 'lb'), 10);
    assert.equal(calculatePricePerPound(100, 10, 'lb'), 10);
    assert.equal(calculatePricePerPound(250, 50, 'lb'), 5);
    assert.equal(calculatePricePerPound(500, 100, 'lb'), 5);
    assert.equal(calculatePricePerPound(1200, 200, 'lb'), 6);
    assert.equal(calculatePricePerPound(50, 25, 'lb'), 2);
  });

  it('weight conversions to pounds', () => {
    assert.equal(convertWeightToPounds(16, 'oz'), 1);
    assert.equal(convertWeightToPounds(32, 'oz'), 2);
    assert.equal(convertWeightToPounds(1, 'lb'), 1);
    assert.ok(
      Math.abs(convertWeightToPounds(100, 'g') - 100 * LB_PER_GRAM) < 1e-12
    );
    assert.ok(
      Math.abs(convertWeightToPounds(500, 'g') - 500 * LB_PER_GRAM) < 1e-12
    );
    assert.ok(Math.abs(convertWeightToPounds(1, 'kg') - LB_PER_KG) < 1e-12);
    assert.ok(
      Math.abs(convertWeightToPounds(1000, 'mg') - 1000 * LB_PER_MG) < 1e-12
    );
    assert.equal(convertPoundsToUnit(1, 'oz'), 16);
    assert.equal(16 * LB_PER_OZ, 1);
  });

  it('example comparison: A $4/lb vs B $3/lb → B saves $1 (~33.33%)', () => {
    const a = calculateOption(10, 'lb', 40, 'USD')!;
    const b = calculateOption(20, 'lb', 60, 'USD')!;
    assert.equal(a.pricePerPound, 4);
    assert.equal(b.pricePerPound, 3);
    const built = buildPricePerPoundResult(a, b);
    assert.ok(!('error' in built));
    if ('error' in built) return;
    assert.equal(built.cheaperOption, 'B');
    assert.equal(built.savingsPerPound, 1);
    assert.ok(built.savingsPercentage != null);
    assert.equal(roundN(built.savingsPercentage!, 2), 33.33);
  });

  it('equal prices', () => {
    const a = calculateOption(10, 'lb', 40, 'USD')!;
    const b = calculateOption(5, 'lb', 20, 'USD')!;
    const built = buildPricePerPoundResult(a, b);
    assert.ok(!('error' in built));
    if ('error' in built) return;
    assert.equal(built.cheaperOption, 'equal');
  });

  it('different units normalize to pounds', () => {
    // 16 oz = 1 lb at $4 → $4/lb; 1 lb at $5 → $5/lb
    const a = calculateOption(16, 'oz', 4, 'USD')!;
    const b = calculateOption(1, 'lb', 5, 'USD')!;
    assert.equal(a.weightInPounds, 1);
    const built = buildPricePerPoundResult(a, b);
    assert.ok(!('error' in built));
    if ('error' in built) return;
    assert.equal(built.cheaperOption, 'A');
    assert.equal(a.pricePerPound, 4);
    assert.equal(b.pricePerPound, 5);
  });

  it('currency mismatch blocks comparison', () => {
    const a = calculateOption(10, 'lb', 40, 'USD')!;
    const b = calculateOption(10, 'lb', 40, 'PKR')!;
    const built = buildPricePerPoundResult(a, b);
    assert.ok('error' in built);
  });

  it('zero cost: percentage undefined when cheaper is 0', () => {
    const a = calculateOption(10, 'lb', 0, 'USD')!;
    const b = calculateOption(10, 'lb', 40, 'USD')!;
    const built = buildPricePerPoundResult(a, b);
    assert.ok(!('error' in built));
    if ('error' in built) return;
    assert.equal(built.cheaperOption, 'A');
    assert.equal(built.savingsPerPound, 4);
    assert.equal(built.savingsPercentage, null);
  });

  it('defaults evaluate to example comparison', () => {
    const { result, optionA, optionB, errors } = evaluatePricePerPound(
      createEmptyInput()
    );
    assert.equal(Object.keys(errors).length, 0);
    assert.ok(result);
    assert.equal(result!.cheaperOption, 'B');
    assert.equal(optionA!.pricePerPound, 4);
    assert.equal(optionB!.pricePerPound, 3);
    assert.equal(result!.savingsPerPound, 1);
  });

  it('blank input has no result', () => {
    const { result, optionA, optionB } = evaluatePricePerPound(
      createBlankInput()
    );
    assert.equal(result, null);
    assert.equal(optionA, null);
    assert.equal(optionB, null);
  });

  it('rejects zero weight', () => {
    const { errors, optionA } = evaluatePricePerPound({
      measureType: 'weight',
      optionA: {
        weight: '0',
        weightUnit: 'lb',
        cost: '10',
        currency: 'USD',
      },
      optionB: {
        weight: '',
        weightUnit: 'lb',
        cost: '',
        currency: 'USD',
      },
    });
    assert.equal(optionA, null);
    assert.ok(errors['optionA.weight']);
  });

  it('FAQ: 60 lb · $40 → ≈ $0.6667/lb', () => {
    assert.ok(
      Math.abs(calculatePricePerPound(40, 60, 'lb') - 40 / 60) < 1e-12
    );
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
  assert.equal(a!.pricePerPound, WORKED_EXAMPLE.outputs.pricePerPoundA);
  assert.equal(b!.pricePerPound, WORKED_EXAMPLE.outputs.pricePerPoundB);
  const built = buildPricePerPoundResult(a!, b!);
  assert.ok(!('error' in built));
  if (!('error' in built)) {
    assert.equal(built.cheaperOption, WORKED_EXAMPLE.outputs.cheaperOption);
    assert.equal(built.savingsPerPound, WORKED_EXAMPLE.outputs.savingsPerPound);
    assert.ok(built.savingsPercentage != null);
    assert.ok(
      Math.abs(
        built.savingsPercentage! - WORKED_EXAMPLE.outputs.savingsPercentage,
      ) < 1e-6,
    );
  }
}
