/**
 * Complex number fixtures.
 * Run: npx tsx src/tools/calculators/complex-number/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  add,
  argument,
  buildComplexNumberResult,
  conjugate,
  divide,
  formatComplex,
  lnComplex,
  modulus,
  multiply,
  powerComplex,
  sqrtComplex,
  subtract,
} from './calculation';
import { createDefaultInput } from './types';
import { evaluateComplexNumber } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

const z = (re: number, im: number) => ({ re, im });

{
  const s = add(z(3, 4), z(2, 5));
  assert.equal(s.re, 5);
  assert.equal(s.im, 9);
}

{
  const s = subtract(z(5, 7), z(2, 3));
  assert.equal(s.re, 3);
  assert.equal(s.im, 4);
}

{
  const s = multiply(z(2, 3), z(4, 5));
  assert.equal(s.re, -7);
  assert.equal(s.im, 22);
}

{
  const d = divide(z(3, 2), z(1, -1));
  assert.ok(d.ok);
  if (d.ok) {
    assert.ok(Math.abs(d.value.re - 0.5) < 1e-10);
    assert.ok(Math.abs(d.value.im - 2.5) < 1e-10);
  }
}

{
  const z0 = divide(z(1, 1), z(0, 0));
  assert.equal(z0.ok, false);
}

assert.equal(modulus(z(3, 4)), 5);

{
  const th = argument(z(1, 1));
  assert.ok(th != null);
  assert.ok(Math.abs(th! - Math.PI / 4) < 1e-12);
}

assert.deepEqual(conjugate(z(3, 4)), { re: 3, im: -4 });

{
  const s = sqrtComplex(z(3, 4));
  // √(3+4i) = 2+i
  assert.ok(Math.abs(s.re - 2) < 1e-10);
  assert.ok(Math.abs(s.im - 1) < 1e-10);
}

{
  const s = sqrtComplex(z(-4, 0));
  assert.ok(Math.abs(s.re) < 1e-10);
  assert.ok(Math.abs(s.im - 2) < 1e-10);
}

{
  const L = lnComplex(z(1, 0));
  assert.ok(L.ok);
  if (L.ok) {
    assert.ok(Math.abs(L.value.re) < 1e-12);
    assert.ok(Math.abs(L.value.im) < 1e-12);
  }
}

{
  const p = powerComplex(z(1, 0), z(2, 0));
  assert.ok(p.ok);
  if (p.ok) {
    assert.ok(Math.abs(p.value.re - 1) < 1e-10);
    assert.ok(Math.abs(p.value.im) < 1e-10);
  }
}

assert.equal(formatComplex(3, 4, 3), '3.000 + 4.000i');
assert.equal(formatComplex(9, 0, 0), '9');

{
  const built = buildComplexNumberResult({
    z1: z(3, 4),
    z2: z(2, 5),
    operation: 'add',
    precision: 3,
    angleUnit: 'degrees',
  });
  assert.ok(built.ok);
  if (built.ok) {
    assert.equal(built.result.resultReal, 5);
    assert.equal(built.result.resultImag, 9);
  }
}

{
  const e = evaluateComplexNumber(createDefaultInput());
  assert.ok(e.result);
  assert.equal(e.result!.resultReal, 5);
  assert.equal(e.result!.resultImag, 9);
}

{
  const e = evaluateComplexNumber({
    ...createDefaultInput(),
    operation: 'divide',
    a: '3',
    b: '2',
    c: '1',
    d: '-1',
  });
  assert.ok(e.result);
  assert.ok(Math.abs(e.result!.resultReal - 0.5) < 1e-9);
  assert.ok(Math.abs(e.result!.resultImag - 2.5) < 1e-9);
}

{
  const e = evaluateComplexNumber({
    ...createDefaultInput(),
    operation: 'divide',
    c: '0',
    d: '0',
  });
  assert.equal(e.result, null);
  assert.ok(e.errors.form);
}

{
  const e = evaluateComplexNumber({
    ...createDefaultInput(),
    operation: 'modulus',
  });
  assert.ok(e.result);
  assert.equal(e.result!.isScalar, true);
  assert.equal(e.result!.scalarValue, 5);
}

{
  const e = evaluateComplexNumber({
    ...createDefaultInput(),
    operation: 'argument',
    a: '1',
    b: '1',
    angleUnit: 'degrees',
  });
  assert.ok(e.result);
  assert.ok(Math.abs(e.result!.scalarValue! - 45) < 1e-9);
}

{
  const e = evaluateComplexNumber({
    a: 'abc',
    b: '1',
    c: '1',
    d: '1',
    operation: 'add',
    precision: 3,
    angleUnit: 'degrees',
  });
  assert.equal(e.result, null);
  assert.ok(e.errors.a);
}

{
  const built = buildComplexNumberResult({
    z1: { re: WORKED_EXAMPLE.inputs.z1Re, im: WORKED_EXAMPLE.inputs.z1Im },
    z2: { re: WORKED_EXAMPLE.inputs.z2Re, im: WORKED_EXAMPLE.inputs.z2Im },
    operation: WORKED_EXAMPLE.inputs.operation,
    precision: WORKED_EXAMPLE.inputs.precision,
    angleUnit: WORKED_EXAMPLE.inputs.angleUnit,
  });
  assert.ok(built.ok);
  if (built.ok) {
    assert.equal(built.result.resultReal, WORKED_EXAMPLE.outputs.resultReal);
    assert.equal(built.result.resultImag, WORKED_EXAMPLE.outputs.resultImag);
    assert.equal(
      built.result.resultFormatted,
      WORKED_EXAMPLE.outputs.resultFormatted,
    );
    assert.ok(
      Math.abs(built.result.modulus - WORKED_EXAMPLE.outputs.modulus) < 1e-6,
    );
    assert.equal(
      built.result.modulusFormatted,
      WORKED_EXAMPLE.outputs.modulusFormatted,
    );
    assert.ok(
      Math.abs(
        (built.result.argumentDeg ?? 0) - WORKED_EXAMPLE.outputs.argumentDeg,
      ) < 1e-6,
    );
    assert.equal(
      built.result.argumentFormatted,
      WORKED_EXAMPLE.outputs.argumentFormatted,
    );
  }
}

console.log('complex-number calculation.test.ts: all assertions passed');
