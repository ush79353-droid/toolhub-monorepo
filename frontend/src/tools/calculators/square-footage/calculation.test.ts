/**
 * Square Footage Calculator — self-check (run: npx tsx calculation.test.ts)
 */

import assert from 'node:assert/strict';
import {
  buildShapeResult,
  calculateCircleArea,
  calculateEstimatedCost,
  calculateParallelogramArea,
  calculateRectangleArea,
  calculateRectangleBorderArea,
  calculateRingArea,
  calculateSectorArea,
  calculateTotalArea,
  calculateTrapezoidArea,
  calculateTriangleBaseHeightArea,
  calculateTriangleHeronArea,
} from './calculation';
import { createDefaultFields } from './types';
import {
  convertArea,
  convertLength,
  normalizeLengthToMeters,
} from './units';
import { clearShape, evaluateShape, resetShape } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function almost(a: number, b: number, eps = 1e-9): void {
  assert.ok(
    Math.abs(a - b) <= eps * Math.max(1, Math.abs(a), Math.abs(b)),
    `${a} ≈ ${b}`,
  );
}

// TEST 1 — Rectangle
almost(calculateRectangleArea(30, 20), 600);

// TEST 2 — Rectangle border
almost(calculateRectangleBorderArea(30, 20, 2), 184);

// TEST 3 — Circle
almost(calculateCircleArea(30), (Math.PI * 900) / 4, 1e-9);

// TEST 4 — Ring
almost(calculateRingArea(30, 2), Math.PI * (15 * 15 - 13 * 13), 1e-9);

// TEST 5 — Heron
{
  const a = 30;
  const b = 45;
  const c = 50;
  const s = (a + b + c) / 2;
  const expected = Math.sqrt(s * (s - a) * (s - b) * (s - c));
  almost(calculateTriangleHeronArea(a, b, c), expected);
}

// TEST 6 — Triangle base/height
almost(calculateTriangleBaseHeightArea(30, 20), 300);

// TEST 7 — Trapezoid
almost(calculateTrapezoidArea(30, 45, 20), 750);

// TEST 8 — Sector 90° (radius 30) = full circle / 4 = π r² / 4
almost(calculateSectorArea(30, 90, 'deg'), (Math.PI * 30 * 30) / 4);
almost(calculateSectorArea(30, 90, 'deg'), calculateCircleArea(60) / 4);

// TEST 9 — Parallelogram
almost(calculateParallelogramArea(30, 20), 600);

// TEST 10 — Area conversion
almost(convertArea(1, 'm2', 'ft2'), 1 / (0.3048 * 0.3048), 1e-12);
almost(convertArea(1, 'acre', 'ft2'), 43560, 1e-6);

// TEST 11 — Length conversion
almost(normalizeLengthToMeters(100, 'cm'), 1);
almost(convertLength(1, 'm', 'ft'), 1 / 0.3048, 1e-12);
almost(convertLength(1, 'm', 'in'), 1 / 0.0254, 1e-12);
almost(convertLength(1, 'm', 'yd'), 1 / 0.9144, 1e-12);

// TEST 12 — Quantity
almost(calculateTotalArea(600, 2), 1200);

// TEST 13 — Cost
{
  const cost = calculateEstimatedCost(100, 10, 'm2');
  almost(cost, 1000);
  const costFt = calculateEstimatedCost(0.3048 * 0.3048, 2, 'ft2');
  almost(costFt, 2, 1e-9);
}

// TEST 14 — Clear / reset
{
  const cleared = clearShape('rectangle');
  assert.equal(cleared.length, '');
  const reset = resetShape('circle');
  assert.equal(reset.diameter, '30');
}

// TEST 15 — Validation
{
  const badTri = evaluateShape('triangleEdges', {
    ...createDefaultFields('triangleEdges'),
    edgeA: '1',
    edgeB: '1',
    edgeC: '10',
  });
  assert.ok(badTri.errors.form || badTri.result == null);

  const badBorder = evaluateShape('rectangleBorder', {
    ...createDefaultFields('rectangleBorder'),
    length: '10',
    width: '10',
    border: '6',
  });
  assert.ok(badBorder.errors.border);

  const ok = evaluateShape('rectangle', createDefaultFields('rectangle'));
  assert.ok(ok.result);
  almost(ok.result!.areaM2, 600);
  almost(ok.result!.totalAreaM2, 600);
}

// Integration defaults
{
  const ring = buildShapeResult('ring', createDefaultFields('ring'));
  almost(ring.areaM2, Math.PI * (225 - 169), 1e-9);

  const sector = buildShapeResult('sector', createDefaultFields('sector'));
  almost(sector.areaM2, (Math.PI * 900) / 4, 1e-9);
}

{
  const areaM2 = calculateRectangleArea(
    WORKED_EXAMPLE.inputs.lengthM,
    WORKED_EXAMPLE.inputs.widthM,
  );
  assert.equal(areaM2, WORKED_EXAMPLE.outputs.areaM2);
}

console.log('square-footage calculation.test.ts: all assertions passed');
