import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateBoardFoot } from './calculation';

describe('board-foot', () => {
  it('Omni sample 5 × 1.25×10×8 ft → ≈41.6667 BF', () => {
    const r = calculateBoardFoot({
      boardCount: 5,
      thicknessIn: 1.25,
      widthIn: 10,
      lengthIn: 8 * 12,
      pricePerBfPkr: 4.15,
    });
    assert.ok(Math.abs(r.boardFeetPerBoard - 8.333333) < 1e-5);
    assert.ok(Math.abs(r.totalBoardFeet - 41.666667) < 1e-5);
    assert.ok(Math.abs((r.totalCostPkr ?? 0) - 172.92) < 0.02);
  });

  it('1×6×8 ft → 4 BF', () => {
    const r = calculateBoardFoot({
      boardCount: 1,
      thicknessIn: 1,
      widthIn: 6,
      lengthIn: 96,
    });
    assert.equal(r.totalBoardFeet, 4);
  });

  it('rejects non-integer board count', () => {
    assert.throws(() =>
      calculateBoardFoot({
        boardCount: 1.5,
        thicknessIn: 1,
        widthIn: 6,
        lengthIn: 96,
      }),
    );
  });
});
