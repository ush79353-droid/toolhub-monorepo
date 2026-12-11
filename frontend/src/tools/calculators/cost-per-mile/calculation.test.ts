import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  KM_PER_MILE,
  MILES_PER_KM,
  buildCostPerMileResult,
  calculateCostPerMile,
  calculateOption,
  convertDistanceToMiles,
  roundN,
} from './calculation';
import { createBlankInput, createEmptyInput } from './types';
import { evaluateCostPerMile } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('cost-per-mile', () => {
  it('basic cost per mile fixtures', () => {
    assert.equal(calculateCostPerMile(175, 350, 'mi'), 0.5);
    assert.equal(calculateCostPerMile(100, 200, 'mi'), 0.5);
    assert.equal(calculateCostPerMile(250, 500, 'mi'), 0.5);
    assert.equal(calculateCostPerMile(120, 300, 'mi'), 0.4);
    assert.equal(calculateCostPerMile(450, 300, 'mi'), 1.5);
  });

  it('distance conversion constants', () => {
    assert.equal(KM_PER_MILE, 1.609344);
    assert.ok(Math.abs(MILES_PER_KM - 0.621371192237334) < 1e-12);
    assert.equal(convertDistanceToMiles(1, 'mi'), 1);
    assert.ok(
      Math.abs(convertDistanceToMiles(10, 'km') - 10 * MILES_PER_KM) < 1e-12
    );
    assert.ok(
      Math.abs(convertDistanceToMiles(100, 'km') - 100 * MILES_PER_KM) < 1e-12
    );
  });

  it('mixed units with equal cost yield same price per mile', () => {
    const a = calculateOption(100, 'mi', 100, 'PKR')!;
    const b = calculateOption(100 * KM_PER_MILE, 'km', 100, 'PKR')!;
    assert.ok(Math.abs(a.pricePerMile - b.pricePerMile) < 1e-10);
  });

  it('option A cheaper / B cheaper / equal', () => {
    const cheap = calculateOption(350, 'mi', 175, 'PKR')!;
    const dear = calculateOption(200, 'mi', 120, 'PKR')!;
    const aWins = buildCostPerMileResult(cheap, dear);
    assert.ok(!('error' in aWins));
    assert.equal(aWins.cheaperOption, 'A');
    assert.ok(aWins.savingsPerMile > 0);

    const bWins = buildCostPerMileResult(dear, cheap);
    assert.ok(!('error' in bWins));
    assert.equal(bWins.cheaperOption, 'B');

    const same = buildCostPerMileResult(cheap, cheap);
    assert.ok(!('error' in same));
    assert.equal(same.cheaperOption, 'equal');
    assert.equal(same.savingsPerMile, 0);
  });

  it('currency mismatch blocks comparison', () => {
    const a = calculateOption(100, 'mi', 50, 'PKR')!;
    const b = calculateOption(100, 'mi', 50, 'USD')!;
    const cmp = buildCostPerMileResult(a, b);
    assert.ok('error' in cmp);
  });

  it('division by zero / negatives return null', () => {
    assert.equal(calculateOption(0, 'mi', 100, 'PKR'), null);
    assert.equal(calculateOption(-10, 'mi', 100, 'PKR'), null);
    assert.equal(calculateOption(10, 'mi', -1, 'PKR'), null);
    assert.ok(!Number.isFinite(calculateCostPerMile(100, 0, 'mi')));
  });

  it('evaluate empty defaults and blank', () => {
    const filled = evaluateCostPerMile(createEmptyInput());
    assert.deepEqual(Object.keys(filled.errors), []);
    assert.ok(filled.result);
    assert.equal(filled.result!.optionA.pricePerMile, 0.5);
    assert.equal(roundN(filled.result!.optionB.pricePerMile, 2), 0.6);
    assert.equal(filled.result!.cheaperOption, 'A');

    const blank = evaluateCostPerMile(createBlankInput());
    assert.equal(blank.result, null);
  });

  it('reject zero distance in evaluate', () => {
    const input = createEmptyInput();
    input.optionA.distance = '0';
    const { errors, result } = evaluateCostPerMile(input);
    assert.ok(errors['optionA.distance']);
    assert.equal(result, null);
  });

  it('worked example locked outputs', () => {
    const costPerMile = calculateCostPerMile(
      WORKED_EXAMPLE.inputs.cost,
      WORKED_EXAMPLE.inputs.distance,
      WORKED_EXAMPLE.inputs.unit
    );
    assert.ok(Math.abs(costPerMile - WORKED_EXAMPLE.outputs.costPerMile) < 1e-6);
  });
});
