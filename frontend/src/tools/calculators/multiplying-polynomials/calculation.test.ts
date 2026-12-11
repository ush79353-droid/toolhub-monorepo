/**
 * Multiplying Polynomials fixtures.
 * Run: npx tsx src/tools/calculators/multiplying-polynomials/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  formatPolynomial,
  getPolynomialDegree,
  multiplyPolynomials,
} from './calculation';
import { createDefaultInput, resizeCoeffs } from './types';
import { evaluateMultiplyingPolynomials } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(
  formatPolynomial(multiplyPolynomials([2, 1], [3, 1])),
  'x² + 5x + 6',
);
assert.equal(
  formatPolynomial(multiplyPolynomials([-2, 1], [2, 1])),
  'x² − 4',
);
assert.equal(
  formatPolynomial(multiplyPolynomials([3, 2], [4, 3])),
  '6x² + 17x + 12',
);

assert.equal(
  formatPolynomial(multiplyPolynomials([1, 3, 2], [4, -2, 0, 1])),
  '2x⁵ + 3x⁴ − 3x³ + 2x² + 10x + 4',
);

assert.equal(formatPolynomial(multiplyPolynomials([5], [3])), '15');
assert.equal(formatPolynomial(multiplyPolynomials([5], [0, 1])), '5x');
assert.equal(
  formatPolynomial(multiplyPolynomials([0, 1], [0, 0, 1])),
  'x³',
);

assert.equal(formatPolynomial([0, 0, 0]), '0');
assert.equal(formatPolynomial([3, 1, -2]), '−2x² + x + 3');
assert.equal(formatPolynomial([0, 0, 5]), '5x²');
assert.equal(formatPolynomial([4, -1]), '−x + 4');
assert.equal(getPolynomialDegree([0, 0, 0]), -1);
assert.equal(getPolynomialDegree([1, 3, 2]), 2);

{
  const p = [1, 3, 2];
  const q = [4, -2, 0, 1];
  const r = multiplyPolynomials(p, q);
  assert.ok(getPolynomialDegree(r) <= getPolynomialDegree(p) + getPolynomialDegree(q));
  assert.equal(getPolynomialDegree(r), 5);
}

{
  const input = createDefaultInput();
  const e = evaluateMultiplyingPolynomials(input);
  assert.ok(e.result);
  assert.equal(e.result!.formatted, '2x² + 7x + 3');
}

{
  const input = createDefaultInput();
  input.degreeP1 = 2;
  input.degreeP2 = 3;
  input.coeffsP1 = ['1', '3', '2'];
  input.coeffsP2 = ['4', '-2', '0', '1'];
  const e = evaluateMultiplyingPolynomials(input);
  assert.ok(e.result);
  assert.equal(e.result!.formatted, '2x⁵ + 3x⁴ − 3x³ + 2x² + 10x + 4');
  assert.equal(e.result!.degree, 5);
  assert.ok(e.result!.productTerms.length >= 8);
}

{
  const input = createDefaultInput();
  input.degreeP1 = 4;
  input.coeffsP1 = ['1', '2', '3', '4', '5'];
  input.degreeP1 = 2;
  input.coeffsP1 = resizeCoeffs(input.coeffsP1, 2);
  assert.deepEqual(input.coeffsP1, ['1', '2', '3']);
  input.degreeP2 = 1;
  input.coeffsP2 = ['1', '1'];
  const e = evaluateMultiplyingPolynomials(input);
  assert.ok(e.result);
  assert.equal(e.result!.formatted, '3x³ + 5x² + 3x + 1');
}

{
  const input = createDefaultInput();
  input.coeffsP1 = ['', ''];
  input.coeffsP2 = ['', ''];
  const e = evaluateMultiplyingPolynomials(input);
  assert.equal(e.result, null);
  assert.equal(e.incomplete, true);
}

{
  const input = createDefaultInput();
  input.coeffsP1 = ['abc', '1'];
  const e = evaluateMultiplyingPolynomials(input);
  assert.equal(e.result, null);
  assert.ok(e.errors.coeffsP1);
}

{
  const coeffs = multiplyPolynomials(
    [...WORKED_EXAMPLE.inputs.p],
    [...WORKED_EXAMPLE.inputs.q],
  );
  assert.deepEqual(coeffs, [...WORKED_EXAMPLE.outputs.coeffs]);
  assert.equal(formatPolynomial(coeffs), WORKED_EXAMPLE.outputs.formatted);
}

console.log('multiplying-polynomials calculation.test.ts: all assertions passed');
