import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateBoardAndBatten,
  countBattens,
  countBoards,
  countFurringRows,
} from './calculation';
import { createDefaultInput } from './types';
import { validateBoardAndBattenInput } from './validation';

describe('Omni board-and-batten fixture', () => {
  it('3 m × 5 m · board 5 cm · spacing 8 cm → 24 / 23', () => {
    assert.equal(countBoards(3, 0.05, 0.08), 24);
    assert.equal(countBattens(24), 23);
    assert.equal(countFurringRows(5, 0.6), 9);

    const r = calculateBoardAndBatten({
      wallWidthM: 3,
      wallHeightM: 5,
      boardWidthM: 0.05,
      spacingM: 0.08,
      doorCount: 0,
      doorWidthM: 0,
      doorHeightM: 0,
      windowCount: 0,
      windowWidthM: 0,
      windowHeightM: 0,
      furringOcM: 0.6,
      trimCount: 2,
    });
    assert.equal(r.boards, 24);
    assert.equal(r.battens, 23);
    assert.equal(r.boardMaterialM, 120);
    assert.equal(r.battenMaterialM, 115);
    assert.equal(r.furringRows, 9);
    assert.equal(r.trimMaterialM, 6);
  });

  it('FAQ 7×8 m · 9/12 cm → 34 / 33', () => {
    const r = calculateBoardAndBatten({
      wallWidthM: 7,
      wallHeightM: 8,
      boardWidthM: 0.09,
      spacingM: 0.12,
      doorCount: 0,
      doorWidthM: 0,
      doorHeightM: 0,
      windowCount: 0,
      windowWidthM: 0,
      windowHeightM: 0,
      furringOcM: 0.6,
      trimCount: 2,
    });
    assert.equal(r.boards, 34);
    assert.equal(r.battens, 33);
    assert.equal(r.boardMaterialM, 272);
    assert.equal(r.battenMaterialM, 264);
  });
});

describe('validation', () => {
  it('blank → no result', () => {
    assert.equal(
      validateBoardAndBattenInput(createDefaultInput()).result,
      null,
    );
  });
});
