/**
 * Complex root fixtures.
 * Run: npx tsx src/tools/calculators/complex-root/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  calculateComplexRoots,
  cartesianToPolar,
  formatComplex,
} from './calculation';
import { createDefaultInput } from './types';
import { evaluateComplexRoot } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

const approx = (a: number, b: number, eps = 1e-9) =>
  assert.ok(Math.abs(a - b) < eps, `${a} ≈ ${b}`);

{
  const r = calculateComplexRoots({
    re: 1,
    im: 0,
    n: 2,
    outputForm: 'both',
    precision: 4,
    angleUnit: 'degrees',
  });
  assert.equal(r.roots.length, 2);
  approx(r.roots[0]!.re, 1);
  approx(r.roots[0]!.im, 0);
  approx(r.roots[1]!.re, -1);
  approx(r.roots[1]!.im, 0);
}

{
  const r = calculateComplexRoots({
    re: -1,
    im: 0,
    n: 2,
    outputForm: 'both',
    precision: 4,
    angleUnit: 'degrees',
  });
  assert.equal(r.roots.length, 2);
  // i and -i (order: arg π/2 then 3π/2 or −π/2)
  const vals = r.roots.map((w) => ({ re: w.re, im: w.im }));
  const hasI = vals.some((v) => Math.abs(v.re) < 1e-9 && Math.abs(v.im - 1) < 1e-9);
  const hasNegI = vals.some(
    (v) => Math.abs(v.re) < 1e-9 && Math.abs(v.im + 1) < 1e-9,
  );
  assert.ok(hasI && hasNegI);
}

{
  const r = calculateComplexRoots({
    re: 16,
    im: 0,
    n: 4,
    outputForm: 'both',
    precision: 4,
    angleUnit: 'degrees',
  });
  assert.equal(r.roots.length, 4);
  approx(r.rootMagnitude, 2);
  // 2, 2i, -2, -2i
  const pairs = r.roots.map((w) => [w.re, w.im] as const);
  const near = (re: number, im: number) =>
    pairs.some(
      ([a, b]) => Math.abs(a - re) < 1e-9 && Math.abs(b - im) < 1e-9,
    );
  assert.ok(near(2, 0));
  assert.ok(near(0, 2));
  assert.ok(near(-2, 0));
  assert.ok(near(0, -2));
}

{
  const r = calculateComplexRoots({
    re: 1,
    im: 0,
    n: 3,
    outputForm: 'both',
    precision: 6,
    angleUnit: 'degrees',
  });
  assert.equal(r.roots.length, 3);
  approx(r.roots[0]!.re, 1);
  approx(r.roots[0]!.im, 0);
  approx(r.roots[1]!.re, -0.5);
  approx(r.roots[1]!.im, Math.sqrt(3) / 2);
  approx(r.roots[2]!.re, -0.5);
  approx(r.roots[2]!.im, -Math.sqrt(3) / 2);
}

{
  const r = calculateComplexRoots({
    re: 3,
    im: 4,
    n: 2,
    outputForm: 'both',
    precision: 4,
    angleUnit: 'degrees',
  });
  assert.equal(r.roots.length, 2);
  const near = (re: number, im: number) =>
    r.roots.some(
      (w) => Math.abs(w.re - re) < 1e-9 && Math.abs(w.im - im) < 1e-9,
    );
  assert.ok(near(2, 1));
  assert.ok(near(-2, -1));
}

{
  const r = calculateComplexRoots({
    re: 0,
    im: 8,
    n: 3,
    outputForm: 'polar',
    precision: 4,
    angleUnit: 'degrees',
  });
  assert.equal(r.roots.length, 3);
  approx(r.rootMagnitude, 2);
  const degs = r.roots.map((w) => w.argDeg).sort((a, b) => a - b);
  // 30°, 150°, 270° (or −90°)
  const normalized = degs.map((d) => ((d % 360) + 360) % 360).sort((a, b) => a - b);
  approx(normalized[0]!, 30, 1e-6);
  approx(normalized[1]!, 150, 1e-6);
  approx(normalized[2]!, 270, 1e-6);
}

{
  const r = calculateComplexRoots({
    re: 0,
    im: 0,
    n: 5,
    outputForm: 'both',
    precision: 4,
    angleUnit: 'degrees',
  });
  assert.equal(r.isZero, true);
  assert.equal(r.roots.length, 1);
  assert.equal(r.multiplicity, 5);
}

{
  const p = cartesianToPolar(3, 4);
  approx(p.r, 5);
}

assert.equal(formatComplex(2, 0, 4), '2.0000');
assert.equal(formatComplex(0, 2, 4), '2.0000i');

{
  const e = evaluateComplexRoot(createDefaultInput());
  assert.ok(e.result);
  assert.equal(e.result!.roots.length, 4);
}

{
  const e = evaluateComplexRoot({
    ...createDefaultInput(),
    inputForm: 'polar',
    r: '16',
    theta: '0',
    angleUnit: 'degrees',
    n: '4',
  });
  assert.ok(e.result);
  assert.equal(e.result!.roots.length, 4);
}

{
  const e = evaluateComplexRoot({
    ...createDefaultInput(),
    n: '0',
  });
  assert.equal(e.result, null);
  assert.ok(e.errors.n);
}

{
  const e = evaluateComplexRoot({
    ...createDefaultInput(),
    inputForm: 'polar',
    r: '-1',
    theta: '0',
  });
  assert.equal(e.result, null);
  assert.ok(e.errors.r);
}

{
  const e = evaluateComplexRoot({
    ...createDefaultInput(),
    n: '100',
  });
  assert.equal(e.result, null);
  assert.ok(e.errors.n);
}

{
  const r = calculateComplexRoots({
    re: WORKED_EXAMPLE.inputs.re,
    im: WORKED_EXAMPLE.inputs.im,
    n: WORKED_EXAMPLE.inputs.n,
    outputForm: WORKED_EXAMPLE.inputs.outputForm,
    precision: WORKED_EXAMPLE.inputs.precision,
    angleUnit: WORKED_EXAMPLE.inputs.angleUnit,
  });
  assert.equal(r.roots.length, WORKED_EXAMPLE.outputs.roots.length);
  assert.ok(
    Math.abs(r.rootMagnitude - WORKED_EXAMPLE.outputs.rootMagnitude) < 1e-6,
  );
  for (let i = 0; i < WORKED_EXAMPLE.outputs.roots.length; i++) {
    const expected = WORKED_EXAMPLE.outputs.roots[i]!;
    const actual = r.roots[i]!;
    assert.equal(actual.k, expected.k);
    assert.ok(Math.abs(actual.re - expected.re) < 1e-6);
    assert.ok(Math.abs(actual.im - expected.im) < 1e-6);
    assert.ok(Math.abs(actual.argDeg - expected.argDeg) < 1e-6);
    assert.equal(actual.cartesianFormatted, expected.cartesianFormatted);
    assert.equal(actual.polarFormatted, expected.polarFormatted);
  }
}

console.log('complex-root calculation.test.ts: all assertions passed');
