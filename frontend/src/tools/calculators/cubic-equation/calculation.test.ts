/**
 * Cubic equation fixtures.
 * Run: npx tsx src/tools/calculators/cubic-equation/calculation.test.ts
 */

import assert from 'node:assert/strict';
import { solveCubicEquation } from './calculation';
import { createDefaultInput } from './types';
import { evaluateCubicEquation } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

const approx = (a: number, b: number, eps = 1e-6) =>
  assert.ok(Math.abs(a - b) < eps, `${a} ≈ ${b}`);

function hasRoot(
  roots: readonly { re: number; im: number }[],
  re: number,
  im = 0,
  eps = 1e-5,
) {
  return roots.some(
    (r) => Math.abs(r.re - re) < eps && Math.abs(r.im - im) < eps,
  );
}

{
  const r = solveCubicEquation({
    a: 1,
    b: -6,
    c: 11,
    d: -6,
    precision: 6,
  });
  assert.equal(r.kind, 'three-distinct-real');
  assert.ok(hasRoot(r.roots, 1));
  assert.ok(hasRoot(r.roots, 2));
  assert.ok(hasRoot(r.roots, 3));
}

{
  const r = solveCubicEquation({
    a: 1,
    b: 0,
    c: 0,
    d: 1,
    precision: 6,
  });
  assert.equal(r.kind, 'one-real-two-complex');
  assert.ok(hasRoot(r.roots, -1, 0));
  const s3 = Math.sqrt(3) / 2;
  assert.ok(hasRoot(r.roots, 0.5, s3));
  assert.ok(hasRoot(r.roots, 0.5, -s3));
}

{
  const r = solveCubicEquation({
    a: 1,
    b: 0,
    c: -3,
    d: 2,
    precision: 6,
  });
  assert.ok(
    r.kind === 'multiple-real' || r.kind === 'triple-real',
  );
  // roots 1 (double), -2
  const ones = r.roots.filter((x) => Math.abs(x.re - 1) < 1e-5 && x.isReal);
  assert.ok(ones.length >= 2);
  assert.ok(hasRoot(r.roots, -2));
}

{
  const r = solveCubicEquation({
    a: 1,
    b: -3,
    c: 3,
    d: -1,
    precision: 6,
  });
  assert.equal(r.kind, 'triple-real');
  assert.ok(r.roots.every((x) => Math.abs(x.re - 1) < 1e-5 && x.isReal));
}

{
  const r = solveCubicEquation({
    a: 1,
    b: 0,
    c: 0,
    d: -8,
    precision: 6,
  });
  assert.ok(hasRoot(r.roots, 2, 0));
  assert.equal(r.roots.filter((x) => !x.isReal).length, 2);
}

{
  const e = evaluateCubicEquation(createDefaultInput());
  assert.ok(e.result);
  assert.ok(hasRoot(e.result!.roots, 1));
  assert.ok(hasRoot(e.result!.roots, 2));
  assert.ok(hasRoot(e.result!.roots, 3));
}

{
  const e = evaluateCubicEquation({
    a: '0',
    b: '1',
    c: '1',
    d: '1',
    precision: 6,
  });
  assert.equal(e.result, null);
  assert.ok(e.errors.a);
}

{
  const e = evaluateCubicEquation({
    a: '',
    b: '1',
    c: '1',
    d: '1',
    precision: 6,
  });
  assert.equal(e.result, null);
  assert.equal(e.incomplete, true);
}

{
  const r = solveCubicEquation({
    a: 1,
    b: -6,
    c: 11,
    d: -6,
    precision: 6,
  });
  for (const root of r.roots) {
    approx(root.residual, 0, 1e-6);
  }
  assert.ok(r.delta > 0);
}

{
  const r = solveCubicEquation({
    a: WORKED_EXAMPLE.inputs.a,
    b: WORKED_EXAMPLE.inputs.b,
    c: WORKED_EXAMPLE.inputs.c,
    d: WORKED_EXAMPLE.inputs.d,
    precision: WORKED_EXAMPLE.inputs.precision,
  });
  assert.equal(r.kind, WORKED_EXAMPLE.outputs.kind);
  assert.equal(r.equation, WORKED_EXAMPLE.outputs.equation);
  assert.equal(r.roots.length, WORKED_EXAMPLE.outputs.roots.length);
  for (let i = 0; i < WORKED_EXAMPLE.outputs.roots.length; i++) {
    assert.ok(Math.abs(r.roots[i]!.re - WORKED_EXAMPLE.outputs.roots[i]!.re) < 1e-6);
    assert.ok(Math.abs(r.roots[i]!.im - WORKED_EXAMPLE.outputs.roots[i]!.im) < 1e-6);
    assert.equal(r.roots[i]!.formatted, WORKED_EXAMPLE.outputs.roots[i]!.formatted);
  }
}

console.log('cubic-equation calculation.test.ts: all assertions passed');
