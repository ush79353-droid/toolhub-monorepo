import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateAbilityModifier,
  calculateRemainingPoints,
  calculateTotalPointsSpent,
  generatePointBuyResult,
  getAbilityScoreCost,
} from './calculation';
import { bonusesFromRace } from './races';
import { createBlankInput, createEmptyInput } from './types';
import { evaluatePointBuy } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('point-buy-5e', () => {
  it('official cost table', () => {
    assert.equal(getAbilityScoreCost(8), 0);
    assert.equal(getAbilityScoreCost(14), 7);
    assert.equal(getAbilityScoreCost(15), 9);
    assert.equal(getAbilityScoreCost(16), null);
  });

  it('mandatory array: 15/14/13/10/10/8 = 25 spent, 2 remaining; Human finals', () => {
    const scores = {
      str: 15,
      dex: 14,
      con: 13,
      int: 10,
      wis: 10,
      cha: 8,
    };
    assert.equal(calculateTotalPointsSpent(scores), 25);
    assert.equal(calculateRemainingPoints(27, 25), 2);

    const r = generatePointBuyResult({
      budget: 27,
      minScore: 8,
      maxScore: 15,
      scores,
      bonuses: bonusesFromRace('human'),
      raceId: 'human',
    });
    assert.equal(r.pointsSpent, 25);
    assert.equal(r.remaining, 2);
    assert.equal(r.overBudget, false);
    const byId = Object.fromEntries(r.rows.map((row) => [row.id, row]));
    assert.equal(byId.str!.total, 16);
    assert.equal(byId.str!.modifier, 3);
    assert.equal(byId.dex!.total, 15);
    assert.equal(byId.dex!.modifier, 2);
    assert.equal(byId.con!.total, 14);
    assert.equal(byId.con!.modifier, 2);
    assert.equal(byId.int!.total, 11);
    assert.equal(byId.int!.modifier, 0);
    assert.equal(byId.wis!.total, 11);
    assert.equal(byId.cha!.total, 9);
    assert.equal(byId.cha!.modifier, -1);
  });

  it('modifiers use floor including negatives', () => {
    assert.equal(calculateAbilityModifier(8), -1);
    assert.equal(calculateAbilityModifier(9), -1);
    assert.equal(calculateAbilityModifier(10), 0);
    assert.equal(calculateAbilityModifier(20), 5);
    assert.equal(calculateAbilityModifier(7), -2);
  });

  it('all 8s costs 0; over budget flagged', () => {
    const zeros = {
      str: 8,
      dex: 8,
      con: 8,
      int: 8,
      wis: 8,
      cha: 8,
    };
    assert.equal(calculateTotalPointsSpent(zeros), 0);

    const maxed = {
      str: 15,
      dex: 15,
      con: 15,
      int: 15,
      wis: 15,
      cha: 15,
    };
    assert.equal(calculateTotalPointsSpent(maxed), 54);
    const r = generatePointBuyResult({
      budget: 27,
      minScore: 8,
      maxScore: 15,
      scores: maxed,
      bonuses: bonusesFromRace('none'),
      raceId: 'none',
    });
    assert.equal(r.overBudget, true);
    assert.equal(r.remaining, 27 - 54);
  });

  it('evaluate default fixture and blank', () => {
    const ok = evaluatePointBuy(createEmptyInput());
    assert.ok(ok.result);
    assert.equal(ok.result!.pointsSpent, 25);

    const blank = evaluatePointBuy(createBlankInput());
    assert.ok(blank.result);
    assert.equal(blank.result!.pointsSpent, 0);
  });

  it('rejects score outside configured range', () => {
    const input = createEmptyInput();
    input.scores.str = '15';
    input.maxScore = '14';
    const bad = evaluatePointBuy(input);
    assert.equal(bad.result, null);
    assert.ok(bad.errors.str);
  });

  it('worked example literals match engine', () => {
    const r = generatePointBuyResult({
      budget: WORKED_EXAMPLE.inputs.budget,
      minScore: WORKED_EXAMPLE.inputs.minScore,
      maxScore: WORKED_EXAMPLE.inputs.maxScore,
      scores: { ...WORKED_EXAMPLE.inputs.scores },
      bonuses: bonusesFromRace(WORKED_EXAMPLE.inputs.raceId),
      raceId: WORKED_EXAMPLE.inputs.raceId,
    });
    assert.equal(r.pointsSpent, WORKED_EXAMPLE.outputs.pointsSpent);
    assert.equal(r.remaining, WORKED_EXAMPLE.outputs.remaining);
    assert.equal(r.overBudget, WORKED_EXAMPLE.outputs.overBudget);
    const byId = Object.fromEntries(r.rows.map((row) => [row.id, row.total]));
    assert.equal(byId.str, WORKED_EXAMPLE.outputs.finals.str);
    assert.equal(byId.dex, WORKED_EXAMPLE.outputs.finals.dex);
    assert.equal(byId.con, WORKED_EXAMPLE.outputs.finals.con);
    assert.equal(byId.int, WORKED_EXAMPLE.outputs.finals.int);
    assert.equal(byId.wis, WORKED_EXAMPLE.outputs.finals.wis);
    assert.equal(byId.cha, WORKED_EXAMPLE.outputs.finals.cha);
  });
});
