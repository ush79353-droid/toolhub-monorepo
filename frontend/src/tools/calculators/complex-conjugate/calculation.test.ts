/**
 * Complex conjugate fixtures.
 * Run: npx tsx src/tools/calculators/complex-conjugate/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  buildComplexConjugateResult,
  calculateComplexConjugate,
  formatComplex,
} from './calculation';
import { createDefaultInput } from './types';
import { evaluateComplexConjugate } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

assert.deepEqual(calculateComplexConjugate(3, 4), { real: 3, imag: -4 });
assert.deepEqual(calculateComplexConjugate(5, -7), { real: 5, imag: 7 });
assert.deepEqual(calculateComplexConjugate(-4, 6), { real: -4, imag: -6 });
assert.deepEqual(calculateComplexConjugate(0, 8), { real: 0, imag: -8 });
assert.deepEqual(calculateComplexConjugate(9, 0), { real: 9, imag: 0 });
assert.deepEqual(calculateComplexConjugate(0, -5), { real: 0, imag: 5 });
assert.deepEqual(calculateComplexConjugate(0, 0), { real: 0, imag: 0 });
assert.deepEqual(calculateComplexConjugate(2.5, 3.75), {
  real: 2.5,
  imag: -3.75,
});

assert.equal(formatComplex(3, 4), '3 + 4i');
assert.equal(formatComplex(5, -7), '5 − 7i');
assert.equal(formatComplex(9, 0), '9');
assert.equal(formatComplex(0, 8), '8i');
assert.equal(formatComplex(0, -5), '−5i');
assert.equal(formatComplex(0, 0), '0');
assert.equal(formatComplex(0, 1), 'i');
assert.equal(formatComplex(0, -1), '−i');

{
  const r = buildComplexConjugateResult(3, 4);
  assert.equal(r.formattedConj, '3 − 4i');
  assert.equal(r.product, '25');
  assert.equal(r.modulus, 5);
}

{
  const e = evaluateComplexConjugate(createDefaultInput());
  assert.ok(e.result);
  assert.equal(e.result!.formattedConj, '3 − 4i');
}

{
  const e = evaluateComplexConjugate({ real: 'abc', imag: '1' });
  assert.equal(e.result, null);
  assert.ok(e.errors.real);
}

{
  const e = evaluateComplexConjugate({ real: '5', imag: '' });
  assert.ok(e.result);
  assert.equal(e.result!.formattedConj, '5');
}

{
  const r = buildComplexConjugateResult(
    WORKED_EXAMPLE.inputs.real,
    WORKED_EXAMPLE.inputs.imag,
  );
  assert.equal(r.conjReal, WORKED_EXAMPLE.outputs.conjReal);
  assert.equal(r.conjImag, WORKED_EXAMPLE.outputs.conjImag);
  assert.equal(r.formattedZ, WORKED_EXAMPLE.outputs.formattedZ);
  assert.equal(r.formattedConj, WORKED_EXAMPLE.outputs.formattedConj);
  assert.equal(r.product, WORKED_EXAMPLE.outputs.product);
  assert.ok(Math.abs(r.modulus - WORKED_EXAMPLE.outputs.modulus) < 1e-6);
  assert.equal(r.formattedModulus, WORKED_EXAMPLE.outputs.formattedModulus);
}

console.log('complex-conjugate calculation.test.ts: all assertions passed');
