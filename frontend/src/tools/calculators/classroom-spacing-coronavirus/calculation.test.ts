/**
 * Classroom Spacing Calculator fixtures.
 * Run: npx tsx src/tools/calculators/classroom-spacing-coronavirus/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  calculateMaximumClassroomCapacity,
  calculateRectangularSeating,
  calculateTriangularSeating,
  countAlong,
  effectiveEdgeGap,
  socialEdgeGap,
  validatePositiveFinite,
} from './calculation';
import { evaluateClassroomSpacing } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(validatePositiveFinite(2), true);
assert.equal(validatePositiveFinite(0), false);
assert.equal(validatePositiveFinite(-1), false);
assert.equal(validatePositiveFinite(NaN), false);

assert.equal(socialEdgeGap(2, 0.5), 1.5);
assert.equal(socialEdgeGap(2, 0.6), 1.4);
assert.equal(socialEdgeGap(0.4, 0.5), 0);

assert.equal(effectiveEdgeGap(0.7, 2, 0.5), 1.5);
assert.equal(effectiveEdgeGap(2, 2, 0.5), 2);

assert.equal(countAlong(8, 0.6, 1.4), 4);
assert.equal(countAlong(6, 0.5, 1.5), 3);
assert.equal(countAlong(1, 2, 0), 0);

{
  const r = calculateRectangularSeating({
    length: 8,
    width: 6,
    deskLength: 0.6,
    deskWidth: 0.5,
    gapFront: 1,
    gapSide: 0.7,
    socialDistance: 2,
  });
  assert.ok(r.capacity >= 12);
  assert.equal(r.capacity, Math.floor(r.capacity));
  for (const p of r.placements) {
    assert.ok(p.x >= -1e-9);
    assert.ok(p.y >= -1e-9);
    assert.ok(p.x + p.w <= r.roomAcross + 1e-6);
    assert.ok(p.y + p.h <= r.roomAlong + 1e-6);
  }
}

{
  const rect = calculateRectangularSeating({
    length: 8,
    width: 6,
    deskLength: 0.6,
    deskWidth: 0.5,
    gapFront: 1,
    gapSide: 0.7,
    socialDistance: 2,
  });
  const tri = calculateTriangularSeating({
    length: 8,
    width: 6,
    deskLength: 0.6,
    deskWidth: 0.5,
    gapFront: 1,
    gapSide: 0.7,
    socialDistance: 2,
  });
  assert.ok(tri.capacity >= 0);
  // Stagger can differ from grid; both must fit inside bounds.
  for (const p of tri.placements) {
    assert.ok(p.x + p.w <= tri.roomAcross + 1e-6);
    assert.ok(p.y + p.h <= tri.roomAlong + 1e-6);
  }
  assert.ok(rect.capacity > 0);
}

{
  const full = calculateMaximumClassroomCapacity({
    mode: 'rectangular',
    length: 8,
    width: 6,
    deskLength: 0.6,
    deskWidth: 0.5,
    gapFront: 1,
    gapSide: 0.7,
    socialDistance: 2,
  });
  assert.ok(full);
  assert.equal(full!.capacity, 12);
  assert.equal(full!.areaM2, 48);
}

{
  const noSocialPressure = calculateMaximumClassroomCapacity({
    mode: 'rectangular',
    length: 8,
    width: 6,
    deskLength: 0.6,
    deskWidth: 0.5,
    gapFront: 1,
    gapSide: 0.7,
    socialDistance: 0.1,
  });
  assert.ok(noSocialPressure);
  assert.ok(noSocialPressure!.capacity > 12);
}

{
  const incomplete = evaluateClassroomSpacing({
    mode: 'rectangular',
    socialDistance: '2',
    areaLength: '',
    areaWidth: '6',
    deskLength: '0.6',
    deskWidth: '0.5',
    gapSide: '0.7',
    gapFront: '1',
  });
  assert.equal(incomplete.result, null);
  assert.equal(incomplete.incomplete, true);
}

{
  const bad = evaluateClassroomSpacing({
    mode: 'rectangular',
    socialDistance: '0',
    areaLength: '8',
    areaWidth: '6',
    deskLength: '0.6',
    deskWidth: '0.5',
    gapSide: '0.7',
    gapFront: '1',
  });
  assert.ok(bad.errors.socialDistance);
}

{
  const example = calculateMaximumClassroomCapacity({
    mode: WORKED_EXAMPLE.inputs.mode,
    length: WORKED_EXAMPLE.inputs.length,
    width: WORKED_EXAMPLE.inputs.width,
    deskLength: WORKED_EXAMPLE.inputs.deskLength,
    deskWidth: WORKED_EXAMPLE.inputs.deskWidth,
    gapFront: WORKED_EXAMPLE.inputs.gapFront,
    gapSide: WORKED_EXAMPLE.inputs.gapSide,
    socialDistance: WORKED_EXAMPLE.inputs.socialDistance,
  });
  assert.ok(example);
  assert.equal(example!.areaM2, WORKED_EXAMPLE.outputs.areaM2);
  assert.equal(example!.capacity, WORKED_EXAMPLE.outputs.capacity);
  assert.equal(example!.rows, WORKED_EXAMPLE.outputs.rows);
  assert.equal(example!.desksPerRowMax, WORKED_EXAMPLE.outputs.desksPerRowMax);
  assert.ok(
    Math.abs(example!.effectiveGapSide - WORKED_EXAMPLE.outputs.effectiveGapSide) <
      1e-6,
  );
  assert.ok(
    Math.abs(
      example!.effectiveGapFront - WORKED_EXAMPLE.outputs.effectiveGapFront,
    ) < 1e-6,
  );
  assert.equal(example!.summaryText, WORKED_EXAMPLE.outputs.summaryText);
}

console.log(
  'classroom-spacing-coronavirus calculation.test.ts: all fixtures passed',
);
