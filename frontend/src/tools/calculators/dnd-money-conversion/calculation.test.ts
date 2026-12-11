import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  breakCopperIntoCoins,
  calculateConvert,
  calculateExchange,
  calculateSplit,
  copperToCoin,
  exchangeCoins,
  purseToCopper,
} from './calculation';
import { createBlankInput, createEmptyInput } from './types';
import { evaluateDndMoney } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('dnd-money-conversion', () => {
  it('base rates', () => {
    assert.equal(purseToCopper({ cp: 1, sp: 0, ep: 0, gp: 0, pp: 0 }), 1);
    assert.equal(purseToCopper({ cp: 0, sp: 1, ep: 0, gp: 0, pp: 0 }), 10);
    assert.equal(purseToCopper({ cp: 0, sp: 0, ep: 1, gp: 0, pp: 0 }), 50);
    assert.equal(purseToCopper({ cp: 0, sp: 0, ep: 0, gp: 1, pp: 0 }), 100);
    assert.equal(purseToCopper({ cp: 0, sp: 0, ep: 0, gp: 0, pp: 1 }), 1000);
  });

  it('fixture exchanges', () => {
    assert.equal(exchangeCoins(10, 'gp', 'sp'), 100);
    assert.equal(exchangeCoins(2, 'pp', 'gp'), 20);
    assert.equal(exchangeCoins(1, 'ep', 'sp'), 5);
    assert.equal(exchangeCoins(100, 'cp', 'sp'), 10);
    assert.equal(exchangeCoins(5, 'gp', 'sp'), 50);
    assert.equal(exchangeCoins(3, 'ep', 'sp'), 15);
    assert.equal(exchangeCoins(100, 'cp', 'gp'), 1);
    assert.equal(exchangeCoins(5, 'pp', 'gp'), 50);
  });

  it('reverse and same denomination', () => {
    assert.equal(exchangeCoins(100, 'sp', 'gp'), 10);
    assert.equal(exchangeCoins(7, 'gp', 'gp'), 7);
    assert.equal(copperToCoin(1000, 'pp'), 1);
    assert.equal(copperToCoin(1000, 'ep'), 20);
  });

  it('convert purse 10 GP', () => {
    const r = calculateConvert({ cp: 0, sp: 0, ep: 0, gp: 10, pp: 0 });
    assert.equal(r.totalCp, 1000);
    assert.equal(r.equivalents.sp, 100);
    assert.equal(r.equivalents.cp, 1000);
    assert.equal(r.equivalents.pp, 1);
  });

  it('split 100 GP among 4', () => {
    const r = calculateSplit(
      { cp: 0, sp: 0, ep: 0, gp: 100, pp: 0 },
      4
    );
    assert.equal(r.totalCp, 10_000);
    assert.equal(r.perPlayerCpExact, 2500);
    assert.equal(r.perPlayerCpFloor, 2500);
    assert.equal(r.remainderCp, 0);
    assert.equal(r.perPlayerCoins.pp, 2);
    assert.equal(r.perPlayerCoins.gp, 5);
  });

  it('split with remainder', () => {
    const r = calculateSplit(
      { cp: 0, sp: 0, ep: 0, gp: 10, pp: 0 },
      3
    );
    assert.equal(r.totalCp, 1000);
    assert.equal(r.perPlayerCpFloor, 333);
    assert.equal(r.remainderCp, 1);
    assert.equal(
      r.perPlayerCpFloor * 3 + r.remainderCp,
      r.totalCp
    );
  });

  it('greedy breakdown', () => {
    assert.deepEqual(breakCopperIntoCoins(1234), {
      pp: 1,
      gp: 2,
      ep: 0,
      sp: 3,
      cp: 4,
    });
  });

  it('evaluate defaults and blank', () => {
    const ok = evaluateDndMoney(createEmptyInput());
    assert.equal(ok.result?.mode, 'convert');
    if (ok.result?.mode === 'convert') {
      assert.equal(ok.result.totalCp, 1000);
    }
    const blank = evaluateDndMoney(createBlankInput());
    assert.equal(blank.result, null);

    const ex = evaluateDndMoney({
      ...createEmptyInput(),
      mode: 'exchange',
    });
    assert.equal(ex.result?.mode, 'exchange');
    if (ex.result?.mode === 'exchange') {
      assert.equal(ex.result.result, 100);
    }
  });

  it('calculateExchange helper', () => {
    const r = calculateExchange(10, 'gp', 'sp');
    assert.equal(r.result, 100);
  });
});

describe('worked example lock', () => {
  it('matches WORKED_EXAMPLE literals', () => {
    const result = exchangeCoins(
      WORKED_EXAMPLE.inputs.amount,
      WORKED_EXAMPLE.inputs.from,
      WORKED_EXAMPLE.inputs.to,
    );
    assert.equal(result, WORKED_EXAMPLE.outputs.result);
  });
});
