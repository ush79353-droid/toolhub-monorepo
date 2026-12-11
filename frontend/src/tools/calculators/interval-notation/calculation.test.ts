/**
 * Interval Notation Calculator — acceptance cases.
 */

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  convertCompoundJoin,
  convertInequalityToInterval,
  convertIntervalToInequality,
  intersectRays,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('interval-notation', () => {
  it('converts one-sided inequalities', () => {
    assert.equal(
      convertInequalityToInterval('one-sided', {
        simpleOp: 'lt',
        bound: 5,
      }).intervalNotation,
      '(−∞,5)',
    );
    assert.equal(
      convertInequalityToInterval('one-sided', {
        simpleOp: 'lte',
        bound: 5,
      }).intervalNotation,
      '(−∞,5]',
    );
    assert.equal(
      convertInequalityToInterval('one-sided', {
        simpleOp: 'gt',
        bound: 3,
      }).intervalNotation,
      '(3,∞)',
    );
    assert.equal(
      convertInequalityToInterval('one-sided', {
        simpleOp: 'gte',
        bound: 3,
      }).intervalNotation,
      '[3,∞)',
    );
  });

  it('converts two-sided inequalities', () => {
    assert.equal(
      convertInequalityToInterval('two-sided', {
        low: 2,
        lowOp: 'lt',
        highOp: 'lt',
        high: 8,
      }).intervalNotation,
      '(2,8)',
    );
    assert.equal(
      convertInequalityToInterval('two-sided', {
        low: 2,
        lowOp: 'lte',
        highOp: 'lte',
        high: 8,
      }).intervalNotation,
      '[2,8]',
    );
    assert.equal(
      convertInequalityToInterval('two-sided', {
        low: 2,
        lowOp: 'lt',
        highOp: 'lte',
        high: 8,
      }).intervalNotation,
      '(2,8]',
    );
    assert.equal(
      convertInequalityToInterval('two-sided', {
        low: 2,
        lowOp: 'lte',
        highOp: 'lt',
        high: 8,
      }).intervalNotation,
      '[2,8)',
    );
    assert.equal(
      convertInequalityToInterval('two-sided', {
        low: -4,
        lowOp: 'lt',
        highOp: 'lte',
        high: 6,
      }).intervalNotation,
      '(−4,6]',
    );
  });

  it('handles compound AND and OR', () => {
    const and = convertCompoundJoin('gt', 2, 'and', 'lte', 8);
    assert.equal(
      convertInequalityToInterval('compound', {
        leftOp: 'gt',
        leftBound: 2,
        compoundJoin: 'and',
        rightOp: 'lte',
        rightBound: 8,
      }).intervalNotation,
      '(2,8]',
    );
    assert.ok(and.rays.length === 1);

    const or = convertInequalityToInterval('compound', {
      leftOp: 'lt',
      leftBound: -2,
      compoundJoin: 'or',
      rightOp: 'gt',
      rightBound: 4,
    });
    assert.equal(or.intervalNotation, '(−∞,−2) ∪ (4,∞)');
  });

  it('intersects rays for AND', () => {
    const r = intersectRays(
      {
        left: 2,
        leftInclusive: false,
        right: null,
        rightInclusive: false,
      },
      {
        left: null,
        leftInclusive: false,
        right: 8,
        rightInclusive: true,
      },
    );
    assert.equal(r.length, 1);
    assert.equal(r[0]!.left, 2);
    assert.equal(r[0]!.right, 8);
    assert.equal(r[0]!.leftInclusive, false);
    assert.equal(r[0]!.rightInclusive, true);
  });

  it('reverses interval notation', () => {
    const a = convertIntervalToInequality('(2,8]');
    assert.ok(!('error' in a));
    if (!('error' in a)) {
      assert.equal(a.inequalityDisplay, '2 < x ≤ 8');
      assert.equal(a.intervalNotation, '(2,8]');
    }
  });
});

const worked = convertInequalityToInterval(WORKED_EXAMPLE.inputs.kind, {
  simpleOp: WORKED_EXAMPLE.inputs.simpleOp,
  bound: WORKED_EXAMPLE.inputs.bound,
});
assert.equal(worked.inequalityDisplay, WORKED_EXAMPLE.outputs.inequalityDisplay);
assert.equal(worked.intervalNotation, WORKED_EXAMPLE.outputs.intervalNotation);
assert.equal(worked.primaryResult, WORKED_EXAMPLE.outputs.primaryResult);
assert.equal(worked.empty, WORKED_EXAMPLE.outputs.empty);
assert.equal(worked.allReals, WORKED_EXAMPLE.outputs.allReals);
assert.equal(worked.endpointSummary, WORKED_EXAMPLE.outputs.endpointSummary);
