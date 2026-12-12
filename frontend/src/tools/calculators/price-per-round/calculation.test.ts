import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildPricePerRoundResult,
  calculateOption,
  calculatePricePerRound,
  roundN,
} from './calculation';
import { createBlankInput, createEmptyInput } from './types';
import { evaluatePricePerRound } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('price-per-round-calculator', () => {
  it('price per round fixtures', () => {
    assert.equal(calculatePricePerRound(10, 1), 10);
    assert.equal(calculatePricePerRound(30, 5), 6);
    assert.equal(calculatePricePerRound(100, 10), 10);
    assert.equal(calculatePricePerRound(100, 50), 2);
    assert.equal(calculatePricePerRound(150, 100), 1.5);
    assert.equal(calculatePricePerRound(500, 250), 2);
    assert.equal(calculatePricePerRound(100, 500), 0.2);
  });

  it('example comparison: A $2/round vs B $1.50/round → B saves $0.50 (~33.33%)', () => {
    const a = calculateOption(50, 100, 'USD')!;
    const b = calculateOption(100, 150, 'USD')!;
    assert.equal(a.pricePerRound, 2);
    assert.equal(b.pricePerRound, 1.5);
    const built = buildPricePerRoundResult(a, b);
    assert.ok(!('error' in built));
    if ('error' in built) return;
    assert.equal(built.cheaperOption, 'B');
    assert.equal(built.savingsPerRound, 0.5);
    assert.ok(built.savingsPercentage != null);
    assert.equal(roundN(built.savingsPercentage!, 2), 33.33);
  });

  it('equal prices', () => {
    const a = calculateOption(50, 100, 'USD')!;
    const b = calculateOption(25, 50, 'USD')!;
    const built = buildPricePerRoundResult(a, b);
    assert.ok(!('error' in built));
    if ('error' in built) return;
    assert.equal(built.cheaperOption, 'equal');
  });

  it('option A cheaper', () => {
    const a = calculateOption(100, 100, 'USD')!;
    const b = calculateOption(50, 100, 'USD')!;
    const built = buildPricePerRoundResult(a, b);
    assert.ok(!('error' in built));
    if ('error' in built) return;
    assert.equal(built.cheaperOption, 'A');
    assert.equal(built.savingsPerRound, 1);
  });

  it('currency mismatch blocks comparison', () => {
    const a = calculateOption(50, 100, 'USD')!;
    const b = calculateOption(50, 100, 'PKR')!;
    const built = buildPricePerRoundResult(a, b);
    assert.ok('error' in built);
  });

  it('zero cost: percentage undefined when cheaper is 0', () => {
    const a = calculateOption(50, 0, 'USD')!;
    const b = calculateOption(50, 100, 'USD')!;
    const built = buildPricePerRoundResult(a, b);
    assert.ok(!('error' in built));
    if ('error' in built) return;
    assert.equal(built.cheaperOption, 'A');
    assert.equal(built.savingsPerRound, 2);
    assert.equal(built.savingsPercentage, null);
  });

  it('defaults evaluate to example comparison', () => {
    const { result, optionA, optionB, errors } = evaluatePricePerRound(
      createEmptyInput()
    );
    assert.equal(Object.keys(errors).length, 0);
    assert.ok(result);
    assert.equal(result!.cheaperOption, 'B');
    assert.equal(optionA!.pricePerRound, 2);
    assert.equal(optionB!.pricePerRound, 1.5);
    assert.equal(result!.savingsPerRound, 0.5);
  });

  it('blank input has no result', () => {
    const { result, optionA, optionB } = evaluatePricePerRound(
      createBlankInput()
    );
    assert.equal(result, null);
    assert.equal(optionA, null);
    assert.equal(optionB, null);
  });

  it('rejects zero rounds', () => {
    const { errors, optionA } = evaluatePricePerRound({
      optionA: { rounds: '0', cost: '10', currency: 'USD' },
      optionB: { rounds: '', cost: '', currency: 'USD' },
    });
    assert.equal(optionA, null);
    assert.ok(errors['optionA.rounds']);
  });

  it('decimal rounds', () => {
    assert.equal(calculatePricePerRound(15, 2.5), 6);
  });
});

{
  const a = calculateOption(
    WORKED_EXAMPLE.inputs.optionA.rounds,
    WORKED_EXAMPLE.inputs.optionA.cost,
    WORKED_EXAMPLE.inputs.optionA.currency,
  );
  const b = calculateOption(
    WORKED_EXAMPLE.inputs.optionB.rounds,
    WORKED_EXAMPLE.inputs.optionB.cost,
    WORKED_EXAMPLE.inputs.optionB.currency,
  );
  assert.ok(a && b);
  assert.equal(a!.pricePerRound, WORKED_EXAMPLE.outputs.pricePerRoundA);
  assert.equal(b!.pricePerRound, WORKED_EXAMPLE.outputs.pricePerRoundB);
  const built = buildPricePerRoundResult(a!, b!);
  assert.ok(!('error' in built));
  if (!('error' in built)) {
    assert.equal(built.cheaperOption, WORKED_EXAMPLE.outputs.cheaperOption);
    assert.equal(built.savingsPerRound, WORKED_EXAMPLE.outputs.savingsPerRound);
    assert.ok(built.savingsPercentage != null);
    assert.ok(
      Math.abs(
        built.savingsPercentage! - WORKED_EXAMPLE.outputs.savingsPercentage,
      ) < 1e-6,
    );
  }
}
