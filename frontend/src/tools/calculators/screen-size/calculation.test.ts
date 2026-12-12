/**
 * Independent mathematical fixtures for Screen Size Calculator.
 * Run: npx tsx src/tools/calculators/screen-size/calculation.test.ts
 */

import { simplifyAspectRatio } from '@/tools/calculators/aspect-ratio/calculation';
import {
  arcLength,
  buildScreenSizeResult,
  centralAngleRad,
  chordLength,
  inchesToCm,
  inchesToMm,
  sagitta,
  screenArea,
  screenDiagonal,
  screenHeightFromDiagonal,
  screenWidthFromDiagonal,
} from './calculation';
import { applyScreenSizeEdit, evaluateScreenSize } from './validation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

function assert(cond: boolean, msg?: string): void {
  if (!cond) throw new Error(msg ?? 'assertion failed');
}

function assertEqual(actual: unknown, expected: unknown): void {
  if (actual !== expected) {
    throw new Error(`expected ${String(expected)}, got ${String(actual)}`);
  }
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

// TEST 1 — 55" 16:9
{
  const w = screenWidthFromDiagonal(55, 16, 9);
  const h = screenHeightFromDiagonal(55, 16, 9);
  approx(w, 47.94, 0.05, '55" width');
  approx(h, 26.96, 0.05, '55" height');
}

// TEST 2 — 65" 16:9
{
  approx(screenWidthFromDiagonal(65, 16, 9), 56.65, 0.05, '65" width');
  approx(screenHeightFromDiagonal(65, 16, 9), 31.87, 0.05, '65" height');
}

// TEST 3 — 34" 21:9
{
  approx(screenWidthFromDiagonal(34, 21, 9), 31.25, 0.1, '34" UW width');
  approx(screenHeightFromDiagonal(34, 21, 9), 13.39, 0.1, '34" UW height');
}

// TEST 4 — 20" 4:3
{
  approx(screenWidthFromDiagonal(20, 4, 3), 16, 1e-9, '20" 4:3 W');
  approx(screenHeightFromDiagonal(20, 4, 3), 12, 1e-9, '20" 4:3 H');
}

// TEST 5 — W/H → diagonal
{
  const d = screenDiagonal(16, 9);
  approx(d, 18.36, 0.02, '16×9 diagonal');
  assert(simplifyAspectRatio(16, 9).ratioLabel === '16:9', '16:9 AR');
}

// TEST 6 — unit conversion
{
  approx(inchesToCm(55), 139.7, 1e-9, '55 in → cm');
  approx(inchesToMm(55), 1397, 1e-9, '55 in → mm');
}

// TEST 7 — area
{
  approx(screenArea(16, 9), 144, 1e-9, '16×9 area');
}

// TEST 8 — custom 30" 3:2
{
  const w = screenWidthFromDiagonal(30, 3, 2);
  const h = screenHeightFromDiagonal(30, 3, 2);
  approx(w, 24.944, 0.05, '30" 3:2 W');
  approx(h, 16.629, 0.05, '30" 3:2 H');
  approx(screenDiagonal(w, h), 30, 0.05, 'round-trip D');
}

// TEST 9 — curved geometry
{
  const R = 1800; // mm
  const C = 800; // mm chord
  const theta = centralAngleRad(C, R);
  assert(Number.isFinite(theta), 'theta ok');
  approx(chordLength(R, theta), C, 1e-6, 'chord reverse');
  approx(arcLength(R, theta), R * theta, 1e-6, 'arc');
  const S = sagitta(R, C);
  assert(S > 0 && S < R, `sagitta ${S}`);
  // known: S = R - sqrt(R^2 - (C/2)^2)
  approx(S, R - Math.sqrt(R * R - (C / 2) * (C / 2)), 1e-9, 'sagitta formula');
}

// TEST 10 — evaluate defaults + dynamics
{
  const ev = evaluateScreenSize(createDefaultInput());
  assert(ev.result != null, 'default evaluates');
  approx(ev.result!.widthIn, 47.94, 0.05, 'default W');
  approx(ev.result!.heightIn, 26.96, 0.05, 'default H');

  const uw = applyScreenSizeEdit(createDefaultInput(), {
    aspectPreset: '21-9',
    diagonal: '34',
  });
  const ev2 = evaluateScreenSize(uw);
  assert(ev2.result != null, '34" 21:9 evaluates');
  approx(ev2.result!.widthIn, 31.25, 0.1, 'UW W');

  const wh = applyScreenSizeEdit(createDefaultInput(), {
    mode: 'width-height',
    width: '16',
    height: '9',
    sizeUnit: 'in',
  });
  const ev3 = evaluateScreenSize(wh);
  assert(ev3.result != null, 'W×H mode');
  approx(ev3.result!.diagonalIn, 18.36, 0.02, 'W×H diagonal');
  assert(ev3.result!.aspectLabel === '16:9', 'W×H aspect');

  const curved = applyScreenSizeEdit(createDefaultInput(), {
    screenType: 'curved',
    curvaturePreset: '1800R',
  });
  const ev4 = evaluateScreenSize(curved);
  assert(ev4.result != null, 'curved evaluates');
  assert(ev4.result!.sagittaIn != null && ev4.result!.sagittaIn > 0, 'sagitta');
  assert(ev4.result!.arcIn != null && ev4.result!.arcIn > ev4.result!.widthIn, 'arc > chord');
}

// TEST 11 — validation
{
  const z = evaluateScreenSize(
    applyScreenSizeEdit(createDefaultInput(), { diagonal: '0' }),
  );
  assert(z.result == null, 'zero diagonal rejected');

  const neg = evaluateScreenSize(
    applyScreenSizeEdit(createDefaultInput(), { diagonal: '-10' }),
  );
  assert(neg.result == null, 'negative rejected');

  const badR = evaluateScreenSize(
    applyScreenSizeEdit(createDefaultInput(), {
      screenType: 'curved',
      curvaturePreset: 'custom',
      curvatureRadiusMm: '0',
    }),
  );
  assert(badR.result == null, 'zero R rejected');

  const badSide = evaluateScreenSize(
    applyScreenSizeEdit(createDefaultInput(), {
      mode: 'diagonal-side',
      diagonal: '20',
      width: '25',
      sideDrive: 'width',
    }),
  );
  assert(badSide.result == null, 'width > diagonal rejected');
}

// WORKED_EXAMPLE lock
{
  const widthIn = screenWidthFromDiagonal(
    WORKED_EXAMPLE.inputs.diagonalIn,
    WORKED_EXAMPLE.inputs.aspectA,
    WORKED_EXAMPLE.inputs.aspectB,
  );
  const heightIn = screenHeightFromDiagonal(
    WORKED_EXAMPLE.inputs.diagonalIn,
    WORKED_EXAMPLE.inputs.aspectA,
    WORKED_EXAMPLE.inputs.aspectB,
  );
  const actual = buildScreenSizeResult({
    aspectA: WORKED_EXAMPLE.inputs.aspectA,
    aspectB: WORKED_EXAMPLE.inputs.aspectB,
    aspectLabel: WORKED_EXAMPLE.inputs.aspectLabel,
    aspectUse: WORKED_EXAMPLE.inputs.aspectUse,
    screenType: WORKED_EXAMPLE.inputs.screenType,
    mode: WORKED_EXAMPLE.inputs.mode,
    diagonalIn: WORKED_EXAMPLE.inputs.diagonalIn,
    widthIn,
    heightIn,
    curvatureRadiusMm: null,
  });
  assert(Math.abs(actual.widthIn - WORKED_EXAMPLE.outputs.widthIn) < 1e-6);
  assert(Math.abs(actual.heightIn - WORKED_EXAMPLE.outputs.heightIn) < 1e-6);
  assert(Math.abs(actual.areaIn2 - WORKED_EXAMPLE.outputs.areaIn2) < 1e-6);
  assert(Math.abs(actual.diagonalCm - WORKED_EXAMPLE.outputs.diagonalCm) < 1e-6);
  assert(Math.abs(actual.widthCm - WORKED_EXAMPLE.outputs.widthCm) < 1e-6);
  assert(Math.abs(actual.heightCm - WORKED_EXAMPLE.outputs.heightCm) < 1e-6);
  assert(Math.abs(actual.areaCm2 - WORKED_EXAMPLE.outputs.areaCm2) < 1e-6);
  assertEqual(actual.summaryText, WORKED_EXAMPLE.outputs.summaryText);
}

console.log('screen-size calculation.test.ts: all fixtures passed');
