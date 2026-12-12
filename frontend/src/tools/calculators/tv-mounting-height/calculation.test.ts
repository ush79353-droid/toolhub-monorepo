/**
 * Independent mathematical fixtures for TV Mounting Height Calculator.
 * Run: npx tsx src/tools/calculators/tv-mounting-height/calculation.test.ts
 */

import {
  degToRad,
  diagonalToMeters,
  lengthToMeters,
  metersToLength,
  optimalWatchingDistance,
  projectedScreenHeight,
  screenHeightFromDiagonal,
  screenWidthFromDiagonal,
  tvBottomHeight,
  tvCenterHeight,
  tvTopHeight,
} from './calculation';
import {
  applyTvMountingHeightEdit,
  evaluateTvMountingHeight,
} from './validation';
import { createDefaultInput, type TvMountingHeightInput } from './types';
import assertStrict from 'node:assert/strict';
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

// TEST 1 — screen dimensions (55 in 16:9)
{
  const d = diagonalToMeters(55, 'in');
  approx(d, 1.397, 1e-9, '55 in → m');
  const w = screenWidthFromDiagonal(d);
  const h = screenHeightFromDiagonal(d);
  approx(w * 100, 121.7, 0.3, 'width cm');
  approx(h * 100, 68.5, 0.3, 'height cm');
}

// TEST 2 — viewing distance
{
  const w = screenWidthFromDiagonal(diagonalToMeters(55, 'in'));
  const dist = optimalWatchingDistance(w, 30);
  approx(dist, 2.278, 0.02, 'D ~2.278 m');
}

// TEST 3 — ideal TV center
{
  const w = screenWidthFromDiagonal(diagonalToMeters(55, 'in'));
  const dist = optimalWatchingDistance(w, 30);
  const tvh = tvCenterHeight(1, dist, 30);
  approx(tvh, 2.315, 0.02, 'TVH ~2.315 m');
}

// TEST 4 — bottom edge
{
  const w = screenWidthFromDiagonal(diagonalToMeters(55, 'in'));
  const h = screenHeightFromDiagonal(diagonalToMeters(55, 'in'));
  const dist = optimalWatchingDistance(w, 30);
  const tvh = tvCenterHeight(1, dist, 30);
  const bottom = tvBottomHeight(tvh, projectedScreenHeight(h, 0));
  approx(bottom, 1.972, 0.02, 'bottom ~1.972 m');
}

// TEST 5 — top edge
{
  const center = 2.315;
  const h = 0.686;
  approx(tvTopHeight(center, h), center + h / 2, 1e-12, 'top');
}

// TEST 6 — unit conversions
{
  approx(lengthToMeters(100, 'cm'), 1, 1e-12, '100 cm');
  approx(metersToLength(1, 'in'), 1 / 0.0254, 1e-9, '1 m → in');
  approx(diagonalToMeters(100, 'cm'), 1, 1e-12, '100 cm diagonal');
  approx(degToRad(180), Math.PI, 1e-12, 'deg→rad');
}

// TEST 7 — custom distance mode
{
  const custom = evaluateTvMountingHeight(
    applyTvMountingHeightEdit(createDefaultInput(), {
      distanceMode: 'custom',
      customDistance: '200',
      customDistanceUnit: 'cm',
    }),
  );
  assert(custom.result != null, 'custom evaluates');
  approx(custom.result!.distanceM, 2, 1e-12, 'custom 2 m');
  const opt = evaluateTvMountingHeight(createDefaultInput());
  assert(opt.result != null, 'optimal evaluates');
  assert(
    Math.abs(custom.result!.tvCenterM - opt.result!.tvCenterM) > 0.01,
    'custom changes TVH',
  );
}

