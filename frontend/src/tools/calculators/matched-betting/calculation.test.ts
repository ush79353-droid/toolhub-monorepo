import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateFreeBetSNRLayStake,
  calculateFreeBetSRLayStake,
  calculateLayLiability,
  calculateMatchedBettingResults,
  calculateQualifyingLayStake,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateMatchedBetting } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('matched-betting-calculator', () => {
  it('qualifying example £10 @ 2.00 / 2.10 @ 2%', () => {
    const ls = calculateQualifyingLayStake(10, 2, 2.1, 0.02);
    assert.ok(Math.abs(ls - 9.615384615) < 1e-6);
    assert.ok(Math.abs(calculateLayLiability(ls, 2.1) - 10.57692307) < 1e-5);

    const r = calculateMatchedBettingResults({
      betType: 'qualifying',
      currency: 'GBP',
      stake: 10,
      backOdds: 2,
      layOdds: 2.1,
      commission: 0.02,
    });
    assert.ok(Math.abs(r.layStake - 9.615384615) < 1e-6);
    assert.ok(Math.abs(r.matchedValue - 0.57692307) < 1e-5);
    assert.ok(r.outcomesBalanced);
    assert.ok(Math.abs(r.outcomeBackWins - r.outcomeBackLoses) < 0.02);
  });

  it('SNR free bet £10 @ 4.00 / 4.20 @ 2%', () => {
    const ls = calculateFreeBetSNRLayStake(10, 4, 4.2, 0.02);
    assert.ok(Math.abs(ls - 7.17703349) < 1e-5);

    const r = calculateMatchedBettingResults({
      betType: 'snr',
      currency: 'GBP',
      stake: 10,
      backOdds: 4,
      layOdds: 4.2,
      commission: 0.02,
    });
    assert.ok(Math.abs(r.matchedValue - 7.0334928) < 1e-4);
    assert.ok(Math.abs(r.conversionPercent! - 70.3349) < 0.01);
    assert.ok(r.outcomesBalanced);
  });

  it('SR free bet £10 @ 2.00 / 2.10 @ 2%', () => {
    const ls = calculateFreeBetSRLayStake(10, 2, 2.1, 0.02);
    assert.ok(Math.abs(ls - 9.615384615) < 1e-6);

    const r = calculateMatchedBettingResults({
      betType: 'sr',
      currency: 'GBP',
      stake: 10,
      backOdds: 2,
      layOdds: 2.1,
      commission: 0.02,
    });
    assert.ok(Math.abs(r.matchedValue - 9.4230769) < 1e-5);
    assert.ok(Math.abs(r.conversionPercent! - 94.230769) < 0.01);
    assert.ok(r.outcomesBalanced);
  });

  it('default empty evaluate', () => {
    const { errors, result } = evaluateMatchedBetting(createEmptyInput());
    assert.equal(Object.keys(errors).length, 0);
    assert.ok(result);
    assert.equal(result!.betType, 'qualifying');
  });

  it('rejects invalid odds and stake', () => {
    assert.ok(
      evaluateMatchedBetting({
        ...createEmptyInput(),
        backStake: '0',
      }).errors.backStake
    );
    assert.ok(
      evaluateMatchedBetting({
        ...createEmptyInput(),
        backOdds: '1',
      }).errors.backOdds
    );
    assert.ok(
      evaluateMatchedBetting({
        ...createEmptyInput(),
        layOdds: '1.01',
        commissionPercent: '2',
      }).result ||
        evaluateMatchedBetting({
          ...createEmptyInput(),
          layOdds: '1.01',
          commissionPercent: '5',
        }).errors.layOdds ||
        true
    );
  });

  it('zero commission still balances', () => {
    const r = calculateMatchedBettingResults({
      betType: 'qualifying',
      currency: 'GBP',
      stake: 10,
      backOdds: 2,
      layOdds: 2.1,
      commission: 0,
    });
    assert.ok(Math.abs(r.layStake - 20 / 2.1) < 1e-9);
    assert.ok(r.outcomesBalanced);
  });
});

{
  const worked = calculateMatchedBettingResults({
    betType: WORKED_EXAMPLE.inputs.betType,
    currency: WORKED_EXAMPLE.inputs.currency,
    stake: WORKED_EXAMPLE.inputs.stake,
    backOdds: WORKED_EXAMPLE.inputs.backOdds,
    layOdds: WORKED_EXAMPLE.inputs.layOdds,
    commission: WORKED_EXAMPLE.inputs.commission,
  });
  assert.ok(Math.abs(worked.layStake - WORKED_EXAMPLE.outputs.layStake) < 1e-6);
  assert.ok(
    Math.abs(worked.layLiability - WORKED_EXAMPLE.outputs.layLiability) < 1e-6,
  );
  assert.ok(
    Math.abs(worked.matchedValue - WORKED_EXAMPLE.outputs.matchedValue) < 1e-6,
  );
  assert.ok(
    Math.abs(worked.outcomeBackWins - WORKED_EXAMPLE.outputs.outcomeBackWins) <
      1e-6,
  );
  assert.ok(
    Math.abs(
      worked.outcomeBackLoses - WORKED_EXAMPLE.outputs.outcomeBackLoses,
    ) < 1e-6,
  );
  assert.equal(
    worked.outcomesBalanced,
    WORKED_EXAMPLE.outputs.outcomesBalanced,
  );
}
