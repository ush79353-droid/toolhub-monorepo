import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildPricePerLinearFootResult,
  calculateOption,
  calculatePricePerLinearFoot,
  convertFeetToUnit,
  convertLengthToFeet,
  roundN,
} from './calculation';
import {
  createBlankInput,
  createEmptyInput,
  FEET_PER_METER,
} from './types';
import { evaluatePricePerLinearFoot } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('price-per-linear-foot-calculator', () => {
  it('price per linear foot fixtures', () => {
    assert.equal(calculatePricePerLinearFoot(10, 1, 'ft'), 10);
    assert.equal(calculatePricePerLinearFoot(100, 10, 'ft'), 10);
    assert.equal(calculatePricePerLinearFoot(250, 50, 'ft'), 5);
    assert.equal(calculatePricePerLinearFoot(500, 100, 'ft'), 5);
    assert.equal(calculatePricePerLinearFoot(1200, 200, 'ft'), 6);
    assert.equal(calculatePricePerLinearFoot(1000, 100, 'ft'), 10);
  });

  it('length conversions to feet', () => {
    assert.equal(convertLengthToFeet(12, 'in'), 1);
    assert.equal(convertLengthToFeet(1, 'yd'), 3);
    assert.ok(Math.abs(convertLengthToFeet(1, 'm') - FEET_PER_METER) < 1e-12);
    assert.ok(Math.abs(convertLengthToFeet(100, 'in') - 100 / 12) < 1e-12);
    assert.equal(convertLengthToFeet(10, 'yd'), 30);
    assert.ok(
      Math.abs(convertLengthToFeet(20, 'm') - 20 * FEET_PER_METER) < 1e-12
    );
    assert.equal(convertFeetToUnit(1, 'in'), 12);
  });

  it('example comparison: A $5/ft vs B $6/ft → A saves $1 (20%)', () => {
    const a = calculateOption(100, 'ft', 500, 'USD')!;
    const b = calculateOption(200, 'ft', 1200, 'USD')!;
    assert.equal(a.pricePerLinearFoot, 5);
    assert.equal(b.pricePerLinearFoot, 6);
    const built = buildPricePerLinearFootResult(a, b);
    assert.ok(!('error' in built));
    if ('error' in built) return;
    assert.equal(built.cheaperOption, 'A');
    assert.equal(built.savingsPerFoot, 1);
    assert.equal(built.savingsPercentage, 20);
  });

  it('equal prices', () => {
    const a = calculateOption(50, 'ft', 250, 'USD')!;
    const b = calculateOption(100, 'ft', 500, 'USD')!;
    const built = buildPricePerLinearFootResult(a, b);
    assert.ok(!('error' in built));
    if ('error' in built) return;
    assert.equal(built.cheaperOption, 'equal');
  });

  it('different units normalize to feet', () => {
    // 120 in = 10 ft at $100 → $10/ft; 10 ft at $120 → $12/ft
    const a = calculateOption(120, 'in', 100, 'USD')!;
    const b = calculateOption(10, 'ft', 120, 'USD')!;
    assert.ok(Math.abs(a.lengthInFeet - 10) < 1e-12);
    const built = buildPricePerLinearFootResult(a, b);
    assert.ok(!('error' in built));
    if ('error' in built) return;
    assert.equal(built.cheaperOption, 'A');
    assert.equal(a.pricePerLinearFoot, 10);
    assert.equal(b.pricePerLinearFoot, 12);
  });

  it('currency mismatch blocks comparison', () => {
    const a = calculateOption(10, 'ft', 50, 'USD')!;
    const b = calculateOption(10, 'ft', 50, 'PKR')!;
    const built = buildPricePerLinearFootResult(a, b);
    assert.ok('error' in built);
  });

  it('zero cost: percentage undefined when cheaper is 0', () => {
    const a = calculateOption(10, 'ft', 0, 'USD')!;
    const b = calculateOption(10, 'ft', 50, 'USD')!;
    const built = buildPricePerLinearFootResult(a, b);
    assert.ok(!('error' in built));
    if ('error' in built) return;
    assert.equal(built.cheaperOption, 'A');
    assert.equal(built.savingsPerFoot, 5);
    assert.equal(built.savingsPercentage, null);
  });

  it('defaults evaluate to example comparison', () => {
    const { result, optionA, optionB, errors } = evaluatePricePerLinearFoot(
      createEmptyInput()
    );
    assert.equal(Object.keys(errors).length, 0);
    assert.ok(result);
    assert.equal(result!.cheaperOption, 'A');
    assert.equal(optionA!.pricePerLinearFoot, 5);
    assert.equal(optionB!.pricePerLinearFoot, 6);
    assert.equal(result!.savingsPerFoot, 1);
  });

  it('blank input has no result', () => {
    const { result, optionA, optionB } = evaluatePricePerLinearFoot(
      createBlankInput()
    );
    assert.equal(result, null);
    assert.equal(optionA, null);
    assert.equal(optionB, null);
  });

  it('rejects zero length', () => {
    const { errors, optionA } = evaluatePricePerLinearFoot({
      optionA: {
        length: '0',
        lengthUnit: 'ft',
        cost: '100',
        currency: 'USD',
      },
      optionB: {
        length: '',
        lengthUnit: 'ft',
        cost: '',
        currency: 'USD',
      },
    });
    assert.equal(optionA, null);
    assert.ok(errors['optionA.length']);
  });

  it('FAQ: 20 ft · $100 → $5/ft', () => {
    assert.equal(roundN(calculatePricePerLinearFoot(100, 20, 'ft'), 2), 5);
  });
});

{
  const a = calculateOption(
    WORKED_EXAMPLE.inputs.optionA.length,
    WORKED_EXAMPLE.inputs.optionA.lengthUnit,
    WORKED_EXAMPLE.inputs.optionA.cost,
    WORKED_EXAMPLE.inputs.optionA.currency,
  );
  const b = calculateOption(
    WORKED_EXAMPLE.inputs.optionB.length,
    WORKED_EXAMPLE.inputs.optionB.lengthUnit,
    WORKED_EXAMPLE.inputs.optionB.cost,
    WORKED_EXAMPLE.inputs.optionB.currency,
  );
  assert.ok(a && b);
  assert.equal(a!.pricePerLinearFoot, WORKED_EXAMPLE.outputs.pricePerLinearFootA);
  assert.equal(b!.pricePerLinearFoot, WORKED_EXAMPLE.outputs.pricePerLinearFootB);
  const built = buildPricePerLinearFootResult(a!, b!);
  assert.ok(!('error' in built));
  if (!('error' in built)) {
    assert.equal(built.cheaperOption, WORKED_EXAMPLE.outputs.cheaperOption);
    assert.equal(built.savingsPerFoot, WORKED_EXAMPLE.outputs.savingsPerFoot);
    assert.equal(
      built.savingsPercentage,
      WORKED_EXAMPLE.outputs.savingsPercentage,
    );
  }
}
