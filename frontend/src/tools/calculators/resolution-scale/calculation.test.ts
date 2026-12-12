/**
 * Independent mathematical fixtures for Resolution Scale Calculator.
 * Run: npx tsx src/tools/calculators/resolution-scale/calculation.test.ts
 */

import { simplifyAspectRatio } from '@/tools/calculators/aspect-ratio/calculation';
import {
  areaRatio,
  buildResolutionScaleResult,
  heightFromWidthPreserve,
  megapixels,
  pixelCount,
  pixelPercentChange,
  scaleByPercent,
  scaleDimension,
  scalePercentFromFactor,
  horizontalScaleFactor,
  verticalScaleFactor,
} from './calculation';
import {
  applyResolutionScaleEdit,
  evaluateResolutionScale,
} from './validation';
import { createDefaultInput } from './types';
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

// TEST 1 — 150% upscaling
{
  const w2 = scaleByPercent(1920, 150);
  const h2 = scaleByPercent(1080, 150);
  approx(w2, 2880, 1e-9, '150% width');
  approx(h2, 1620, 1e-9, '150% height');
  const ar = simplifyAspectRatio(2880, 1620);
  assert(ar.ratioLabel === '16:9', `aspect ${ar.ratioLabel}`);
  approx(horizontalScaleFactor(1920, 2880), 1.5, 1e-9, '1.5× factor');
}

// TEST 2 — 50% downscaling
{
  approx(scaleByPercent(3840, 50), 1920, 1e-9, '50% width');
  approx(scaleByPercent(2160, 50), 1080, 1e-9, '50% height');
  approx(scaleDimension(3840, 0.5), 1920, 1e-9, '0.5×');
}

// TEST 3 — 2× scaling
{
  approx(scaleDimension(1920, 2), 3840, 1e-9, '2× W');
  approx(scaleDimension(1080, 2), 2160, 1e-9, '2× H');
}

// TEST 4 — pixel count
{
  approx(pixelCount(1920, 1080), 2_073_600, 0, '1080p pixels');
  approx(megapixels(1920, 1080), 2.0736, 1e-9, '1080p MP');
}

// TEST 5 — 4× pixel count
{
  const p1 = pixelCount(1920, 1080);
  const p2 = pixelCount(3840, 2160);
  approx(p2, 8_294_400, 0, '4K pixels');
  approx(areaRatio(p1, p2), 4, 1e-9, '4× area');
  approx(pixelPercentChange(p1, p2), 300, 1e-9, '300% increase');
}

// TEST 6 — custom target 2560×1440
{
  const sx = horizontalScaleFactor(1920, 2560);
  const sy = verticalScaleFactor(1080, 1440);
  approx(scalePercentFromFactor(sx), 133.333333333, 0.01, 'H %');
  approx(scalePercentFromFactor(sy), 133.333333333, 0.01, 'V %');
  assert(
    Math.abs(sx - sy) < 1e-9,
    'aspect preserved on 1440p target',
  );
}

// TEST 7 — non-uniform 2560×1080
{
  const sx = horizontalScaleFactor(1920, 2560);
  const sy = verticalScaleFactor(1080, 1080);
  approx(scalePercentFromFactor(sx), 133.333333333, 0.01, 'H non-uniform');
  approx(scalePercentFromFactor(sy), 100, 1e-9, 'V unchanged');
  const orig = simplifyAspectRatio(1920, 1080);
  const scaled = simplifyAspectRatio(2560, 1080);
  assert(orig.ratioLabel === '16:9', 'orig 16:9');
  assert(scaled.ratioLabel === '64:27', `scaled ${scaled.ratioLabel}`);
}

// TEST 8 — aspect preservation from width
{
  const h = heightFromWidthPreserve(1280, 1920, 1080);
  approx(h, 720, 1e-9, '1280 → 720 height');
}

// TEST 9 — megapixels 4K
{
  approx(megapixels(3840, 2160), 8.2944, 1e-9, '4K MP');
}

