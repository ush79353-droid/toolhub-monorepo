/**
 * Subset calculator fixtures.
 * Run: npx tsx --test src/tools/calculators/subset/calculation.test.ts
 */

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildSubsetResult,
  calculateNumberOfProperSubsets,
  calculateNumberOfSubsets,
  generatePowerSet,
  generateProperSubsets,
  isProperSubsetOf,
  isSubsetOf,
  parseSet,
  setsEqual,
} from './calculation';
import { evaluateSubset } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('subset calculator', () => {
  it('Test 1 — three-element set: 8 subsets, 7 proper', () => {
    const els = ['1', '2', '3'];
    assert.equal(calculateNumberOfSubsets(3), 8);
    assert.equal(calculateNumberOfProperSubsets(3), 7);
    assert.equal(generatePowerSet(els).length, 8);
    assert.equal(generateProperSubsets(els).length, 7);
  });

  it('Test 2 — four-element set: 16 / 15', () => {
    assert.equal(calculateNumberOfSubsets(4), 16);
    assert.equal(calculateNumberOfProperSubsets(4), 15);
  });

  it('Test 3 — empty set: 1 subset, 0 proper', () => {
    assert.equal(calculateNumberOfSubsets(0), 1);
    assert.equal(calculateNumberOfProperSubsets(0), 0);
    assert.equal(generatePowerSet([]).length, 1);
    assert.equal(generateProperSubsets([]).length, 0);
  });

  it('parses braces and removes duplicates', () => {
    const p = parseSet('{1, 2, 2, 3, 3}');
    assert.deepEqual(p.elements, ['1', '2', '3']);
    assert.equal(p.duplicatesRemoved, 2);
  });

  it('explicit empty tokens', () => {
    assert.deepEqual(parseSet('∅').elements, []);
    assert.deepEqual(parseSet('{}').elements, []);
  });

  it('B ⊆ A and B ⊂ A checks', () => {
    const a = ['1', '2', '3'];
    assert.equal(isSubsetOf(['1', '2'], a).ok, true);
    assert.equal(isSubsetOf(['1', '4'], a).ok, false);
    assert.deepEqual(isSubsetOf(['1', '4'], a).missing, ['4']);
    assert.equal(isProperSubsetOf(['1', '2'], a).ok, true);
    assert.equal(isProperSubsetOf(['1', '2', '3'], a).ok, false);
    assert.equal(isProperSubsetOf(['1', '2', '3'], a).equal, true);
    assert.equal(isSubsetOf([], a).ok, true);
  });

  it('set equality ignores order', () => {
    assert.equal(setsEqual(['1', '2'], ['2', '1']), true);
    assert.equal(setsEqual(['1'], ['1', '2']), false);
  });

  it('build all-subsets result', () => {
    const r = buildSubsetResult('all', ['1', '2', '3'], null);
    assert.equal(r.subsetCount, 8);
    assert.equal(r.listed, true);
    assert.equal(r.subsets.length, 8);
  });

  it('build proper-subsets result', () => {
    const r = buildSubsetResult('proper', ['1', '2', '3'], null);
    assert.equal(r.properCount, 7);
    assert.equal(r.subsets.length, 7);
  });

  it('count modes', () => {
    const c = buildSubsetResult('count', ['1', '2', '3', '4'], null);
    assert.equal(c.primaryResult, '16');
    const p = buildSubsetResult('count-proper', ['1', '2', '3', '4'], null);
    assert.equal(p.primaryResult, '15');
  });

  it('check-subset success and failure', () => {
    const ok = buildSubsetResult('check-subset', ['1', '2', '3', '4'], [
      '1',
      '2',
    ]);
    assert.equal(ok.isSubset, true);
    const bad = buildSubsetResult('check-subset', ['1', '2', '3'], ['1', '4']);
    assert.equal(bad.isSubset, false);
    assert.deepEqual(bad.missingFromA, ['4']);
  });

  it('validation default A={1,2,3}', () => {
    const e = evaluateSubset({
      mode: 'all',
      setA: '1, 2, 3',
      setB: '',
    });
    assert.ok(e.result);
    assert.equal(e.result!.subsetCount, 8);
  });

  it('validation brace input', () => {
    const e = evaluateSubset({
      mode: 'count',
      setA: '{a, b, c, d}',
      setB: '',
    });
    assert.ok(e.result);
    assert.equal(e.result!.primaryResult, '16');
  });

  it('WORKED_EXAMPLE matches engine', () => {
    const r = buildSubsetResult(
      WORKED_EXAMPLE.inputs.mode,
      [...WORKED_EXAMPLE.inputs.elementsA],
      WORKED_EXAMPLE.inputs.elementsB,
    );
    assert.equal(r.n, WORKED_EXAMPLE.outputs.n);
    assert.equal(r.subsetCount, WORKED_EXAMPLE.outputs.subsetCount);
    assert.equal(r.properCount, WORKED_EXAMPLE.outputs.properCount);
    assert.equal(r.listed, WORKED_EXAMPLE.outputs.listed);
    assert.equal(r.primaryResult, WORKED_EXAMPLE.outputs.primaryResult);
    assert.equal(r.formattedA, WORKED_EXAMPLE.outputs.formattedA);
    assert.equal(r.explanation, WORKED_EXAMPLE.outputs.explanation);
    assert.deepEqual(r.subsets, [...WORKED_EXAMPLE.outputs.subsets]);
  });
});
