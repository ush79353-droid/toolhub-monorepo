/**
 * Independent mathematical fixtures for TV Size Calculator.
 * Run: npx tsx src/tools/calculators/tv-size/calculation.test.ts
 */

import {
  diagonalToMeters,
  horizontalPixelsForAspect,
  metersToFeet,
  metersToInches,
  minimalViewingDistance,
  optimalViewingDistance,
  pixelPitch,
  screenHeightFromDiagonal,
  screenPpi,
  screenWidthFromDiagonal,
} from './calculation';
import { applyTvSizeEdit, evaluateTvSize } from './validation';
import { ACUITY_ARCMIN_DEG, createDefaultInput, RESOLUTION_PRESETS } from './types';
import { WORKED_EXAMPLE } from './worked-example';

function assert(cond: boolean, msg: string): void {
  if (!cond) throw new Error(msg);
}

function approx(
  actual: number,
  expected: number,
  tol: number,
  label: string,
): void {
  assert(
    Number.isFinite(actual) && Math.abs(actual - expected) <= tol,
    `${label}: expected ~${expected}, got ${actual}`,
  );
}

// TEST 1 — screen dimensions 45 in 16:9
{
  const d = diagonalToMeters(45, 'in');
  approx(d, 1.143, 1e-9, '45 in');
  const w = screenWidthFromDiagonal(d, 16, 9);
  const h = screenHeightFromDiagonal(d, 16, 9);
  approx(w * 100, 99.6, 0.2, 'width cm');
  // 16:9 H = W·9/16 ≈ 56.0 cm (brief’s 48.6 cm is inconsistent with W≈99.6)
  approx(h * 100, 56.0, 0.2, 'height cm');
  approx(h, (w * 9) / 16, 1e-9, 'H from W');
}

// TEST 2 — optimal distance
{
  const w = screenWidthFromDiagonal(diagonalToMeters(45, 'in'), 16, 9);
  approx(optimalViewingDistance(w, 30), 1.86, 0.02, 'Dopt');
}

// TEST 3 — PPI
{
  approx(screenPpi(1920, 1080, 45), 48.9, 0.1, 'PPI');
}

// TEST 4 — resolution mapping
{
  assert(RESOLUTION_PRESETS.length === 6, '6 profiles');
  assert(
    horizontalPixelsForAspect('1080p', 16, 9) === 1920,
    '1080p Nh',
  );
  assert(
    horizontalPixelsForAspect('2160p', 16, 9) === 3840,
    '4K Nh',
  );
  assert(
    horizontalPixelsForAspect('4320p', 16, 9) === 7680,
    '8K Nh',
  );
}

// TEST 5 — aspect ratios
{
  const d = 1;
  for (const [a, b] of [
    [4, 3],
    [16, 9],
    [21, 9],
    [32, 9],
  ] as const) {
    const w = screenWidthFromDiagonal(d, a, b);
    const h = screenHeightFromDiagonal(d, a, b);
    approx(Math.sqrt(w * w + h * h), 1, 1e-9, `${a}:${b} hypotenuse`);
    approx(w / h, a / b, 1e-9, `${a}:${b} ratio`);
  }
  const nh21 = horizontalPixelsForAspect('1080p', 21, 9);
  assert(nh21 === Math.round((1080 * 21) / 9), '21:9 Nh from Nv');
}

// TEST 6 — unit conversions
{
  approx(diagonalToMeters(100, 'cm'), 1, 1e-12, '100 cm');
  approx(metersToInches(1), 1 / 0.0254, 1e-9, 'm→in');
  approx(metersToFeet(0.3048), 1, 1e-9, 'm→ft');
}

// TEST 7 — minimum viewing distance (1′ acuity)
{
  const w = screenWidthFromDiagonal(diagonalToMeters(45, 'in'), 16, 9);
  const nh = 1920;
  const p = pixelPitch(w, nh);
  const dmin = minimalViewingDistance(w, nh, ACUITY_ARCMIN_DEG);
  const expected =
    p / (2 * Math.tan(((ACUITY_ARCMIN_DEG * Math.PI) / 180) / 2));
  approx(dmin, expected, 1e-9, 'Dmin formula');
  assert(dmin > 0, 'Dmin positive');
}

// TEST 8 — dynamic updates
{
  const base = evaluateTvSize(createDefaultInput());
  assert(base.result != null, 'default');
  const bigger = evaluateTvSize(
    applyTvSizeEdit(createDefaultInput(), { screenSize: '65' }),
  );
  assert(bigger.result != null, '65');
  assert(bigger.result!.widthM > base.result!.widthM, 'wider');
  assert(
    bigger.result!.optimalDistanceM > base.result!.optimalDistanceM,
    'farther Dopt',
  );
  const uhd = evaluateTvSize(
    applyTvSizeEdit(createDefaultInput(), { resolution: '2160p' }),
  );
  assert(uhd.result != null, '4K');
  assert(uhd.result!.ppi > base.result!.ppi, 'higher PPI');
  assert(
    uhd.result!.minimalDistanceM < base.result!.minimalDistanceM,
    'closer Dmin at higher res',
  );
}

// TEST 9 — invalid
{
  assert(
    evaluateTvSize(
      applyTvSizeEdit(createDefaultInput(), { screenSize: '0' }),
    ).result == null,
    'zero',
  );
  assert(
    evaluateTvSize(
      applyTvSizeEdit(createDefaultInput(), { screenSize: '-10' }),
    ).result == null,
    'neg',
  );
  assert(
    evaluateTvSize(
      applyTvSizeEdit(createDefaultInput(), { viewingAngleDeg: '0' }),
    ).result == null,
    'angle 0',
  );
  assert(
    evaluateTvSize(
      applyTvSizeEdit(createDefaultInput(), { viewingAngleDeg: '180' }),
    ).result == null,
    'angle 180',
  );
}

// TEST 10 — worked example bundle
{
  const ev = evaluateTvSize(
    applyTvSizeEdit(createDefaultInput(), {
      screenSize: '45',
      resolution: '1080p',
      aspectPreset: '16:9',
      viewingAngleDeg: '30',
    }),
  );
  assert(ev.result != null, 'example');
  approx(ev.result!.widthM * 100, 99.6, 0.2, 'ex W');
  approx(ev.result!.heightM * 100, 56.0, 0.2, 'ex H');
  approx(ev.result!.optimalDistanceM, 1.86, 0.02, 'ex Dopt');
  approx(ev.result!.ppi, 48.9, 0.1, 'ex PPI');
}

// WORKED_EXAMPLE — SEO locked scenario
{
  const ev = evaluateTvSize(WORKED_EXAMPLE.inputs);
  assert(ev.result != null, 'worked example result');
  const r = ev.result!;
  assert(r.diagonalIn === WORKED_EXAMPLE.outputs.diagonalIn, 'worked diagonalIn');
  approx(r.widthM, WORKED_EXAMPLE.outputs.widthM, 1e-6, 'worked widthM');
  approx(r.heightM, WORKED_EXAMPLE.outputs.heightM, 1e-6, 'worked heightM');
  approx(r.optimalDistanceM, WORKED_EXAMPLE.outputs.optimalDistanceM, 1e-6, 'worked Dopt');
  approx(r.minimalDistanceM, WORKED_EXAMPLE.outputs.minimalDistanceM, 1e-6, 'worked Dmin');
  approx(r.ppi, WORKED_EXAMPLE.outputs.ppi, 1e-6, 'worked PPI');
  assert(r.summaryText === WORKED_EXAMPLE.outputs.summaryText, 'worked summaryText');
}

console.log('tv-size calculation.test.ts: all fixtures passed');
