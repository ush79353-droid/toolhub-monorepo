/**
 * Independent mathematical fixtures for Projector Calculator.
 * Run: npx tsx src/tools/calculators/projector/calculation.test.ts
 */

import {
  areaIn2ToFt2,
  cmToInches,
  feetToInches,
  flToCdM2,
  horizontalViewingAngle,
  imageWidthFromThrow,
  inchesToCm,
  inchesToFeet,
  metersToInches,
  projectorOffset,
  requiredLumens,
  screenArea,
  screenBrightnessFl,
  screenDiagonal,
  screenHeightFromDiagonal,
  screenWidthFromDiagonal,
  throwDistance,
  throwRatio,
  viewingDistanceFromAngle,
} from './calculation';
import { CM_PER_INCH, FEET_PER_METER, FL_TO_CD_M2, INCHES_PER_FOOT } from './types';
import { applyProjectorEdit, evaluateProjector } from './validation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

function assert(cond: boolean, msg: string): void {
  if (!cond) throw new Error(msg);
}

function approx(actual: number, expected: number, tol: number, label: string): void {
  assert(
    Number.isFinite(actual) && Math.abs(actual - expected) <= tol,
    `${label}: expected ~${expected}, got ${actual}`,
  );
}

// TEST 1 — screen dimensions
{
  const w = screenWidthFromDiagonal(100, 16, 9);
  const h = screenHeightFromDiagonal(100, 16, 9);
  approx(w, 87.16, 0.02, 'width from 100" 16:9');
  approx(h, 49.03, 0.02, 'height from 100" 16:9');
}

// TEST 2 — diagonal
{
  const d = screenDiagonal(87.16, 49.03);
  approx(d, 100, 0.05, 'diagonal from W×H');
}

// TEST 3 — throw distance
{
  const td = throwDistance(1.5, 87.16);
  approx(td, 130.74, 0.05, 'throw distance');
  approx(throwRatio(130.74, 87.16), 1.5, 0.001, 'throw ratio reverse');
  approx(imageWidthFromThrow(130.74, 1.5), 87.16, 0.05, 'image width from throw');
}

// TEST 4 — viewing distance 30°
{
  const d = viewingDistanceFromAngle(87.16, 30);
  approx(d, 162.6, 0.5, 'viewing distance 30°');
}

// TEST 5 — viewing distance 36°
{
  const d = viewingDistanceFromAngle(87.16, 36);
  approx(d, 133.9, 0.5, 'viewing distance 36°');
  approx(horizontalViewingAngle(87.16, d), 36, 0.05, 'HFOV reverse');
}

// TEST 6 — screen area
{
  const aIn2 = screenArea(87.16, 49.03);
  const aFt2 = areaIn2ToFt2(aIn2);
  approx(aFt2, 29.66, 0.05, 'area ft²');
}

// TEST 7 — brightness
{
  const fl = screenBrightnessFl(2000, 1.0, 29.66);
  approx(fl, 67.4, 0.2, 'foot-lamberts');
  approx(flToCdM2(fl), 231, 2, 'cd/m²');
  approx(requiredLumens(67.4, 29.66, 1), 2000, 5, 'required lumens');
}

// TEST 8 — offset
{
  approx(projectorOffset(10, 49.03), 4.9, 0.05, 'offset 10%');
}

// TEST 9 — unit conversion
{
  approx(inchesToCm(1), CM_PER_INCH, 1e-9, '1 in = 2.54 cm');
  approx(cmToInches(CM_PER_INCH), 1, 1e-9, 'cm→in');
  approx(feetToInches(1), INCHES_PER_FOOT, 1e-9, '1 ft = 12 in');
  approx(inchesToFeet(12), 1, 1e-9, '12 in = 1 ft');
  approx(metersToInches(1) / INCHES_PER_FOOT, FEET_PER_METER, 1e-4, '1 m ≈ 3.28084 ft');
  approx(FL_TO_CD_M2, 3.426, 1e-6, '1 fL ≈ 3.426 cd/m²');
}

