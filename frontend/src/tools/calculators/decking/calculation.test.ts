import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateDecking,
  countBoards,
  countFasteners,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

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

  it('locks WORKED_EXAMPLE to the engine', () => {
    const result = calculateDecking(WORKED_EXAMPLE.inputs);
    assert.equal(result.deckAreaFt2, WORKED_EXAMPLE.outputs.deckAreaFt2);
    assert.equal(result.boardAreaFt2, WORKED_EXAMPLE.outputs.boardAreaFt2);
    assert.equal(result.boards, WORKED_EXAMPLE.outputs.boards);
    assert.equal(result.fasteners, WORKED_EXAMPLE.outputs.fasteners);
    assert.equal(result.fastenerType, WORKED_EXAMPLE.outputs.fastenerType);
    assert.equal(result.boardsCost, WORKED_EXAMPLE.outputs.boardsCost);
    assert.equal(result.fastenersCost, WORKED_EXAMPLE.outputs.fastenersCost);
    assert.equal(result.otherCosts, WORKED_EXAMPLE.outputs.otherCosts);
    assert.equal(result.totalCost, WORKED_EXAMPLE.outputs.totalCost);
    assert.equal(result.interpretation, WORKED_EXAMPLE.outputs.interpretation);
  });
});