// TEST 10 — evaluate defaults + dynamic
{
  const ev = evaluateResolutionScale(createDefaultInput());
  assert(ev.result != null, 'default evaluates');
  assert(ev.result!.scaledWidth === 2880, 'default 2880');
  assert(ev.result!.scaledHeight === 1620, 'default 1620');
  approx(ev.result!.overallFactor, 1.5, 1e-6, 'overall 1.5');

  const half = applyResolutionScaleEdit(createDefaultInput(), {
    method: 'multiplier',
    scaleFactor: '0.5',
    scalePreset: 'custom',
  });
  const ev2 = evaluateResolutionScale(half);
  assert(ev2.result != null, '0.5× evaluates');
  assert(ev2.result!.scaledWidth === 960, `got ${ev2.result!.scaledWidth}`);
  assert(ev2.result!.scaledHeight === 540, `got ${ev2.result!.scaledHeight}`);

  const target = applyResolutionScaleEdit(createDefaultInput(), {
    method: 'target',
    targetWidth: '2560',
    targetHeight: '1440',
    maintainAspect: true,
    targetDrive: 'both',
  });
  const ev3 = evaluateResolutionScale(target);
  assert(ev3.result != null, 'target evaluates');
  assert(ev3.result!.scaledWidth === 2560, 'target W');
  assert(ev3.result!.scaledHeight === 1440, 'target H');
  assert(ev3.result!.aspectPreserved, 'aspect preserved');

  const non = applyResolutionScaleEdit(createDefaultInput(), {
    method: 'target',
    targetWidth: '2560',
    targetHeight: '1080',
    maintainAspect: false,
  });
  const ev4 = evaluateResolutionScale(non);
  assert(ev4.result != null, 'non-uniform evaluates');
  assert(ev4.result!.uniformity === 'non-uniform', 'non-uniform label');
  assert(ev4.result!.scaledAspectLabel === '64:27', '64:27');

  const r = buildResolutionScaleResult({
    w1: 1920,
    h1: 1080,
    w2Exact: 3840,
    h2Exact: 2160,
    method: 'multiplier',
  });
  approx(r.areaRatio, 4, 1e-9, 'build area 4×');
}

// TEST 11 — validation rejects
{
  const z = evaluateResolutionScale(
    applyResolutionScaleEdit(createDefaultInput(), { originalWidth: '0' }),
  );
  assert(z.result == null, 'zero width rejected');

  const neg = evaluateResolutionScale(
    applyResolutionScaleEdit(createDefaultInput(), { uniformPercent: '-10' }),
  );
  assert(neg.result == null, 'negative % rejected');

  const empty = evaluateResolutionScale(
    applyResolutionScaleEdit(createDefaultInput(), {
      originalWidth: '',
      originalHeight: '',
    }),
  );
  assert(empty.result == null, 'empty rejected');

  const badFactor = evaluateResolutionScale(
    applyResolutionScaleEdit(createDefaultInput(), {
      method: 'multiplier',
      scaleFactor: '0',
    }),
  );
  assert(badFactor.result == null, 'zero factor rejected');
}

{
  const example = buildResolutionScaleResult({ ...WORKED_EXAMPLE.inputs });
  assert(
    example.scaledWidth === WORKED_EXAMPLE.outputs.scaledWidth,
    'worked scaledWidth',
  );
  assert(
    example.scaledHeight === WORKED_EXAMPLE.outputs.scaledHeight,
    'worked scaledHeight',
  );
  approx(
    example.horizontalFactor,
    WORKED_EXAMPLE.outputs.horizontalFactor,
    1e-6,
    'worked horizontalFactor',
  );
  approx(
    example.verticalFactor,
    WORKED_EXAMPLE.outputs.verticalFactor,
    1e-6,
    'worked verticalFactor',
  );
  assert(
    example.horizontalPercent === WORKED_EXAMPLE.outputs.horizontalPercent,
    'worked horizontalPercent',
  );
  assert(
    example.verticalPercent === WORKED_EXAMPLE.outputs.verticalPercent,
    'worked verticalPercent',
  );
  approx(
    example.overallFactor,
    WORKED_EXAMPLE.outputs.overallFactor,
    1e-6,
    'worked overallFactor',
  );
  assert(
    example.originalAspectLabel === WORKED_EXAMPLE.outputs.originalAspectLabel,
    'worked originalAspectLabel',
  );
  assert(
    example.scaledAspectLabel === WORKED_EXAMPLE.outputs.scaledAspectLabel,
    'worked scaledAspectLabel',
  );
  assert(
    example.aspectPreserved === WORKED_EXAMPLE.outputs.aspectPreserved,
    'worked aspectPreserved',
  );
  assert(
    example.originalPixels === WORKED_EXAMPLE.outputs.originalPixels,
    'worked originalPixels',
  );
  assert(
    example.scaledPixels === WORKED_EXAMPLE.outputs.scaledPixels,
    'worked scaledPixels',
  );
  assert(
    example.pixelPercentChange === WORKED_EXAMPLE.outputs.pixelPercentChange,
    'worked pixelPercentChange',
  );
  approx(
    example.areaRatio,
    WORKED_EXAMPLE.outputs.areaRatio,
    1e-6,
    'worked areaRatio',
  );
  assert(
    example.direction === WORKED_EXAMPLE.outputs.direction,
    'worked direction',
  );
  assert(
    example.uniformity === WORKED_EXAMPLE.outputs.uniformity,
    'worked uniformity',
  );
}

console.log('resolution-scale calculation.test.ts: all fixtures passed');
