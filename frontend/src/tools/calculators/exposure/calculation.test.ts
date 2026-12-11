/**
 * Independent fixtures for Exposure Calculator.
 * Run: npx tsx src/tools/calculators/exposure/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  apertureStops,
  buildExposureResult,
  combinedDeltaEv,
  ev100,
  evAtIso,
  isoStops,
  ndStopsFromOpticalDensity,
  ndStopsFromTransmission,
  parseShutterSeconds,
  shutterStops,
} from './calculation';
import { createDefaultInput } from './types';
import { evaluateExposure, validateExposureInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function approx(actual: number, expected: number, eps = 1e-3) {
  assert.ok(
    Math.abs(actual - expected) <= eps,
    `expected ${expected}, got ${actual}`,
  );
}

// TEST 1 — f/4, 1/125, ISO 100 → EV100 ≈ log2(2000) ≈ 10.966
{
  const t = parseShutterSeconds('1/125')!;
  approx(t, 1 / 125);
  const e = ev100(4, t);
  approx(e, Math.log2(2000), 1e-6);
  approx(e, 10.966, 0.01);
}

// TEST 2 — ISO 200 → EV ≈ 9.966
{
  const e100 = ev100(4, 1 / 125);
  approx(evAtIso(e100, 200), e100 - 1, 1e-9);
  approx(evAtIso(e100, 200), 9.966, 0.01);
}

// TEST 3 — ISO 400 → EV ≈ 8.966
{
  const e100 = ev100(4, 1 / 125);
  approx(evAtIso(e100, 400), e100 - 2, 1e-9);
  approx(evAtIso(e100, 400), 8.966, 0.01);
}

// TEST 4 — aperture full stops (~1 stop each)
{
  approx(apertureStops(5.6, 4), 1, 0.05);
  approx(apertureStops(8, 5.6), 1, 0.05);
  approx(apertureStops(4, 5.6), -1, 0.05);
}

// TEST 5 — shutter doubling = 1 stop
{
  approx(shutterStops(1 / 250, 1 / 125), -1, 1e-9);
  approx(shutterStops(1 / 500, 1 / 250), -1, 1e-9);
  approx(shutterStops(1 / 60, 1 / 125), 1, 0.1); // marked 1/60 ≠ exact 2×
}

// TEST 6 — ISO doubling
{
  approx(isoStops(200, 100), 1);
  approx(isoStops(400, 200), 1);
  approx(isoStops(800, 400), 1);
}

// TEST 7 — compensation via evaluate
{
  const input = createDefaultInput();
  input.compensationEv = '1';
  const { result } = evaluateExposure(input);
  assert.ok(result);
  approx(result!.finalAdjustmentEv, result!.deltaEv + 1, 1e-9);
  input.compensationEv = '-2';
  const r2 = evaluateExposure(input).result!;
  approx(r2.finalAdjustmentEv, r2.deltaEv - 2, 1e-9);
}

// TEST 8 — ND OD 0.3 ≈ −1 stop (0.3·log2(10) ≈ 0.997)
{
  approx(ndStopsFromOpticalDensity(0.3), -Math.log2(10) * 0.3, 1e-9);
  approx(ndStopsFromOpticalDensity(0.3), -1, 0.02);
  approx(ndStopsFromTransmission(0.5), -1, 1e-9);
}

// TEST 9 — equivalent: +1 aperture stop compensated by 2× shutter
{
  const a = apertureStops(5.6, 4); // ~+1 (less light)
  const s = shutterStops(1 / 60, 1 / 125); // ~+1 (more light)
  approx(combinedDeltaEv(a, s, 0), 0, 0.1);
}

// TEST 10 — invalid
{
  const blank = createDefaultInput();
  blank.aperture = '0';
  assert.ok(validateExposureInput(blank).aperture);
  blank.aperture = '4';
  blank.shutterSeconds = '-1';
  assert.ok(validateExposureInput(blank).shutterSeconds);
  blank.shutterSeconds = '1/125';
  blank.iso = '0';
  assert.ok(validateExposureInput(blank).iso);
  blank.iso = '100';
  blank.ndOpticalDensity = '-0.1';
  assert.ok(validateExposureInput(blank).ndOpticalDensity);
  assert.ok(Number.isNaN(ev100(0, 1 / 125)));
  assert.ok(Number.isNaN(evAtIso(10, -1)));
}

// Integration default
{
  const { result, errors } = evaluateExposure(createDefaultInput());
  assert.equal(Object.keys(errors).length, 0);
  assert.ok(result);
  approx(result!.ev100, Math.log2(2000), 1e-6);
  assert.ok(Number.isFinite(result!.finalAdjustmentEv));
}

{
  const example = buildExposureResult({
    aperture: WORKED_EXAMPLE.inputs.aperture,
    focalLengthMm: WORKED_EXAMPLE.inputs.focalLengthMm,
    shutterSeconds: WORKED_EXAMPLE.inputs.shutterSeconds,
    iso: WORKED_EXAMPLE.inputs.iso,
    ndOpticalDensity: WORKED_EXAMPLE.inputs.ndOpticalDensity,
    compensationEv: WORKED_EXAMPLE.inputs.compensationEv,
  });
  assert.ok(Math.abs(example.ev100 - WORKED_EXAMPLE.outputs.ev100) < 1e-6);
  assert.ok(Math.abs(example.evIso - WORKED_EXAMPLE.outputs.evIso) < 1e-6);
  assert.ok(
    Math.abs(example.apertureStops - WORKED_EXAMPLE.outputs.apertureStops) < 1e-6,
  );
  assert.equal(example.shutterStops, WORKED_EXAMPLE.outputs.shutterStops);
  assert.equal(example.isoStops, WORKED_EXAMPLE.outputs.isoStops);
  assert.equal(example.ndStops, WORKED_EXAMPLE.outputs.ndStops);
  assert.ok(Math.abs(example.deltaEv - WORKED_EXAMPLE.outputs.deltaEv) < 1e-6);
  assert.ok(
    Math.abs(
      example.finalAdjustmentEv - WORKED_EXAMPLE.outputs.finalAdjustmentEv,
    ) < 1e-6,
  );
  assert.equal(example.exposureBias, WORKED_EXAMPLE.outputs.exposureBias);
  assert.equal(example.summaryText, WORKED_EXAMPLE.outputs.summaryText);
}

console.log('exposure calculation.test.ts: ok');
