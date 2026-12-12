import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculatePokerEV,
  generatePokerEvResult,
  getEVStatus,
} from './calculation';
import { createBlankInput, createEmptyInput } from './types';
import { evaluatePokerEv } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('poker-ev-calculator', () => {
  it('60%/500 vs 40%/200 → EV 220 positive', () => {
    assert.equal(calculatePokerEV(60, 500, 40, 200), 220);
    const r = generatePokerEvResult({
      winChancePercent: 60,
      winProfit: 500,
      loseChancePercent: 40,
      loseAmount: 200,
      currency: 'PKR',
    });
    assert.equal(r.winContribution, 300);
    assert.equal(r.loseContribution, 80);
    assert.equal(r.expectedValue, 220);
    assert.equal(r.status, 'positive');
  });

  it('negative and break-even EV', () => {
    assert.equal(calculatePokerEV(30, 100, 70, 100), -40);
    assert.equal(getEVStatus(-40), 'negative');
    assert.equal(calculatePokerEV(50, 100, 50, 100), 0);
    assert.equal(getEVStatus(0), 'breakeven');
  });

  it('zero win chance', () => {
    assert.equal(calculatePokerEV(0, 100, 100, 50), -50);
  });

  it('evaluate default fixture; rejects non-100% probs', () => {
    const ok = evaluatePokerEv(createEmptyInput());
    assert.ok(ok.result);
    assert.equal(ok.result!.expectedValue, 220);

    const bad = evaluatePokerEv({
      ...createEmptyInput(),
      winChance: '60',
      loseChance: '50',
    });
    assert.equal(bad.result, null);
    assert.ok(bad.errors.form);

    const blank = evaluatePokerEv(createBlankInput());
    assert.equal(blank.result, null);
  });

  it('worked example literals match engine', () => {
    const r = generatePokerEvResult({
      winChancePercent: WORKED_EXAMPLE.inputs.winChancePercent,
      winProfit: WORKED_EXAMPLE.inputs.winProfit,
      loseChancePercent: WORKED_EXAMPLE.inputs.loseChancePercent,
      loseAmount: WORKED_EXAMPLE.inputs.loseAmount,
      currency: 'PKR',
    });
    assert.equal(r.winContribution, WORKED_EXAMPLE.outputs.winContribution);
    assert.equal(r.loseContribution, WORKED_EXAMPLE.outputs.loseContribution);
    assert.equal(r.expectedValue, WORKED_EXAMPLE.outputs.expectedValue);
    assert.equal(r.status, WORKED_EXAMPLE.outputs.status);
  });
});