// TEST 8 — tilt projection
{
  const h = 0.686;
  approx(projectedScreenHeight(h, 0), h, 1e-12, 'tilt 0');
  approx(projectedScreenHeight(h, 60), h * 0.5, 1e-9, 'tilt 60 → cos');
  const tilted = evaluateTvMountingHeight(
    applyTvMountingHeightEdit(createDefaultInput(), { tiltAngleDeg: '30' }),
  );
  const flat = evaluateTvMountingHeight(createDefaultInput());
  assert(tilted.result != null && flat.result != null, 'tilt eval');
  assert(
    tilted.result!.projectedHeightM < flat.result!.projectedHeightM,
    'tilt shrinks Hv',
  );
  assert(
    tilted.result!.tvBottomM > flat.result!.tvBottomM,
    'tilt raises bottom edge',
  );
}

// TEST 9 — invalid values
{
  assert(
    evaluateTvMountingHeight(
      applyTvMountingHeightEdit(createDefaultInput(), { screenSize: '0' }),
    ).result == null,
    'zero screen',
  );
  assert(
    evaluateTvMountingHeight(
      applyTvMountingHeightEdit(createDefaultInput(), { screenSize: '-55' }),
    ).result == null,
    'neg screen',
  );
  assert(
    evaluateTvMountingHeight(
      applyTvMountingHeightEdit(createDefaultInput(), {
        distanceMode: 'custom',
        customDistance: '-1',
      }),
    ).result == null,
    'neg distance',
  );
  assert(
    evaluateTvMountingHeight(
      applyTvMountingHeightEdit(createDefaultInput(), {
        viewingAngleDeg: '95',
      }),
    ).result == null,
    'angle >= 90 for TVH',
  );
  assert(
    evaluateTvMountingHeight(
      applyTvMountingHeightEdit(createDefaultInput(), { tiltAngleDeg: '90' }),
    ).result == null,
    'tilt 90',
  );
}

// TEST 10 — dynamic default
{
  const ev = evaluateTvMountingHeight(createDefaultInput());
  assert(ev.result != null, 'default ok');
  approx(ev.result!.tvCenterM, 2.315, 0.02, 'default TVH');
  approx(ev.result!.tvBottomM, 1.972, 0.02, 'default bottom');
  approx(ev.result!.distanceM, 2.278, 0.02, 'default D');

  const bigger = evaluateTvMountingHeight(
    applyTvMountingHeightEdit(createDefaultInput(), { screenSize: '65' }),
  );
  assert(bigger.result != null, '65 in');
  assert(bigger.result!.distanceM > ev.result!.distanceM, 'larger D');
}

// TEST 11 — WORKED_EXAMPLE
{
  const input: TvMountingHeightInput = {
    ...createDefaultInput(),
    screenSize: WORKED_EXAMPLE.inputs.screenSize,
    screenUnit: WORKED_EXAMPLE.inputs.screenUnit,
    watchingHeight: WORKED_EXAMPLE.inputs.watchingHeight,
    watchingUnit: WORKED_EXAMPLE.inputs.watchingUnit,
    viewingAngleDeg: WORKED_EXAMPLE.inputs.viewingAngleDeg,
    tiltAngleDeg: WORKED_EXAMPLE.inputs.tiltAngleDeg,
    distanceMode: WORKED_EXAMPLE.inputs.distanceMode,
  };
  const worked = evaluateTvMountingHeight(input);
  assert(worked.result != null, 'WORKED_EXAMPLE evaluates');
  approx(
    worked.result!.distanceM,
    WORKED_EXAMPLE.outputs.distanceM,
    1e-6,
    'WORKED_EXAMPLE distanceM',
  );
  approx(
    worked.result!.tvCenterM,
    WORKED_EXAMPLE.outputs.tvCenterM,
    1e-6,
    'WORKED_EXAMPLE tvCenterM',
  );
  approx(
    worked.result!.tvBottomM,
    WORKED_EXAMPLE.outputs.tvBottomM,
    1e-6,
    'WORKED_EXAMPLE tvBottomM',
  );
  assertStrict.equal(worked.result!.summaryText, WORKED_EXAMPLE.outputs.summaryText);
}

console.log('tv-mounting-height calculation.test.ts: all fixtures passed');
