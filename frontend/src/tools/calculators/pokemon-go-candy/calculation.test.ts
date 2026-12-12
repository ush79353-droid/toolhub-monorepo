import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculatePokemonCandyResults,
  calculatePokemonEvolutions,
  calculateRemainingCandy,
} from './calculation';
import { evaluatePokemonGoCandy } from './validation';
import { createEmptyInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('evolutions and XP', () => {
  const cases: Array<[number, number, boolean, number, number, number]> = [
    [12, 120, false, 10, 0, 5000],
    [12, 120, true, 10, 0, 10000],
    [50, 260, false, 5, 10, 2500],
    [50, 260, true, 5, 10, 5000],
    [100, 450, false, 4, 50, 2000],
    [100, 450, true, 4, 50, 4000],
    [400, 800, false, 2, 0, 1000],
    [12, 5, false, 0, 5, 0],
    [12, 0, true, 0, 0, 0],
  ];

  for (const [req, avail, lucky, evo, rem, xp] of cases) {
    it(`${avail}/${req} lucky=${lucky} → ${evo} evo, ${rem} rem, ${xp} XP`, () => {
      assert.equal(calculatePokemonEvolutions(avail, req), evo);
      assert.equal(calculateRemainingCandy(avail, req, evo), rem);
      const r = calculatePokemonCandyResults(req, avail, lucky);
      assert.equal(r.evolutions, evo);
      assert.equal(r.remainingCandy, rem);
      assert.equal(r.totalXp, xp);
      assert.equal(r.candyConsumed, evo * req);
    });
  }
});

describe('validation', () => {
  it('empty available fails until filled', () => {
    const { result, errors } = evaluatePokemonGoCandy(createEmptyInput());
    assert.equal(result, null);
    assert.ok(errors.candyAvailable);
  });

  it('12 / 120 no lucky → 10 / 5000', () => {
    const input = createEmptyInput();
    input.candyAvailable = '120';
    const { result, errors } = evaluatePokemonGoCandy(input);
    assert.equal(Object.keys(errors).length, 0);
    assert.equal(result?.evolutions, 10);
    assert.equal(result?.totalXp, 5000);
  });

  it('rejects zero required', () => {
    const input = createEmptyInput();
    input.candyRequired = '0';
    input.candyAvailable = '12';
    assert.ok(evaluatePokemonGoCandy(input).errors.candyRequired);
  });

  it('worked example literals match engine', () => {
    const r = calculatePokemonCandyResults(
      WORKED_EXAMPLE.inputs.candyRequired,
      WORKED_EXAMPLE.inputs.candyAvailable,
      WORKED_EXAMPLE.inputs.luckyEgg,
    );
    assert.equal(r.evolutions, WORKED_EXAMPLE.outputs.evolutions);
    assert.equal(r.candyConsumed, WORKED_EXAMPLE.outputs.candyConsumed);
    assert.equal(r.remainingCandy, WORKED_EXAMPLE.outputs.remainingCandy);
    assert.equal(r.xpPerEvolution, WORKED_EXAMPLE.outputs.xpPerEvolution);
    assert.equal(r.totalXp, WORKED_EXAMPLE.outputs.totalXp);
  });
});
