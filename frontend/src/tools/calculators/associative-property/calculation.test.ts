import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildAssociativeResult,
  calculateAdditionLHS,
  calculateAdditionRHS,
  calculateMultiplicationLHS,
  calculateMultiplicationRHS,
} from './calculation';
import { evaluateAssociative } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('addition — independent LHS/RHS', () => {
  it('Test 1 — a=2,b=3,c=4', () => {
    const L = calculateAdditionLHS(2, 3, 4, 0, 0, 0)!;
    const R = calculateAdditionRHS(2, 3, 4, 0, 0, 0)!;
    assert.equal(L.result, 9);
    assert.equal(R.result, 9);
    assert.equal(L.inner, 5);
    assert.equal(R.inner, 7);
  });

  it('Test 3 — negatives', () => {
    const r = buildAssociativeResult(
      'addition',
      -2,
      5,
      -3,
      '-2',
      '5',
      '-3',
    )!;
    assert.equal(r.lhs, 0);
    assert.equal(r.rhs, 0);
    assert.equal(r.equal, true);
  });

  it('Test 4 — decimals', () => {
    const r = buildAssociativeResult(
      'addition',
      1.5,
      2.5,
      3.5,
      '1.5',
      '2.5',
      '3.5',
    )!;
    assert.equal(r.lhs, 7.5);
    assert.equal(r.rhs, 7.5);
  });
});

describe('multiplication — independent LHS/RHS', () => {
  it('Test 2 — a=2,b=3,c=4', () => {
    const L = calculateMultiplicationLHS(2, 3, 4, 0, 0, 0)!;
    const R = calculateMultiplicationRHS(2, 3, 4, 0, 0, 0)!;
    assert.equal(L.result, 24);
    assert.equal(R.result, 24);
  });

  it('Test 5 — with zero', () => {
    const r = buildAssociativeResult(
      'multiplication',
      5,
      0,
      10,
      '5',
      '0',
      '10',
    )!;
    assert.equal(r.lhs, 0);
    assert.equal(r.rhs, 0);
  });

  it('Test 6 — negative multiplication', () => {
    const r = buildAssociativeResult(
      'multiplication',
      -2,
      3,
      4,
      '-2',
      '3',
      '4',
    )!;
    assert.equal(r.lhs, -24);
    assert.equal(r.rhs, -24);
  });
});

describe('validation / switching', () => {
  it('incomplete when empty', () => {
    const e = evaluateAssociative({
      operation: 'addition',
      a: '',
      b: '1',
      c: '2',
    });
    assert.equal(e.incomplete, true);
  });

  it('preserves values across operation in evaluate', () => {
    const add = evaluateAssociative({
      operation: 'addition',
      a: '2',
      b: '3',
      c: '4',
    });
    const mul = evaluateAssociative({
      operation: 'multiplication',
      a: '2',
      b: '3',
      c: '4',
    });
    assert.equal(add.result?.lhs, 9);
    assert.equal(mul.result?.lhs, 24);
  });

  it('locks WORKED_EXAMPLE', () => {
    const example = buildAssociativeResult(
      WORKED_EXAMPLE.inputs.operation,
      WORKED_EXAMPLE.inputs.a,
      WORKED_EXAMPLE.inputs.b,
      WORKED_EXAMPLE.inputs.c,
      WORKED_EXAMPLE.inputs.aRaw,
      WORKED_EXAMPLE.inputs.bRaw,
      WORKED_EXAMPLE.inputs.cRaw,
    );
    assert.ok(example);
    assert.equal(example!.lhsInner, WORKED_EXAMPLE.outputs.lhsInner);
    assert.equal(example!.lhs, WORKED_EXAMPLE.outputs.lhs);
    assert.equal(example!.rhsInner, WORKED_EXAMPLE.outputs.rhsInner);
    assert.equal(example!.rhs, WORKED_EXAMPLE.outputs.rhs);
    assert.equal(example!.equal, WORKED_EXAMPLE.outputs.equal);
    assert.equal(example!.formattedLhs, WORKED_EXAMPLE.outputs.formattedLhs);
    assert.equal(example!.formattedRhs, WORKED_EXAMPLE.outputs.formattedRhs);
    assert.equal(
      example!.primaryResult,
      WORKED_EXAMPLE.outputs.primaryResult,
    );
  });
});
