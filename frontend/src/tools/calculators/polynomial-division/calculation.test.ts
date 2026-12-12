/**
 * Polynomial Division fixtures.
 * Run: npx tsx src/tools/calculators/polynomial-division/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  buildDivisionResult,
  formatPolynomial,
  parsePolynomial,
  performLongDivision,
  performSyntheticDivision,
  verifyDivision,
} from './calculation';
import { createDefaultInput } from './types';
import { evaluatePolynomialDivision } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function assertParse(expr: string, expectedAsc: number[]) {
  const p = parsePolynomial(expr);
  assert.equal(p.error, null, expr);
  assert.deepEqual(p.coeffs, expectedAsc);
}

assertParse('x^2+5x+6', [6, 5, 1]);
assertParse('2x^3+3x^2-5x+6', [6, -5, 3, 2]);
assertParse('x^3-8', [-8, 0, 0, 1]);
assertParse('x+2', [2, 1]);
assertParse('4x^2-9', [-9, 0, 4]);

{
  const p = parsePolynomial('2x³+3x²-5x+6');
  assert.equal(p.error, null);
  assert.deepEqual(p.coeffs, [6, -5, 3, 2]);
}

{
  const { quotient, remainder } = performLongDivision([6, 5, 1], [2, 1]);
  assert.equal(formatPolynomial(quotient), 'x + 3');
  assert.equal(formatPolynomial(remainder), '0');
  assert.ok(verifyDivision([6, 5, 1], [2, 1], quotient, remainder));
}

{
  const { quotient, remainder } = performLongDivision([1, 0, 1], [1, 1]);
  assert.equal(formatPolynomial(quotient), 'x − 1');
  assert.equal(formatPolynomial(remainder), '2');
}

{
  const { quotient, remainder } = performLongDivision(
    [6, -5, 3, 2],
    [2, 1],
  );
  assert.equal(formatPolynomial(quotient), '2x² − x − 3');
  assert.equal(formatPolynomial(remainder), '12');
}

{
  const { quotient, remainder } = performLongDivision([-8, 0, 0, 1], [-2, 1]);
  assert.equal(formatPolynomial(quotient), 'x² + 2x + 4');
  assert.equal(formatPolynomial(remainder), '0');
}

{
  const { quotient, remainder } = performLongDivision([1, 1], [2, 0, 1]);
  assert.equal(formatPolynomial(quotient), '0');
  assert.equal(formatPolynomial(remainder), 'x + 1');
}

{
  const { quotient, remainder } = performLongDivision([-9, 0, 4], [-3, 2]);
  assert.equal(formatPolynomial(quotient), '2x + 3');
  assert.equal(formatPolynomial(remainder), '0');
}

{
  const syn = performSyntheticDivision([6, 5, 1], [2, 1]);
  assert.ok(syn);
  assert.equal(formatPolynomial(syn!.quotient), 'x + 3');
  assert.equal(formatPolynomial(syn!.remainder), '0');
}

{
  const syn = performSyntheticDivision([6, -5, 3, 2], [2, 1]);
  assert.ok(syn);
  assert.equal(formatPolynomial(syn!.quotient), '2x² − x − 3');
  assert.equal(formatPolynomial(syn!.remainder), '12');
}

{
  const r = buildDivisionResult({
    dividend: [6, 5, 1],
    divisor: [2, 1],
    method: 'long',
  });
  assert.equal(r.exact, true);
  assert.ok(r.verified);
}

{
  const e = evaluatePolynomialDivision(createDefaultInput());
  assert.equal(e.result, null);
  assert.equal(e.incomplete, true);
}

{
  const e = evaluatePolynomialDivision({
    dividend: 'x^2+5x+6',
    divisor: 'x+2',
    method: 'long',
  });
  assert.ok(e.result);
  assert.equal(e.result!.quotientFormatted, 'x + 3');
  assert.equal(e.result!.remainderFormatted, '0');
}

{
  const e = evaluatePolynomialDivision({
    dividend: 'x^2+1',
    divisor: 'x^2+1',
    method: 'synthetic',
  });
  assert.ok(e.result);
  assert.equal(e.result!.method, 'long');
  assert.ok(e.result!.syntheticBlockedReason);
}

{
  const e = evaluatePolynomialDivision({
    dividend: 'x+1',
    divisor: '0',
    method: 'long',
  });
  assert.equal(e.result, null);
  assert.ok(e.errors.divisor);
}

{
  const e = evaluatePolynomialDivision({
    dividend: '2y+1',
    divisor: 'x+1',
    method: 'long',
  });
  assert.equal(e.result, null);
  assert.ok(e.errors.dividend);
}

{
  const example = buildDivisionResult(WORKED_EXAMPLE.inputs);
  assert.equal(example.quotientFormatted, WORKED_EXAMPLE.outputs.quotientFormatted);
  assert.equal(example.remainderFormatted, WORKED_EXAMPLE.outputs.remainderFormatted);
  assert.equal(example.exact, WORKED_EXAMPLE.outputs.exact);
  assert.equal(example.expression, WORKED_EXAMPLE.outputs.expression);
}

console.log('polynomial-division calculation.test.ts: all assertions passed');
