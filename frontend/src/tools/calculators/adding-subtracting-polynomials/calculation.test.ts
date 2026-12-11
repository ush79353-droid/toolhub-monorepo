/**
 * Adding and Subtracting Polynomials fixtures.
 * Run: npx tsx src/tools/calculators/adding-subtracting-polynomials/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  addPolynomials,
  buildPolynomialResult,
  formatPolynomial,
  getPolynomialDegree,
  subtractPolynomials,
} from './calculation';
import { createDefaultInput } from './types';
import { evaluateAddingSubtractingPolynomials } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(formatPolynomial(addPolynomials([4, 3, 2], [2, 5, 1])), '3x² + 8x + 6');
assert.equal(
  formatPolynomial(subtractPolynomials([7, 5, 3], [3, 2, 1])),
  '2x² + 3x + 4',
);

assert.equal(
  formatPolynomial(addPolynomials([4, 5, 2, 3], [1, 2])),
  '3x³ + 2x² + 7x + 5',
);
assert.equal(
  formatPolynomial(subtractPolynomials([4, 5, 2, 3], [1, 2])),
  '3x³ + 2x² + 3x + 3',
);

assert.equal(
  formatPolynomial(addPolynomials([4, -3, 2], [-2, 5, -1])),
  'x² + 2x + 2',
);

assert.equal(
  formatPolynomial(addPolynomials([1, 2, 3], [-1, -2, -3])),
  '0',
);

assert.equal(formatPolynomial(addPolynomials([5], [3])), '8');
assert.equal(formatPolynomial(subtractPolynomials([5], [3])), '2');

assert.equal(formatPolynomial([0, 0, 0]), '0');
assert.equal(formatPolynomial([1]), '1');
assert.equal(formatPolynomial([0, 1]), 'x');
assert.equal(formatPolynomial([0, -1]), '−x');
assert.equal(formatPolynomial([2, 0, 1]), 'x² + 2');
assert.equal(getPolynomialDegree([0, 0, 0]), -1);
assert.equal(getPolynomialDegree([1, 2, 3]), 2);

{
  const input = createDefaultInput();
  input.degreeP = 2;
  input.degreeQ = 2;
  input.coeffsP = ['4', '3', '2'];
  input.coeffsQ = ['2', '5', '1'];
  input.operation = 'add';
  const e = evaluateAddingSubtractingPolynomials(input);
  assert.ok(e.result);
  assert.equal(e.result!.formatted, '3x² + 8x + 6');
}

{
  const input = createDefaultInput();
  input.degreeP = 2;
  input.degreeQ = 2;
  input.coeffsP = ['7', '5', '3'];
  input.coeffsQ = ['3', '2', '1'];
  input.operation = 'subtract';
  const e = evaluateAddingSubtractingPolynomials(input);
  assert.ok(e.result);
  assert.equal(e.result!.formatted, '2x² + 3x + 4');
}

{
  const input = createDefaultInput();
  input.degreeP = 3;
  input.degreeQ = 1;
  input.coeffsP = ['4', '5', '2', '3'];
  input.coeffsQ = ['1', '2'];
  input.operation = 'add';
  const e = evaluateAddingSubtractingPolynomials(input);
  assert.ok(e.result);
  assert.equal(e.result!.formatted, '3x³ + 2x² + 7x + 5');
}

{
  const input = createDefaultInput();
  input.degreeP = 3;
  input.degreeQ = 3;
  input.coeffsP = ['1', '3', '2', '4'];
  input.coeffsQ = ['2', '-1', '5', '2'];
  input.operation = 'add';
  const e = evaluateAddingSubtractingPolynomials(input);
  assert.ok(e.result);
  assert.equal(e.result!.formatted, '6x³ + 7x² + 2x + 3');
}

{
  const input = createDefaultInput();
  input.degreeP = 3;
  input.degreeQ = 3;
  input.coeffsP = ['1', '3', '2', '4'];
  input.coeffsQ = ['2', '-1', '5', '2'];
  input.operation = 'subtract';
  const e = evaluateAddingSubtractingPolynomials(input);
  assert.ok(e.result);
  assert.equal(e.result!.formatted, '2x³ − 3x² + 4x − 1');
}

{
  const e = evaluateAddingSubtractingPolynomials(createDefaultInput());
  assert.equal(e.result, null);
  assert.equal(e.incomplete, true);
}

{
  const input = createDefaultInput();
  input.coeffsP = ['0', '0', '0', '0'];
  input.coeffsQ = ['0', '0', '0', '0'];
  const e = evaluateAddingSubtractingPolynomials(input);
  assert.ok(e.result);
  assert.equal(e.result!.formatted, '0');
}

{
  const input = createDefaultInput();
  input.coeffsP = ['1', 'abc', '0', '0'];
  const e = evaluateAddingSubtractingPolynomials(input);
  assert.equal(e.result, null);
  assert.ok(e.errors.coeffsP);
}

{
  const example = buildPolynomialResult({
    operation: WORKED_EXAMPLE.inputs.operation,
    coeffsP: WORKED_EXAMPLE.inputs.coeffsP,
    coeffsQ: WORKED_EXAMPLE.inputs.coeffsQ,
  });
  assert.deepEqual(example.coeffs, [...WORKED_EXAMPLE.outputs.coeffs]);
  assert.equal(example.degree, WORKED_EXAMPLE.outputs.degree);
  assert.equal(example.formatted, WORKED_EXAMPLE.outputs.formatted);
  assert.equal(example.expression, WORKED_EXAMPLE.outputs.expression);
}

console.log(
  'adding-subtracting-polynomials calculation.test.ts: all assertions passed',
);