// TEST 10 — dynamic defaults via evaluate
{
  const eval1 = evaluateProjector(createDefaultInput());
  assert(eval1.result != null, 'default evaluates');
  approx(eval1.result!.widthIn, 87.16, 0.05, 'default width');
  approx(eval1.result!.idealDistanceIn, 133.9, 0.5, 'default THX ideal');
  approx(eval1.result!.screenFl, 67.4, 0.5, 'default brightness');
  approx(eval1.result!.throwDistanceIn, 130.74, 0.2, 'default throw');
  approx(eval1.result!.offsetDistanceIn, 4.9, 0.05, 'default offset');

  const next = applyProjectorEdit(createDefaultInput(), {
    aspectPreset: '4-3',
    diagonal: '100',
  });
  const eval2 = evaluateProjector(next);
  assert(eval2.result != null, '4:3 evaluates');
  approx(eval2.result!.widthIn, 80, 0.1, '100" 4:3 width');
  approx(eval2.result!.heightIn, 60, 0.1, '100" 4:3 height');

  const smpte = applyProjectorEdit(createDefaultInput(), {
    viewingStandard: 'smpte',
  });
  const eval3 = evaluateProjector(smpte);
  assert(eval3.result != null, 'SMPTE evaluates');
  approx(eval3.result!.idealDistanceIn, 162.6, 0.5, 'SMPTE ideal');
}

// TEST 11 — validation rejects bad inputs
{
  const zero = evaluateProjector(
    applyProjectorEdit(createDefaultInput(), { diagonal: '0' }),
  );
  assert(zero.result == null, 'zero diagonal rejected');

  const neg = evaluateProjector(
    applyProjectorEdit(createDefaultInput(), { lumens: '-100' }),
  );
  assert(neg.result == null, 'negative lumens rejected');

  const badRatio = evaluateProjector(
    applyProjectorEdit(createDefaultInput(), { throwRatio: '0' }),
  );
  assert(badRatio.result == null, 'zero throw ratio rejected');

  const badGain = evaluateProjector(
    applyProjectorEdit(createDefaultInput(), { screenGain: '0' }),
  );
  assert(badGain.result == null, 'zero gain rejected');

  const badAngle = evaluateProjector(
    applyProjectorEdit(createDefaultInput(), {
      viewingStandard: 'custom',
      customViewAngleDeg: '0',
    }),
  );
  assert(badAngle.result == null, 'invalid angle rejected');
}

// WORKED_EXAMPLE lock
{
  const example = evaluateProjector({ ...WORKED_EXAMPLE.inputs });
  assert(example.result != null, 'worked example evaluates');
  const r = example.result!;
  assert(r.diagonalIn === WORKED_EXAMPLE.outputs.diagonalIn, 'worked diagonal');
  assert(
    Math.abs(r.widthIn - WORKED_EXAMPLE.outputs.widthIn) < 1e-6,
    'worked width',
  );
  assert(
    Math.abs(r.heightIn - WORKED_EXAMPLE.outputs.heightIn) < 1e-6,
    'worked height',
  );
  assert(
    Math.abs(r.idealDistanceIn - WORKED_EXAMPLE.outputs.idealDistanceIn) < 1e-6,
    'worked ideal distance',
  );
  assert(
    Math.abs(r.screenFl - WORKED_EXAMPLE.outputs.screenFl) < 1e-6,
    'worked screenFl',
  );
  assert(
    Math.abs(r.throwRatio - WORKED_EXAMPLE.outputs.throwRatio) < 1e-6,
    'worked throwRatio',
  );
  assert(
    Math.abs(r.throwDistanceIn - WORKED_EXAMPLE.outputs.throwDistanceIn) < 1e-6,
    'worked throwDistance',
  );
}

console.log('projector calculation.test.ts: all fixtures passed');
