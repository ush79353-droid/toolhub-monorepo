/**
 * Square of a binomial fixtures.
 * Run: npx tsx --test src/tools/calculators/square-of-a-binomial/calculation.test.ts
 */

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  expandLinear,
  expandSimple,
  formatQuadratic,
  parseNumber,
  solveLinearUnknown,
} from './calculation';
import { evaluateSquareOfBinomial } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

{
  const result = expandSimple(
    WORKED_EXAMPLE.inputs.a,
    WORKED_EXAMPLE.inputs.b,
    WORKED_EXAMPLE.inputs.form,
  );
  assert.equal(result.mode, WORKED_EXAMPLE.outputs.mode);
  assert.equal(result.form, WORKED_EXAMPLE.outputs.form);
  assert.equal(result.original, WORKED_EXAMPLE.outputs.original);
  assert.equal(result.expanded, WORKED_EXAMPLE.outputs.expanded);
  assert.equal(result.primaryResult, WORKED_EXAMPLE.outputs.primaryResult);
  assert.equal(result.a2, WORKED_EXAMPLE.outputs.a2);
  assert.equal(result.middle, WORKED_EXAMPLE.outputs.middle);
  assert.equal(result.b2, WORKED_EXAMPLE.outputs.b2);
  assert.equal(result.explanation, WORKED_EXAMPLE.outputs.explanation);
}

describe('square of a binomial', () => {
  it('Test 1 — (3+2)² = 25', () => {
    const r = expandSimple(3, 2, 'sum');
    assert.equal(r.expanded, '25');
    assert.equal(r.primaryResult, '25');
  });

  it('Test 2 — (5−2)² = 9', () => {
    const r = expandSimple(5, 2, 'diff');
    assert.equal(r.expanded, '9');
  });

  it('Test 3 — (x+4)² via linear a=1,b=4', () => {
    const r = expandLinear(1, 4);
    assert.equal(r.expanded, 'x² + 8x + 16');
  });

  it('Test 4 — (x−5)²', () => {
    const r = expandLinear(1, -5);
    assert.equal(r.expanded, 'x² − 10x + 25');
  });

  it('Test 5 — (2x+3)²', () => {
    const r = expandLinear(2, 3);
    assert.equal(r.expanded, '4x² + 12x + 9');
  });

  it('Test 6 — (3x−5)²', () => {
    const r = expandLinear(3, -5);
    assert.equal(r.expanded, '9x² − 30x + 25');
  });

  it('Test 7 — (17x+210)²', () => {
    const r = expandLinear(17, 210);
    assert.equal(r.expanded, '289x² + 7140x + 44100');
  });

  it('Test 8 — (4x+0)² = 16x²', () => {
    const r = expandLinear(4, 0);
    assert.equal(r.expanded, '16x²');
  });

  it('Test 9 — (−2x+3)²', () => {
    const r = expandLinear(-2, 3);
    assert.equal(r.expanded, '4x² − 12x + 9');
  });

  it('Test 10 — (½x + ¾)² fractions', () => {
    const a = parseNumber('1/2');
    const b = parseNumber('3/2');
    assert.ok(a != null && b != null);
    const r = expandLinear(a!, b!);
    assert.equal(r.a2, 0.25);
    assert.equal(r.middle, 1.5);
    assert.equal(r.b2, 2.25);
    assert.equal(formatQuadratic(0.25, 1.5, 2.25), '1/4x² + 3/2x + 9/4');
  });

  it('solver: b from m = 2ab', () => {
    const s = solveLinearUnknown({
      a: 2,
      b: null,
      middleM: 12,
      constantC: null,
      target: 'b',
    });
    assert.ok(!('error' in s));
    assert.deepEqual(s.values, [3]);
  });

  it('solver: b from c = b²', () => {
    const s = solveLinearUnknown({
      a: 2,
      b: null,
      middleM: null,
      constantC: 9,
      target: 'b',
    });
    assert.ok(!('error' in s));
    assert.deepEqual(s.values, [3, -3]);
  });

  it('solver: inconsistent m and c', () => {
    const s = solveLinearUnknown({
      a: 2,
      b: null,
      middleM: 12,
      constantC: 4,
      target: 'b',
    });
    assert.ok('error' in s);
  });

  it('validation default (3+2)²', () => {
    const e = evaluateSquareOfBinomial({
      mode: 'simple',
      form: 'sum',
      a: '3',
      b: '2',
      solveUnknown: false,
      solveTarget: 'b',
      middleM: '',
      constantC: '',
    });
    assert.ok(e.result);
    assert.equal(e.result!.expanded, '25');
  });

  it('validation linear (2x+3)²', () => {
    const e = evaluateSquareOfBinomial({
      mode: 'linear',
      form: 'sum',
      a: '2',
      b: '3',
      solveUnknown: false,
      solveTarget: 'b',
      middleM: '',
      constantC: '',
    });
    assert.ok(e.result);
    assert.equal(e.result!.expanded, '4x² + 12x + 9');
  });
});

console.log('square-of-a-binomial calculation.test.ts: ok');
