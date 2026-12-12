import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildUnionIntersectionResult,
  formatSet,
  normalizeElement,
  parseSet,
  setComplement,
  setDifference,
  setIntersection,
  setSymmetricDifference,
  setUnion,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('normalizeElement / parseSet', () => {
  it('normalizes 2 and 2.0 as the same element', () => {
    assert.equal(normalizeElement('2'), '2');
    assert.equal(normalizeElement('2.0'), '2');
    const p = parseSet('1, 1, 2, 2.0, 3');
    assert.deepEqual(p.elements, ['1', '2', '3']);
    assert.equal(p.duplicatesRemoved, 2);
  });

  it('parses empty set tokens', () => {
    assert.deepEqual(parseSet('{}').elements, []);
    assert.deepEqual(parseSet('∅').elements, []);
  });
});

describe('set operations — prompt tests 1–12', () => {
  it('Test 1 — basic union', () => {
    const r = setUnion(['1', '2', '3'], ['3', '4', '5']);
    assert.deepEqual(r, ['1', '2', '3', '4', '5']);
  });

  it('Test 2 — basic intersection', () => {
    const r = setIntersection(['1', '2', '3', '4'], ['3', '4', '5', '6']);
    assert.deepEqual(r, ['3', '4']);
  });

  it('Test 3 — set difference', () => {
    assert.deepEqual(
      setDifference(['1', '2', '3', '4'], ['3', '4', '5']),
      ['1', '2'],
    );
  });

  it('Test 4 — reverse difference', () => {
    assert.deepEqual(
      setDifference(['3', '4', '5'], ['1', '2', '3', '4']),
      ['5'],
    );
  });

  it('Test 5 — symmetric difference', () => {
    assert.deepEqual(
      setSymmetricDifference(['1', '2', '3', '4'], ['3', '4', '5']),
      ['1', '2', '5'],
    );
  });

  it('Test 6 — disjoint sets', () => {
    assert.deepEqual(setIntersection(['1', '2'], ['3', '4']), []);
    assert.equal(formatSet([]), '∅');
  });

  it('Test 7 — identical sets', () => {
    const A = ['1', '2', '3'];
    assert.deepEqual(setUnion(A, A), A);
    assert.deepEqual(setIntersection(A, A), A);
  });

  it('Test 8 — empty set', () => {
    assert.deepEqual(setUnion([], ['1', '2', '3']), ['1', '2', '3']);
    assert.deepEqual(setIntersection([], ['1', '2', '3']), []);
  });

  it('Test 9 — complement', () => {
    const { result, missing } = setComplement(
      ['1', '2', '3', '4', '5', '6'],
      ['1', '2', '3'],
    );
    assert.deepEqual(missing, []);
    assert.deepEqual(result, ['4', '5', '6']);
  });

  it('Test 10 — three-set union', () => {
    assert.deepEqual(
      setUnion(['1', '2'], ['2', '3'], ['3', '4']),
      ['1', '2', '3', '4'],
    );
  });

  it('Test 11 — three-set intersection', () => {
    assert.deepEqual(
      setIntersection(
        ['1', '2', '3', '4'],
        ['2', '3', '4', '5'],
        ['3', '4', '6'],
      ),
      ['3', '4'],
    );
  });

  it('Test 12 — duplicate elements', () => {
    const A = parseSet('1, 1, 2, 2, 3').elements;
    const B = parseSet('2, 3, 3, 4').elements;
    assert.deepEqual(setUnion(A, B), ['1', '2', '3', '4']);
    assert.deepEqual(setIntersection(A, B), ['2', '3']);
  });
});

describe('buildUnionIntersectionResult', () => {
  it('builds default union example', () => {
    const built = buildUnionIntersectionResult(
      'union',
      [
        ['1', '2', '3', '4', '5'],
        ['3', '4', '5', '6', '7'],
      ],
      null,
    );
    assert.ok(!('error' in built));
    if ('error' in built) return;
    assert.equal(built.formattedResult, '{1, 2, 3, 4, 5, 6, 7}');
    assert.equal(built.resultCardinality, 7);
    assert.deepEqual(built.intersectionAB, ['3', '4', '5']);
  });

  it('rejects complement when A not subset of U', () => {
    const built = buildUnionIntersectionResult(
      'complement',
      [['1', '2', '9']],
      ['1', '2', '3'],
    );
    assert.ok('error' in built);
  });

  it('computes complement when valid', () => {
    const built = buildUnionIntersectionResult(
      'complement',
      [['1', '2', '3']],
      ['1', '2', '3', '4', '5', '6'],
    );
    assert.ok(!('error' in built));
    if ('error' in built) return;
    assert.deepEqual(built.resultElements, ['4', '5', '6']);
  });

  it('WORKED_EXAMPLE matches engine', () => {
    const built = buildUnionIntersectionResult(
      WORKED_EXAMPLE.inputs.operation,
      [WORKED_EXAMPLE.inputs.setA, WORKED_EXAMPLE.inputs.setB],
      null,
    );
    assert.ok(!('error' in built));
    if ('error' in built) return;
    assert.equal(built.formattedResult, WORKED_EXAMPLE.outputs.formattedResult);
    assert.equal(built.resultCardinality, WORKED_EXAMPLE.outputs.resultCardinality);
    assert.deepEqual(built.intersectionAB, WORKED_EXAMPLE.outputs.intersectionAB);
    assert.equal(built.primaryResult, WORKED_EXAMPLE.outputs.primaryResult);
  });
});
