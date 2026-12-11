/**
 * Independent fixtures for Depth of Field Calculator.
 * Run: npx tsx src/tools/calculators/depth-of-field/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  buildDepthOfFieldResult,
  farLimitMm,
  hyperfocalDistanceMm,
  mmToUnit,
  nearLimitMm,
  unitToMm,
} from './calculation';
import { createDefaultInput } from './types';
import {
  evaluateDepthOfField,
  validateDepthOfFieldInput,
} from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function approx(actual: number, expected: number, eps = 1e-3) {
  assert.ok(
    Math.abs(actual - expected) <= eps,
    `expected ${expected}, got ${actual}`,
  );
}

const COC_FF = 0.029;

// TEST 1 — FF portrait 50/2.8 @ 2000 mm
{
  const f = 50;
  const N = 2.8;
  const s = 2000;
  const H = hyperfocalDistanceMm(f, N, COC_FF);
  const expectedH = (f * f) / (N * COC_FF) + f;
  approx(H, expectedH, 1e-6);
  const Dn = nearLimitMm(H, s, f);
  const Df = farLimitMm(H, s, f);
  assert.ok(Df != null);
  approx(Dn, (H * s) / (H + s - f), 1e-6);
  approx(Df!, (H * s) / (H - (s - f)), 1e-6);
  assert.ok(Dn < s && s < Df!);
  assert.ok(Df! - Dn > 0);
}

// TEST 2 — wide landscape 24/8 @ 3000
{
  const H = hyperfocalDistanceMm(24, 8, COC_FF);
  const Dn = nearLimitMm(H, 3000, 24);
  const Df = farLimitMm(H, 3000, 24);
  assert.ok(Number.isFinite(H) && Number.isFinite(Dn));
  assert.ok(Df == null || Df > 3000);
}

// TEST 3 — tele 85/2 @ 3000
{
  const H = hyperfocalDistanceMm(85, 2, COC_FF);
  const Dn = nearLimitMm(H, 3000, 85);
  const Df = farLimitMm(H, 3000, 85);
  assert.ok(Df != null);
  assert.ok(Dn < 3000 && Df! > 3000);
  assert.ok(Df! - Dn < 2000); // relatively shallow
}

// TEST 4 — APS-C CoC 0.019, 35/4 @ 2000
{
  const H = hyperfocalDistanceMm(35, 4, 0.019);
  const Dn = nearLimitMm(H, 2000, 35);
  const Df = farLimitMm(H, 2000, 35);
  assert.ok(Number.isFinite(H) && Number.isFinite(Dn) && Df != null);
}

// TEST 5 — hyperfocal focusing → far infinity
{
  const H = hyperfocalDistanceMm(50, 8, COC_FF);
  const Dn = nearLimitMm(H, H, 50);
  const Df = farLimitMm(H, H, 50);
  assert.equal(Df, null);
  approx(Dn, H / 2, H * 0.05); // ≈ H/2 for large H ≫ f
}

// TEST 6 — units
{
  approx(unitToMm(2, 'm'), 2000);
  approx(unitToMm(200, 'cm'), 2000);
  approx(unitToMm(2000, 'mm'), 2000);
  approx(unitToMm(2000 / 25.4, 'in'), 2000, 1e-6);
  approx(unitToMm(2000 / 304.8, 'ft'), 2000, 1e-6);
  approx(mmToUnit(2000, 'm'), 2);
}

// TEST 7 — aperture change deepens DoF (larger N → smaller H, deeper DoF)
{
  const H28 = hyperfocalDistanceMm(50, 2.8, COC_FF);
  const H8 = hyperfocalDistanceMm(50, 8, COC_FF);
  assert.ok(H8 < H28);
  const dof28 =
    farLimitMm(H28, 2000, 50)! - nearLimitMm(H28, 2000, 50);
  const dof8 =
    farLimitMm(H8, 2000, 50)! - nearLimitMm(H8, 2000, 50);
  assert.ok(dof8 > dof28);
}

// TEST 8 — longer FL shallows DoF at same distance
{
  const Hw = hyperfocalDistanceMm(24, 4, COC_FF);
  const Ht = hyperfocalDistanceMm(85, 4, COC_FF);
  const dofw = farLimitMm(Hw, 3000, 24)! - nearLimitMm(Hw, 3000, 24);
  const doft = farLimitMm(Ht, 3000, 85)! - nearLimitMm(Ht, 3000, 85);
  assert.ok(doft < dofw);
}

// TEST 9 — custom CoC
{
  const H = hyperfocalDistanceMm(50, 2.8, 0.02);
  assert.ok(H > hyperfocalDistanceMm(50, 2.8, 0.03));
}

// TEST 10 — invalid
{
  const blank = createDefaultInput();
  blank.focalLength = '0';
  assert.ok(validateDepthOfFieldInput(blank).focalLength);
  blank.focalLength = '50';
  blank.cocMm = '-1';
  assert.ok(validateDepthOfFieldInput(blank).cocMm);
  blank.cocMm = '0.029';
  blank.subjectDistance = '0';
  assert.ok(validateDepthOfFieldInput(blank).subjectDistance);
  blank.subjectDistance = '0.04';
  blank.distanceUnit = 'm'; // 40 mm < 50 mm FL
  assert.ok(validateDepthOfFieldInput(blank).subjectDistance);
  assert.ok(Number.isNaN(hyperfocalDistanceMm(0, 2.8, 0.029)));
}

// Integration default
{
  const { result, errors } = evaluateDepthOfField(createDefaultInput());
  assert.equal(Object.keys(errors).length, 0);
  assert.ok(result);
  assert.ok(result!.nearLimitMm < result!.subjectDistanceMm);
  assert.ok(!Number.isNaN(result!.hyperfocalMm));
  if (!result!.farIsInfinity) {
    assert.ok(result!.farLimitMm! > result!.subjectDistanceMm);
  }
}

{
  const worked = buildDepthOfFieldResult({ ...WORKED_EXAMPLE.inputs });
  assert.ok(Math.abs(worked.hyperfocalMm - WORKED_EXAMPLE.outputs.hyperfocalMm) < 1e-6);
  assert.ok(Math.abs(worked.nearLimitMm - WORKED_EXAMPLE.outputs.nearLimitMm) < 1e-6);
  assert.ok(worked.farLimitMm != null);
  assert.ok(Math.abs(worked.farLimitMm! - WORKED_EXAMPLE.outputs.farLimitMm) < 1e-6);
  assert.equal(worked.farIsInfinity, WORKED_EXAMPLE.outputs.farIsInfinity);
  assert.ok(worked.totalDofMm != null);
  assert.ok(Math.abs(worked.totalDofMm! - WORKED_EXAMPLE.outputs.totalDofMm) < 1e-6);
  assert.ok(Math.abs(worked.frontDofMm - WORKED_EXAMPLE.outputs.frontDofMm) < 1e-6);
  assert.ok(worked.rearDofMm != null);
  assert.ok(Math.abs(worked.rearDofMm! - WORKED_EXAMPLE.outputs.rearDofMm) < 1e-6);
  assert.equal(worked.summaryText, WORKED_EXAMPLE.outputs.summaryText);
  assert.equal(worked.explanation, WORKED_EXAMPLE.outputs.explanation);
}

console.log('depth-of-field calculation.test.ts: ok');
