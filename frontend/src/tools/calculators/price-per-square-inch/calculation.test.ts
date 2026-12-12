import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildPricePerSquareInchResult,
  calculateOption,
  calculatePricePerSquareInch,
  convertAreaToSquareInches,
  convertSquareInchesToArea,
  roundN,
} from './calculation';
import {
  createBlankInput,
  createEmptyInput,
  SQIN_PER_SQCM,
  SQIN_PER_SQFT,
  SQIN_PER_SQM,
  SQIN_PER_SQYD,
} from './types';
import { evaluatePricePerSquareInch } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('price-per-square-inch-calculator', () => {
  it('price per square inch fixtures', () => {
    assert.equal(calculatePricePerSquareInch(500, 100, 'sqin'), 5);
    assert.equal(calculatePricePerSquareInch(1000, 200, 'sqin'), 5);
    assert.equal(calculatePricePerSquareInch(2500, 500, 'sqin'), 5);
    assert.equal(calculatePricePerSquareInch(10000, 1000, 'sqin'), 10);
    assert.ok(
      Math.abs(calculatePricePerSquareInch(800000, 129600, 'sqin') - 800000 / 129600) <
        1e-12
    );
    assert.ok(
      Math.abs(calculatePricePerSquareInch(1000000, 150000, 'sqin') - 1000000 / 150000) <
        1e-12
    );
  });

  it('area conversions to square inches', () => {
    assert.equal(convertAreaToSquareInches(1, 'sqft'), SQIN_PER_SQFT);
    assert.equal(convertAreaToSquareInches(1, 'sqyd'), SQIN_PER_SQYD);
    assert.ok(
      Math.abs(convertAreaToSquareInches(1, 'sqm') - SQIN_PER_SQM) < 1e-12
    );
    assert.ok(
      Math.abs(convertAreaToSquareInches(1, 'sqcm') - SQIN_PER_SQCM) < 1e-12
    );
    assert.equal(convertAreaToSquareInches(1000, 'sqft'), 144000);
    assert.equal(convertSquareInchesToArea(144, 'sqft'), 1);
  });

  it('example comparison: A ~$1.3889/in² vs B $1.20/in² → B saves ~$0.1889 (~15.74%)', () => {
    const a = calculateOption(1000, 'sqft', 200000, 'USD')!;
    const b = calculateOption(150000, 'sqin', 180000, 'USD')!;
    assert.equal(a.areaInSquareInches, 144000);
    assert.ok(Math.abs(a.pricePerSquareInch - 200000 / 144000) < 1e-12);
    assert.equal(b.pricePerSquareInch, 1.2);
    const built = buildPricePerSquareInchResult(a, b);
    assert.ok(!('error' in built));
    if ('error' in built) return;
    assert.equal(built.cheaperOption, 'B');
    assert.ok(
      Math.abs(built.savingsPerSquareInch - (200000 / 144000 - 1.2)) < 1e-12
    );
    assert.ok(built.savingsPercentage != null);
    assert.equal(roundN(built.savingsPercentage!, 2), 15.74);
  });

  it('equal prices', () => {
    const a = calculateOption(100, 'sqin', 500, 'USD')!;
    const b = calculateOption(200, 'sqin', 1000, 'USD')!;
    const built = buildPricePerSquareInchResult(a, b);
    assert.ok(!('error' in built));
    if ('error' in built) return;
    assert.equal(built.cheaperOption, 'equal');
  });

  it('currency mismatch blocks comparison', () => {
    const a = calculateOption(100, 'sqin', 500, 'USD')!;
    const b = calculateOption(100, 'sqin', 500, 'PKR')!;
    const built = buildPricePerSquareInchResult(a, b);
    assert.ok('error' in built);
  });

  it('zero cost: percentage undefined when cheaper is 0', () => {
    const a = calculateOption(100, 'sqin', 0, 'USD')!;
    const b = calculateOption(100, 'sqin', 500, 'USD')!;
    const built = buildPricePerSquareInchResult(a, b);
    assert.ok(!('error' in built));
    if ('error' in built) return;
    assert.equal(built.cheaperOption, 'A');
    assert.equal(built.savingsPerSquareInch, 5);
    assert.equal(built.savingsPercentage, null);
  });

  it('defaults evaluate to comparison example', () => {
    const { result, optionA, optionB, errors } = evaluatePricePerSquareInch(
      createEmptyInput()
    );
    assert.equal(Object.keys(errors).length, 0);
    assert.ok(result);
    assert.equal(result!.cheaperOption, 'B');
    assert.equal(optionA!.areaInSquareInches, 144000);
    assert.equal(optionB!.pricePerSquareInch, 1.2);
  });

  it('blank input has no result', () => {
    const { result, optionA, optionB } = evaluatePricePerSquareInch(
      createBlankInput()
    );
    assert.equal(result, null);
    assert.equal(optionA, null);
    assert.equal(optionB, null);
  });

  it('rejects zero area', () => {
    const { errors, optionA } = evaluatePricePerSquareInch({
      optionA: {
        area: '0',
        areaUnit: 'sqin',
        cost: '10',
        currency: 'USD',
      },
      optionB: {
        area: '',
        areaUnit: 'sqin',
        cost: '',
        currency: 'USD',
      },
    });
    assert.equal(optionA, null);
    assert.ok(errors['optionA.area']);
  });

  it('FAQ: 129,600 in² · $800,000 → ≈ $6.17284/in²', () => {
    assert.ok(
      Math.abs(
        calculatePricePerSquareInch(800000, 129600, 'sqin') - 6.17283950617284
      ) < 1e-10
    );
  });
});

{
  const a = calculateOption(
    WORKED_EXAMPLE.inputs.optionA.area,
    WORKED_EXAMPLE.inputs.optionA.areaUnit,
    WORKED_EXAMPLE.inputs.optionA.cost,
    WORKED_EXAMPLE.inputs.optionA.currency,
  );
  const b = calculateOption(
    WORKED_EXAMPLE.inputs.optionB.area,
    WORKED_EXAMPLE.inputs.optionB.areaUnit,
    WORKED_EXAMPLE.inputs.optionB.cost,
    WORKED_EXAMPLE.inputs.optionB.currency,
  );
  assert.ok(a && b);
  assert.ok(
    Math.abs(
      a!.pricePerSquareInch - WORKED_EXAMPLE.outputs.pricePerSquareInchA,
    ) < 1e-6,
  );
  assert.equal(b!.pricePerSquareInch, WORKED_EXAMPLE.outputs.pricePerSquareInchB);
  const built = buildPricePerSquareInchResult(a!, b!);
  assert.ok(!('error' in built));
  if (!('error' in built)) {
    assert.equal(built.cheaperOption, WORKED_EXAMPLE.outputs.cheaperOption);
    assert.ok(
      Math.abs(
        built.savingsPerSquareInch -
          WORKED_EXAMPLE.outputs.savingsPerSquareInch,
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
