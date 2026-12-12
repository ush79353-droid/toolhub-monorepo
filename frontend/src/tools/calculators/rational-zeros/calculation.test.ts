import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildRationalZerosResult,
  formatPolynomial,
  generateRationalCandidates,
  getIntegerFactors,
  isExactRoot,
} from './calculation';
import { evaluateRationalZeros } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('rational zeros — Rational Root Theorem', () => {
  it('Test 1 — three integer roots x³−6x²+11x−6', () => {
    const r = buildRationalZerosResult([-6, 11, -6, 1], true);
    assert.deepEqual(r.actualRoots, ['1', '2', '3']);
    assert.ok(r.factoredForm?.includes('(x − 1)'));
    assert.ok(r.factoredForm?.includes('(x − 2)'));
    assert.ok(r.factoredForm?.includes('(x − 3)'));
  });

  it('Test 2 — fractional roots 2x²−5x+2', () => {
    const r = buildRationalZerosResult([2, -5, 2], true);
    assert.ok(r.actualRoots.includes('1/2'));
    assert.ok(r.actualRoots.includes('2'));
    assert.equal(r.actualRoots.length, 2);
  });

  it('Test 3 — negative root x²+x−6', () => {
    const r = buildRationalZerosResult([-6, 1, 1], true);
    assert.ok(r.actualRoots.includes('−3') || r.actualRoots.includes('-3'));
    assert.ok(r.actualRoots.includes('2'));
  });

  it('Test 4 — no rational roots x²−2', () => {
    const r = buildRationalZerosResult([-2, 0, 1], true);
    assert.equal(r.actualRoots.length, 0);
    assert.match(r.primaryResult, /No rational/i);
  });

  it('Test 5 — zero constant term x³−4x²', () => {
    const r = buildRationalZerosResult([0, 0, -4, 1], true);
    assert.ok(r.actualRoots.includes('0'));
    assert.ok(r.actualRoots.includes('4'));
    assert.equal(r.zeroMultiplicity, 2);
  });

  it('Test 6 — missing term x³+2x−3', () => {
    const r = buildRationalZerosResult([-3, 2, 0, 1], true);
    assert.deepEqual(r.actualRoots, ['1']);
  });

  it('Test 7 — repeated root x³−3x+2', () => {
    // (x−1)²(x+2) = (x²−2x+1)(x+2) = x³ − 3x + 2
    const r = buildRationalZerosResult([2, -3, 0, 1], true);
    assert.ok(r.actualRoots.includes('1'));
    assert.ok(r.actualRoots.includes('−2') || r.actualRoots.includes('-2'));
    const idx = r.actualRoots.indexOf('1');
    assert.ok(idx >= 0);
    assert.equal(r.multiplicities[idx], 2);
  });

  it('Test 8 — non-monic 2x³−3x²−8x+12', () => {
    const r = buildRationalZerosResult([12, -8, -3, 2], true);
    assert.ok(r.actualRoots.includes('3/2'));
    assert.ok(r.actualRoots.includes('2'));
    assert.ok(r.actualRoots.includes('−2') || r.actualRoots.includes('-2'));
  });

  it('Test 9 — nonzero constant has no roots', () => {
    const r = buildRationalZerosResult([5], true);
    assert.ok(r.constantNonzero);
    assert.equal(r.actualRoots.length, 0);
  });

  it('Test 10 — identically zero', () => {
    const r = buildRationalZerosResult([0, 0, 0], true);
    assert.ok(r.identicallyZero);
    assert.match(r.primaryResult, /every number/i);
  });

  it('formats polynomials and omits zero terms', () => {
    assert.equal(formatPolynomial([-3, 2, 0, 1]), 'x³ + 2x − 3');
  });

  it('factors and candidates are unique simplified', () => {
    assert.deepEqual(getIntegerFactors(6), [1, 2, 3, 6]);
    const c = generateRationalCandidates(-6, 1);
    const displays = c.map((x) => x.display);
    assert.ok(displays.includes('1'));
    assert.ok(displays.includes('−1') || displays.includes('-1'));
    assert.equal(new Set(displays).size, displays.length);
  });

  it('exact BigInt root check', () => {
    assert.equal(isExactRoot([-6, 11, -6, 1], 1, 1), true);
    assert.equal(isExactRoot([-6, 11, -6, 1], 2, 1), true);
    assert.equal(isExactRoot([-6, 11, -6, 1], -1, 1), false);
    assert.equal(isExactRoot([2, -5, 2], 1, 2), true);
  });

  it('validation rejects zero leading coefficient', () => {
    const e = evaluateRationalZeros({
      degree: 3,
      coeffs: ['1', '2', '3', '0'],
      showSynthetic: true,
      precision: 4,
    });
    assert.ok(e.errors.leading);
    assert.equal(e.result, null);
  });

  it('validation default example works', () => {
    const e = evaluateRationalZeros({
      degree: 3,
      coeffs: ['-6', '11', '-6', '1'],
      showSynthetic: true,
      precision: 4,
    });
    assert.ok(e.result);
    assert.deepEqual(e.result!.actualRoots, ['1', '2', '3']);
  });

  it('worked example matches engine', () => {
    const example = buildRationalZerosResult(
      WORKED_EXAMPLE.inputs.coeffsAsc,
      WORKED_EXAMPLE.inputs.showSynthetic,
    );
    assert.equal(example.formattedP, WORKED_EXAMPLE.outputs.formattedP);
    assert.deepEqual(example.actualRoots, [...WORKED_EXAMPLE.outputs.actualRoots]);
    assert.deepEqual(example.actualValues, [...WORKED_EXAMPLE.outputs.actualValues]);
    assert.equal(example.factoredForm, WORKED_EXAMPLE.outputs.factoredForm);
    assert.equal(example.primaryResult, WORKED_EXAMPLE.outputs.primaryResult);
  });
});

{
  const example = buildRationalZerosResult(
    WORKED_EXAMPLE.inputs.coeffsAsc,
    WORKED_EXAMPLE.inputs.showSynthetic,
  );
  assert.equal(example.formattedP, WORKED_EXAMPLE.outputs.formattedP);
  assert.deepEqual(example.actualRoots, [...WORKED_EXAMPLE.outputs.actualRoots]);
  assert.deepEqual(example.actualValues, [...WORKED_EXAMPLE.outputs.actualValues]);
  assert.equal(example.factoredForm, WORKED_EXAMPLE.outputs.factoredForm);
  assert.equal(example.primaryResult, WORKED_EXAMPLE.outputs.primaryResult);
}
