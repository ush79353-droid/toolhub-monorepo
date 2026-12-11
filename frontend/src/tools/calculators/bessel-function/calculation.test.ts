/**
 * Bessel fixtures.
 * Run: npx tsx src/tools/calculators/bessel-function/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  besselJComplex,
  besselJReal,
  besselYReal,
  buildBesselResult,
} from './calculation';
import { c } from './complex';
import { WORKED_EXAMPLE } from './worked-example';

function approx(actual: number | null, expected: number, eps = 1e-6) {
  assert.ok(actual != null, `expected ${expected}, got null`);
  assert.ok(
    Math.abs(actual! - expected) < eps,
    `expected ~${expected}, got ${actual}`,
  );
}

approx(besselJReal(0, 0), 1);
approx(besselJReal(1, 0), 0);
approx(besselJReal(2, 0), 0);
approx(besselJReal(0, 1), 0.7651976866);
approx(besselJReal(1, 1), 0.4400505857);
approx(besselYReal(0, 1), -0.0882569642, 5e-5);
approx(besselYReal(1, 1), -0.7812128213, 5e-5);

// Negative integer order
{
  const j2 = besselJReal(2, 1.5);
  const jm2 = besselJReal(-2, 1.5);
  assert.ok(j2 != null && jm2 != null);
  approx(jm2, j2!); // (−1)^2
  const j1 = besselJReal(1, 1.5);
  const jm1 = besselJReal(-1, 1.5);
  assert.ok(j1 != null && jm1 != null);
  approx(jm1, -j1!);
}

// Derivative check J' = (J_{n-1} - J_{n+1})/2
{
  const n = 0;
  const x = 1.2;
  const jp = (besselJReal(n - 1, x)! - besselJReal(n + 1, x)!) / 2;
  const r = buildBesselResult({ mode: 'real', order: n, x });
  assert.ok(r?.jPrime);
  approx(r!.jPrime!.re, jp, 1e-5);
}

// Complex J0(1+0i) ≈ real
{
  const jc = besselJComplex(0, c(1, 0));
  assert.ok(jc);
  approx(jc!.re, 0.7651976866, 1e-5);
  approx(jc!.im, 0, 1e-8);
}

{
  const r = buildBesselResult({ mode: 'real', order: 0, x: 1 });
  assert.ok(r);
  approx(r!.j.re, 0.7651976866);
  assert.ok(r!.y);
  approx(r!.y!.re, -0.0882569642, 5e-5);
}

{
  const r = buildBesselResult({ mode: 'real', order: 0, x: 0 });
  assert.ok(r);
  approx(r!.j.re, 1);
  assert.equal(r!.y, null);
}

{
  const worked = buildBesselResult({ ...WORKED_EXAMPLE.inputs });
  assert.ok(worked);
  assert.ok(worked.y);
  assert.ok(worked.jPrime);
  assert.ok(worked.yPrime);
  assert.ok(Math.abs(worked.j.re - WORKED_EXAMPLE.outputs.jRe) < 1e-6);
  assert.ok(Math.abs(worked.y.re - WORKED_EXAMPLE.outputs.yRe) < 1e-6);
  assert.ok(
    Math.abs(worked.jPrime.re - WORKED_EXAMPLE.outputs.jPrimeRe) < 1e-6,
  );
  assert.ok(
    Math.abs(worked.yPrime.re - WORKED_EXAMPLE.outputs.yPrimeRe) < 1e-6,
  );
  assert.equal(worked.formattedJ, WORKED_EXAMPLE.outputs.formattedJ);
  assert.equal(worked.formattedY, WORKED_EXAMPLE.outputs.formattedY);
  assert.equal(worked.formattedJPrime, WORKED_EXAMPLE.outputs.formattedJPrime);
  assert.equal(worked.formattedYPrime, WORKED_EXAMPLE.outputs.formattedYPrime);
}

console.log('bessel-function calculation.test.ts: all assertions passed');
