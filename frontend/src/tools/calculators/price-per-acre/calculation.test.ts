import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildPricePerAcreResult,
  calculateOption,
  calculatePricePerAcre,
  convertAcresToUnit,
  convertLandAreaToAcres,
  roundN,
} from './calculation';
import {
  ACRES_PER_HECTARE,
  createBlankInput,
  createEmptyInput,
  SQ_FT_PER_ACRE,
  SQ_M_PER_ACRE,
  SQ_YD_PER_ACRE,
} from './types';
import { evaluatePricePerAcre } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('price-per-acre-calculator', () => {
  it('price per acre fixtures', () => {
    assert.equal(calculatePricePerAcre(10000, 1, 'acre'), 10000);
    assert.equal(calculatePricePerAcre(20000, 2, 'acre'), 10000);
    assert.equal(calculatePricePerAcre(50000, 5, 'acre'), 10000);
    assert.equal(calculatePricePerAcre(100000, 10, 'acre'), 10000);
    assert.equal(roundN(calculatePricePerAcre(309900, 26, 'acre'), 2), 11919.23);
    assert.equal(calculatePricePerAcre(247500, 18, 'acre'), 13750);
  });

  it('unit conversions to acres', () => {
    assert.equal(convertLandAreaToAcres(SQ_FT_PER_ACRE, 'sqft'), 1);
    assert.ok(
      Math.abs(convertLandAreaToAcres(SQ_M_PER_ACRE, 'sqm') - 1) < 1e-12
    );
    assert.ok(
      Math.abs(convertLandAreaToAcres(1, 'hectare') - ACRES_PER_HECTARE) < 1e-12
    );
    assert.equal(convertLandAreaToAcres(SQ_YD_PER_ACRE, 'sqyd'), 1);
    assert.equal(convertAcresToUnit(2, 'sqft'), 87120);
  });

  it('example comparison: A cheaper by ≈ 1830.77', () => {
    const a = calculateOption(26, 'acre', 309900, 'USD')!;
    const b = calculateOption(18, 'acre', 247500, 'USD')!;
    assert.equal(roundN(a.pricePerAcre, 2), 11919.23);
    assert.equal(b.pricePerAcre, 13750);
    const built = buildPricePerAcreResult(a, b);
    assert.ok(!('error' in built));
    if ('error' in built) return;
    assert.equal(built.cheaperOption, 'A');
    assert.equal(roundN(built.savingsPerAcre, 2), 1830.77);
    assert.ok(built.savingsPercentage != null);
    assert.ok(
      Math.abs(
        built.savingsPercentage! - (1830.77 / 11919.23) * 100
      ) < 0.01
    );
  });

  it('equal prices', () => {
    const a = calculateOption(10, 'acre', 100000, 'USD')!;
    const b = calculateOption(5, 'acre', 50000, 'USD')!;
    const built = buildPricePerAcreResult(a, b);
    assert.ok(!('error' in built));
    if ('error' in built) return;
    assert.equal(built.cheaperOption, 'equal');
    assert.equal(built.savingsPerAcre, 0);
  });

  it('different units still compare on acres', () => {
    // 2 acres as sq ft vs 2 acres
    const a = calculateOption(87120, 'sqft', 20000, 'USD')!;
    const b = calculateOption(2, 'acre', 24000, 'USD')!;
    assert.ok(Math.abs(a.areaInAcres - 2) < 1e-12);
    const built = buildPricePerAcreResult(a, b);
    assert.ok(!('error' in built));
    if ('error' in built) return;
    assert.equal(built.cheaperOption, 'A');
    assert.equal(a.pricePerAcre, 10000);
    assert.equal(b.pricePerAcre, 12000);
  });

  it('currency mismatch blocks comparison', () => {
    const a = calculateOption(1, 'acre', 10000, 'USD')!;
    const b = calculateOption(1, 'acre', 10000, 'PKR')!;
    const built = buildPricePerAcreResult(a, b);
    assert.ok('error' in built);
  });

  it('zero cost allowed; percentage undefined when cheaper is 0', () => {
    const a = calculateOption(10, 'acre', 0, 'USD')!;
    const b = calculateOption(10, 'acre', 1000, 'USD')!;
    const built = buildPricePerAcreResult(a, b);
    assert.ok(!('error' in built));
    if ('error' in built) return;
    assert.equal(built.cheaperOption, 'A');
    assert.equal(built.savingsPerAcre, 100);
    assert.equal(built.savingsPercentage, null);
  });

  it('defaults evaluate to example comparison', () => {
    const { result, optionA, optionB, errors } = evaluatePricePerAcre(
      createEmptyInput()
    );
    assert.equal(Object.keys(errors).length, 0);
    assert.ok(optionA);
    assert.ok(optionB);
    assert.ok(result);
    assert.equal(result!.cheaperOption, 'A');
    assert.equal(roundN(optionA!.pricePerAcre, 2), 11919.23);
    assert.equal(optionB!.pricePerAcre, 13750);
  });

  it('blank input has no result', () => {
    const { result, optionA, optionB } = evaluatePricePerAcre(
      createBlankInput()
    );
    assert.equal(result, null);
    assert.equal(optionA, null);
    assert.equal(optionB, null);
  });

  it('rejects zero area', () => {
    const { errors, optionA } = evaluatePricePerAcre({
      optionA: {
        area: '0',
        areaUnit: 'acre',
        cost: '1000',
        currency: 'USD',
      },
      optionB: {
        area: '',
        areaUnit: 'acre',
        cost: '',
        currency: 'USD',
      },
    });
    assert.equal(optionA, null);
    assert.ok(errors['optionA.area']);
  });

  it('79 × 11500 = 908500 (FAQ)', () => {
    assert.equal(79 * 11500, 908500);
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
    Math.abs(a!.pricePerAcre - WORKED_EXAMPLE.outputs.pricePerAcreA) < 1e-6,
  );
  assert.equal(b!.pricePerAcre, WORKED_EXAMPLE.outputs.pricePerAcreB);
  const built = buildPricePerAcreResult(a!, b!);
  assert.ok(!('error' in built));
  if (!('error' in built)) {
    assert.equal(built.cheaperOption, WORKED_EXAMPLE.outputs.cheaperOption);
    assert.ok(
      Math.abs(built.savingsPerAcre - WORKED_EXAMPLE.outputs.savingsPerAcre) <
        1e-6,
    );
    assert.ok(built.savingsPercentage != null);
    assert.ok(
      Math.abs(
        built.savingsPercentage! - WORKED_EXAMPLE.outputs.savingsPercentage,
      ) < 1e-6,
    );
  }
}
