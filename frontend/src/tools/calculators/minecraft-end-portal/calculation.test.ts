import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateDirection,
  calculateDistance,
  calculateMultiRayIntersection,
  calculateObservationRay,
  calculateRayIntersection,
  generateEndPortalResult,
  normalizeAngle,
} from './calculation';
import { evaluateEndPortal } from './validation';
import { createEmptyInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('angles and distance', () => {
  it('normalizes angles', () => {
    assert.equal(normalizeAngle(0), 0);
    assert.equal(normalizeAngle(360), 0);
    assert.equal(normalizeAngle(-90), 270);
    assert.equal(normalizeAngle(450), 90);
  });

  it('0° points +X and 90° points +Z', () => {
    const e = calculateObservationRay(0, 0, 0);
    assert.ok(Math.abs(e.dx - 1) < 1e-12);
    assert.ok(Math.abs(e.dz) < 1e-12);
    const s = calculateObservationRay(0, 0, 90);
    assert.ok(Math.abs(s.dx) < 1e-12);
    assert.ok(Math.abs(s.dz - 1) < 1e-12);
  });

  it('distance and bearing', () => {
    assert.equal(calculateDistance(0, 0, 3, 4), 5);
    assert.equal(calculateDirection(0, 0, 1, 0), 0);
    assert.equal(calculateDirection(0, 0, 0, 1), 90);
  });
});

describe('ray intersection', () => {
  it('defaults 0/0@45 and 100/0@135 → ~(50,50)', () => {
    const a = calculateObservationRay(0, 0, 45);
    const b = calculateObservationRay(100, 0, 135);
    const hit = calculateRayIntersection(a, b);
    assert.ok(!('error' in hit));
    if ('error' in hit) return;
    assert.ok(Math.abs(hit.x - 50) < 1e-9);
    assert.ok(Math.abs(hit.z - 50) < 1e-9);
    assert.ok(hit.t > 0 && hit.u > 0);
  });

  it('rejects parallel rays', () => {
    const a = calculateObservationRay(0, 0, 45);
    const b = calculateObservationRay(10, 0, 45);
    const hit = calculateRayIntersection(a, b);
    assert.ok('error' in hit);
  });

  it('rejects backward intersection', () => {
    const a = calculateObservationRay(0, 0, 0);
    const b = calculateObservationRay(10, 10, 180);
    const hit = calculateRayIntersection(a, b);
    assert.ok('error' in hit);
  });

  it('handles negative coordinates', () => {
    const a = calculateObservationRay(-200, -50, 30);
    const b = calculateObservationRay(-100, 80, 200);
    const hit = calculateRayIntersection(a, b);
    // May or may not intersect forward; ensure no throw and finite if hit
    if (!('error' in hit)) {
      assert.ok(Number.isFinite(hit.x) && Number.isFinite(hit.z));
    }
  });

  it('three-ray LS near two-ray intersection', () => {
    const r1 = calculateObservationRay(0, 0, 45);
    const r2 = calculateObservationRay(100, 0, 135);
    const target = calculateRayIntersection(r1, r2);
    assert.ok(!('error' in target));
    if ('error' in target) return;
    const r3 = calculateObservationRay(target.x, target.z - 40, 90);
    const ls = calculateMultiRayIntersection([r1, r2, r3]);
    assert.ok(!('error' in ls));
    if ('error' in ls) return;
    assert.ok(Math.abs(ls.x - target.x) < 1e-6);
    assert.ok(Math.abs(ls.z - target.z) < 1e-6);
  });
});

describe('validation', () => {
  it('defaults evaluate to estimated stronghold', () => {
    const { result, errors } = evaluateEndPortal(createEmptyInput());
    assert.equal(Object.keys(errors).length, 0);
    assert.ok(result);
    assert.ok(Math.abs(result!.estimatedX - 50) < 1e-6);
    assert.ok(Math.abs(result!.estimatedZ - 50) < 1e-6);
    assert.equal(result!.mode, 'two-ray');
  });

  it('rejects empty coords', () => {
    const input = createEmptyInput();
    input.obs1.x = '';
    const { result, errors } = evaluateEndPortal(input);
    assert.equal(result, null);
    assert.ok(errors.obs1x);
  });

  it('generateEndPortalResult distance matches hypot', () => {
    const a = calculateObservationRay(0, 0, 45);
    const b = calculateObservationRay(100, 0, 135);
    const r = generateEndPortalResult([a, b], 'two-ray');
    assert.ok(!('error' in r));
    if ('error' in r) return;
    assert.ok(
      Math.abs(r.distanceFromObs1 - Math.hypot(r.estimatedX, r.estimatedZ)) <
        1e-9
    );
  });
});

{
  const a = calculateObservationRay(
    WORKED_EXAMPLE.inputs.obs1.x,
    WORKED_EXAMPLE.inputs.obs1.z,
    WORKED_EXAMPLE.inputs.obs1.angleDeg
  );
  const b = calculateObservationRay(
    WORKED_EXAMPLE.inputs.obs2.x,
    WORKED_EXAMPLE.inputs.obs2.z,
    WORKED_EXAMPLE.inputs.obs2.angleDeg
  );
  const example = generateEndPortalResult([a, b], WORKED_EXAMPLE.inputs.mode);
  assert.ok(!('error' in example));
  if ('error' in example) throw new Error(example.error);
  assert.ok(
    Math.abs(example.estimatedX - WORKED_EXAMPLE.outputs.estimatedX) < 1e-6
  );
  assert.ok(
    Math.abs(example.estimatedZ - WORKED_EXAMPLE.outputs.estimatedZ) < 1e-6
  );
  assert.equal(example.blockX, WORKED_EXAMPLE.outputs.blockX);
  assert.equal(example.blockZ, WORKED_EXAMPLE.outputs.blockZ);
  assert.ok(
    Math.abs(
      example.distanceFromObs1 - WORKED_EXAMPLE.outputs.distanceFromObs1
    ) < 1e-6
  );
  assert.equal(
    example.bearingFromObs1Deg,
    WORKED_EXAMPLE.outputs.bearingFromObs1Deg
  );
  assert.equal(example.summaryText, WORKED_EXAMPLE.outputs.summaryText);
}
