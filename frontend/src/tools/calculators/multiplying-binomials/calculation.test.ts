/**
 * Multiplying Binomials — acceptance cases.
 */

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  formatQuadratic,
  multiplyBinomials,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('multiplying-binomials', () => {
  it('expands classic FOIL examples', () => {
    assert.equal(multiplyBinomials(3, -2, 1, 5).polynomial, '3x² + 13x − 10');
    assert.equal(multiplyBinomials(1, 2, 1, 3).polynomial, 'x² + 5x + 6');
    assert.equal(multiplyBinomials(1, -2, 1, 2).polynomial, 'x² − 4');
    assert.equal(multiplyBinomials(2, 3, 3, 4).polynomial, '6x² + 17x + 12');
    assert.equal(multiplyBinomials(2, -3, 1, -4).polynomial, '2x² − 11x + 12');
    assert.equal(multiplyBinomials(1, 1, 1, -1).polynomial, 'x² − 1');
  });

  it('computes c1, c2, c3', () => {
    const r = multiplyBinomials(3, -2, 1, 5);
    assert.equal(r.c1, 3);
    assert.equal(r.c2, 13);
    assert.equal(r.c3, -10);
    assert.equal(r.foilSteps.length, 5);
  });

  it('omits zero terms in formatting', () => {
    assert.equal(formatQuadratic(0, 5, 0), '5x');
    assert.equal(formatQuadratic(1, 0, -4), 'x² − 4');
  });
});

{
  const r = multiplyBinomials(
    WORKED_EXAMPLE.inputs.a1,
    WORKED_EXAMPLE.inputs.b1,
    WORKED_EXAMPLE.inputs.a2,
    WORKED_EXAMPLE.inputs.b2,
  );
  assert.equal(r.c1, WORKED_EXAMPLE.outputs.c1);
  assert.equal(r.c2, WORKED_EXAMPLE.outputs.c2);
  assert.equal(r.c3, WORKED_EXAMPLE.outputs.c3);
  assert.equal(r.polynomial, WORKED_EXAMPLE.outputs.polynomial);
  assert.equal(r.productDisplay, WORKED_EXAMPLE.outputs.productDisplay);
}

console.log('multiplying-binomials calculation.test.ts: ok');
