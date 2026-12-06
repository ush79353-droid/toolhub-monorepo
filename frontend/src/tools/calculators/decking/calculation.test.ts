import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateDecking,
  countBoards,
  countFasteners,
} from './calculation';

describe('Decking calculator', () => {
  it('Omni example: 20×13 ft, 8×0.5 ft board → 72 boards, 910 screws', () => {
    assert.equal(countBoards(260, 4), 72);
    assert.equal(countFasteners(260, 'screws'), 910);
    assert.equal(countFasteners(260, 'hidden'), 455);
    const result = calculateDecking({
      deckLengthFt: 20,
      deckWidthFt: 13,
      boardWidthFt: 0.5,
      boardLengthFt: 8,
      gapFt: 0,
      fastenerType: 'screws',
      boardPrice: 7,
      fastenerPackPrice: 98,
      otherCosts: 0,
    });
    assert.equal(result.boards, 72);
    assert.equal(result.fasteners, 910);
    assert.equal(result.totalCost, 72 * 7 + 98);
  });

  it('12×12 FAQ → 40 boards with 8×0.5 ft boards', () => {
    assert.equal(countBoards(144, 4), 40);
  });
});
