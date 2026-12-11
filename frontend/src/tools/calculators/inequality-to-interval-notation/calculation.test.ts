/**
 * Inequality ↔ Interval Notation — acceptance cases.
 */

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  convertCompoundAnd,
  convertInequalityToInterval,
  convertIntervalToInequality,
  convertSimple,
  parseIntervalNotation,
  parseOneInterval,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('inequality-to-interval-notation', () => {
  it('converts simple inequalities', () => {
    assert.equal(
      convertInequalityToInterval('simple', { simpleOp: 'lt', bound: 5 })
        .intervalNotation,
      '(−∞,5)',
    );
    assert.equal(
      convertInequalityToInterval('simple', { simpleOp: 'lte', bound: 5 })
        .intervalNotation,
      '(−∞,5]',
    );
    assert.equal(
      convertInequalityToInterval('simple', { simpleOp: 'gt', bound: 3 })
        .intervalNotation,
      '(3,∞)',
    );
    assert.equal(
      convertInequalityToInterval('simple', { simpleOp: 'gte', bound: 3 })
        .intervalNotation,
      '[3,∞)',
    );
  });

  it('converts compound AND with mixed endpoints', () => {
    assert.equal(
      convertCompoundAnd(2, 'lt', 'lt', 8).rays.length &&
        convertInequalityToInterval('compound-and', {
          low: 2,
          lowOp: 'lt',
          highOp: 'lt',
          high: 8,
        }).intervalNotation,
      '(2,8)',
    );
    assert.equal(
      convertInequalityToInterval('compound-and', {
        low: 2,
        lowOp: 'lte',
        highOp: 'lte',
        high: 8,
      }).intervalNotation,
      '[2,8]',
    );
    assert.equal(
      convertInequalityToInterval('compound-and', {
        low: 2,
        lowOp: 'lt',
        highOp: 'lte',
        high: 8,
      }).intervalNotation,
      '(2,8]',
    );
    assert.equal(
      convertInequalityToInterval('compound-and', {
        low: 2,
        lowOp: 'lte',
        highOp: 'lt',
        high: 8,
      }).intervalNotation,
      '[2,8)',
    );
    assert.equal(
      convertInequalityToInterval('compound-and', {
        low: -4,
        lowOp: 'lt',
        highOp: 'lte',
        high: 6,
      }).intervalNotation,
      '(−4,6]',
    );
  });

  it('converts OR unions', () => {
    const r = convertInequalityToInterval('compound-or', {
      leftOp: 'lt',
      leftBound: -2,
      rightOp: 'gt',
      rightBound: 3,
    });
    assert.equal(r.intervalNotation, '(−∞,−2) ∪ (3,∞)');
  });

  it('parses interval notation reverse', () => {
    const a = convertIntervalToInequality('(-∞,5)');
    assert.ok(!('error' in a));
    if (!('error' in a)) {
      assert.equal(a.inequalityDisplay, 'x < 5');
    }
    const b = convertIntervalToInequality('(-∞,5]');
    assert.ok(!('error' in b));
    if (!('error' in b)) assert.equal(b.inequalityDisplay, 'x ≤ 5');

    const c = convertIntervalToInequality('(3,∞)');
    assert.ok(!('error' in c));
    if (!('error' in c)) assert.equal(c.inequalityDisplay, 'x > 3');

    const d = convertIntervalToInequality('[3,∞)');
    assert.ok(!('error' in d));
    if (!('error' in d)) assert.equal(d.inequalityDisplay, 'x ≥ 3');

    const e = convertIntervalToInequality('(2,8]');
    assert.ok(!('error' in e));
    if (!('error' in e)) assert.equal(e.inequalityDisplay, '2 < x ≤ 8');

    const f = convertIntervalToInequality('[2,8)');
    assert.ok(!('error' in f));
    if (!('error' in f)) assert.equal(f.inequalityDisplay, '2 ≤ x < 8');
  });

  it('parses unions and rejects bracketed infinity', () => {
    const u = parseIntervalNotation('(-∞,-2) U (3,∞)');
    assert.equal(u.rays.length, 2);
    assert.equal(parseOneInterval('[-∞,5)'), null);
    assert.equal(parseOneInterval('(3,∞]'), null);
  });

  it('handles empty and singleton', () => {
    assert.equal(convertSimple('lt', 0).rays[0]!.rightInclusive, false);
    const empty = convertCompoundAnd(5, 'lt', 'lt', 5);
    assert.equal(empty.rays.length, 0);
    const point = convertCompoundAnd(5, 'lte', 'lte', 5);
    assert.equal(point.rays.length, 1);
  });
});

const example = convertInequalityToInterval(WORKED_EXAMPLE.inputs.kind, {
  simpleOp: WORKED_EXAMPLE.inputs.simpleOp,
  bound: WORKED_EXAMPLE.inputs.bound,
});
assert.equal(example.inequalityDisplay, WORKED_EXAMPLE.outputs.inequalityDisplay);
assert.equal(example.intervalNotation, WORKED_EXAMPLE.outputs.intervalNotation);
assert.equal(example.primaryResult, WORKED_EXAMPLE.outputs.primaryResult);
assert.equal(example.empty, WORKED_EXAMPLE.outputs.empty);
assert.equal(example.allReals, WORKED_EXAMPLE.outputs.allReals);
assert.equal(example.endpointSummary, WORKED_EXAMPLE.outputs.endpointSummary);

console.log('inequality-to-interval-notation/calculation.test.ts: ok');
