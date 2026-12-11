import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateBoardOnBoardFence,
  countBoardOnBoardPickets,
  countPosts,
  countSections,
  lengthToMeters,
} from './calculation';
import { createDefaultInput } from './types';
import { validateBoardOnBoardFenceInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('board-on-board pickets', () => {
  it('8 ft · 5.5 in · 1.5 in overlap → 24', () => {
    const L = lengthToMeters(8, 'ft');
    const w = lengthToMeters(5.5, 'in');
    const o = lengthToMeters(1.5, 'in');
    assert.equal(countBoardOnBoardPickets(L, w, o), 24);
  });

  it('8 ft · 3.5 in · 1 in overlap → 38', () => {
    const L = lengthToMeters(8, 'ft');
    const w = lengthToMeters(3.5, 'in');
    const o = lengthToMeters(1, 'in');
    assert.equal(countBoardOnBoardPickets(L, w, o), 38);
  });
});

describe('sections and posts', () => {
  it('10 m fence · 2.5 m spacing → 4 sections / 5 posts', () => {
    assert.equal(countSections(10, 2.5), 4);
    assert.equal(countPosts(4), 5);
  });
});

describe('validation', () => {
  it('blank → no result', () => {
    assert.equal(
      validateBoardOnBoardFenceInput(createDefaultInput()).result,
      null,
    );
  });
});

const worked = calculateBoardOnBoardFence({ ...WORKED_EXAMPLE.inputs });
assert.equal(worked.sections, WORKED_EXAMPLE.outputs.sections);
assert.equal(worked.posts, WORKED_EXAMPLE.outputs.posts);
assert.equal(worked.rails, WORKED_EXAMPLE.outputs.rails);
assert.equal(worked.pickets, WORKED_EXAMPLE.outputs.pickets);
assert.ok(
  Math.abs(worked.recommendedOverlapM - WORKED_EXAMPLE.outputs.recommendedOverlapM) < 1e-6,
);
assert.ok(
  Math.abs(worked.postLengthTotalM - WORKED_EXAMPLE.outputs.postLengthTotalM) < 1e-6,
);
