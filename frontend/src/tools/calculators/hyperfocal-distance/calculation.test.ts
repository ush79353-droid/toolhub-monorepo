/**
 * Independent fixtures for Hyperfocal Distance Calculator.
 * Run: npx tsx src/tools/calculators/hyperfocal-distance/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  cocFromSensorMm,
  farLimitMm,
  hyperfocalDistanceMm,
  mmToUnit,
  nearLimitMm,
  unitToMm,
} from './calculation';
import { createDefaultInput } from './types';
import {
  evaluateHyperfocal,
  resolveCocMm,
  validateHyperfocalInput,
} from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function approx(actual: number, expected: number, eps = 1e-3) {
  assert.ok(
    Math.abs(actual - expected) <= eps,
    `expected ${expected}, got ${actual}`,
  );
}

// TEST 1 — Standard full-frame example (c = 0.03)
{
  const H = hyperfocalDistanceMm(50, 8, 0.03);
  approx(H, 10466.6666667, 1e-4);
  approx(mmToUnit(H, 'm'), 10.46666667, 1e-4);
}

// TEST 2 — 50 mm at f/16
{
  const H = hyperfocalDistanceMm(50, 16, 0.03);
  approx(mmToUnit(H, 'm'), 5.25833333, 1e-3);
}

// TEST 3 — 24 mm at f/8
{
  const H = hyperfocalDistanceMm(24, 8, 0.03);
  approx(mmToUnit(H, 'm'), 2.424, 1e-3);
}

// TEST 4 — Unit conversion consistency
{
  const H = hyperfocalDistanceMm(50, 8, 0.03);
  approx(mmToUnit(H, 'mm'), H, 1e-9);
  approx(mmToUnit(H, 'cm'), H / 10, 1e-9);
  approx(mmToUnit(H, 'm'), H / 1000, 1e-9);
  approx(mmToUnit(H, 'in'), H / 25.4, 1e-9);
  approx(mmToUnit(H, 'ft'), H / 304.8, 1e-9);
  approx(unitToMm(mmToUnit(H, 'ft'), 'ft'), H, 1e-6);
}

// TEST 5 — Focus at hyperfocal → near ≈ H/2, far ∞
{
  const H = hyperfocalDistanceMm(50, 8, 0.03);
  const Dn = nearLimitMm(H, H, 50);
  const Df = farLimitMm(H, H, 50);
  assert.equal(Df, null);
  approx(Dn, H / 2, H * 0.01);
}

// TEST 6 — Focus before hyperfocal
{
  const H = hyperfocalDistanceMm(50, 8, 0.03);
  const s = 5000;
  assert.ok(s < H);
  const Dn = nearLimitMm(H, s, 50);
  const Df = farLimitMm(H, s, 50);
  assert.ok(Df != null);
  approx(Dn, (H * s) / (H + s - 50), 1e-6);
  approx(Df!, (H * s) / (H - (s - 50)), 1e-6);
  assert.ok(Dn < s && s < Df!);
}

// TEST 7 — Far limit infinity at/beyond H
{
  const H = hyperfocalDistanceMm(50, 8, 0.03);
  assert.equal(farLimitMm(H, H, 50), null);
  assert.equal(farLimitMm(H, H + 100, 50), null);
}

// TEST 8 — Sensor size changes CoC in auto mode
{
  const base = createDefaultInput();
  const ff = resolveCocMm({ ...base, sensorPreset: 'full-frame' });
  const mft = resolveCocMm({ ...base, sensorPreset: 'mft', cocMm: '0.015' });
  assert.equal(ff, 0.029);
  assert.equal(mft, 0.015);
  assert.ok(ff! > mft!);
}

// TEST 9 — Custom CoC + custom sensor diagonal/1500
{
  const custom = resolveCocMm({
    ...createDefaultInput(),
    sensorPreset: 'custom',
    sensorWidthMm: '36',
    sensorHeightMm: '24',
    cocAuto: true,
  });
  approx(custom!, cocFromSensorMm(36, 24), 1e-9);
  approx(custom!, Math.hypot(36, 24) / 1500, 1e-9);

  const manual = resolveCocMm({
    ...createDefaultInput(),
    cocAuto: false,
    cocMm: '0.03',
  });
  assert.equal(manual, 0.03);
}

// TEST 10 — Invalid inputs
{
  const blank = {
    ...createDefaultInput(),
    focalLength: '0',
    aperture: '-1',
    cocMm: '0',
    cocAuto: false,
  };
  const errors = validateHyperfocalInput(blank);
  assert.ok(errors.focalLength);
  assert.ok(errors.aperture);
  assert.ok(errors.cocMm);

  const neg = evaluateHyperfocal({
    ...createDefaultInput(),
    focalLength: '-50',
  });
  assert.equal(neg.result, null);

  const badFocus = evaluateHyperfocal({
    ...createDefaultInput(),
    focusMode: 'custom',
    focusDistance: '0.01',
    distanceUnit: 'm',
    focalLength: '50',
    focalUnit: 'mm',
  });
  assert.ok(badFocus.errors.focusDistance);
  assert.equal(badFocus.result, null);
}

// TEST 11 — Precision / evaluate happy path
{
  const evaled = evaluateHyperfocal(createDefaultInput());
  assert.equal(evaled.errors.form, undefined);
  assert.ok(evaled.result);
  const r = evaled.result!;
  approx(r.hyperfocalMm, hyperfocalDistanceMm(50, 8, 0.029), 1e-6);
  assert.equal(r.farIsInfinity, true);
  assert.ok(r.focusedAtHyperfocal);
  assert.ok(Number.isFinite(r.nearLimitMm));
  assert.ok(!Number.isNaN(r.hyperfocalMm));
}

{
  const H = hyperfocalDistanceMm(
    WORKED_EXAMPLE.inputs.focalLengthMm,
    WORKED_EXAMPLE.inputs.aperture,
    WORKED_EXAMPLE.inputs.cocMm,
  );
  assert.ok(
    Math.abs(H - WORKED_EXAMPLE.outputs.hyperfocalDistanceMm) < 1e-6,
  );
  assert.ok(
    Math.abs(mmToUnit(H, 'm') - WORKED_EXAMPLE.outputs.hyperfocalDistanceM) <
      1e-6,
  );
}

console.log('hyperfocal-distance calculation.test.ts: ok');
