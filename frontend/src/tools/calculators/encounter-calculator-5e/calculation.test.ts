import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  adjustedMultiplier,
  baseMultiplierForCount,
  calculateEncounter,
  classifyDifficulty,
  sumPartyThresholds,
  totalMonsterXp,
  xpForCr,
} from './calculation';
import { createBlankInput, createEmptyInput, createMonster, createPlayer } from './types';
import { evaluateEncounter } from './validation';

describe('encounter-calculator-5e', () => {
  it('mixed-level party thresholds', () => {
    const t = sumPartyThresholds([3, 4, 5]);
    assert.equal(t.easy, 75 + 125 + 250);
    assert.equal(t.medium, 150 + 250 + 500);
    assert.equal(t.hard, 225 + 375 + 750);
    assert.equal(t.deadly, 400 + 500 + 1100);
  });

  it('CR XP map samples', () => {
    assert.equal(xpForCr('0'), 10);
    assert.equal(xpForCr('1/8'), 25);
    assert.equal(xpForCr('1/2'), 100);
    assert.equal(xpForCr('1'), 200);
    assert.equal(xpForCr('5'), 1800);
    assert.equal(xpForCr('30'), 155000);
  });

  it('monster XP sum', () => {
    const { baseXp, monsterCount } = totalMonsterXp([
      { cr: '1', quantity: 3 },
    ]);
    assert.equal(baseXp, 600);
    assert.equal(monsterCount, 3);
  });

  it('base multipliers by count', () => {
    assert.equal(baseMultiplierForCount(1), 1);
    assert.equal(baseMultiplierForCount(2), 1.5);
    assert.equal(baseMultiplierForCount(3), 2);
    assert.equal(baseMultiplierForCount(6), 2);
    assert.equal(baseMultiplierForCount(7), 2.5);
    assert.equal(baseMultiplierForCount(10), 2.5);
    assert.equal(baseMultiplierForCount(11), 3);
    assert.equal(baseMultiplierForCount(14), 3);
    assert.equal(baseMultiplierForCount(15), 4);
  });

  it('party-size multiplier steps', () => {
    // 3 monsters → ×2 for party 3–5
    assert.equal(adjustedMultiplier(3, 4), 2);
    // party of 2 → one step up → ×2.5
    assert.equal(adjustedMultiplier(3, 2), 2.5);
    // party of 6 → one step down → ×1.5
    assert.equal(adjustedMultiplier(3, 6), 1.5);
    // clamp low: 1 monster party 6 → still ×1
    assert.equal(adjustedMultiplier(1, 6), 1);
    // clamp high: 15 monsters party 2 → still ×4
    assert.equal(adjustedMultiplier(15, 2), 4);
  });

  it('worked example 3×CR1 vs 4×L3', () => {
    const r = calculateEncounter({
      levels: [3, 3, 3, 3],
      monsters: [{ cr: '1', quantity: 3 }],
    });
    assert.equal(r.baseMonsterXp, 600);
    assert.equal(r.multiplier, 2);
    assert.equal(r.adjustedXp, 1200);
    assert.equal(r.thresholds.easy, 300);
    assert.equal(r.thresholds.medium, 600);
    assert.equal(r.thresholds.hard, 900);
    assert.equal(r.thresholds.deadly, 1600);
    assert.equal(r.difficulty, 'hard');
  });

  it('difficulty boundaries', () => {
    const t = { easy: 100, medium: 200, hard: 300, deadly: 400 };
    assert.equal(classifyDifficulty(99, t), 'trivial');
    assert.equal(classifyDifficulty(100, t), 'easy');
    assert.equal(classifyDifficulty(199, t), 'easy');
    assert.equal(classifyDifficulty(200, t), 'medium');
    assert.equal(classifyDifficulty(300, t), 'hard');
    assert.equal(classifyDifficulty(400, t), 'deadly');
  });

  it('evaluate default and blank', () => {
    const ok = evaluateEncounter(createEmptyInput());
    assert.equal(ok.result?.difficulty, 'hard');
    const blank = evaluateEncounter(createBlankInput());
    assert.equal(blank.result, null);
  });

  it('rejects invalid level/qty', () => {
    const bad = evaluateEncounter({
      ...createEmptyInput(),
      players: [createPlayer('99')],
      monsters: [createMonster('1', '0')],
    });
    assert.ok(bad.errors.player0);
    assert.ok(bad.errors.monster0Qty);
  });
});
