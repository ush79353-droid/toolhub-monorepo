import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  circularArchAngleRad,
  circularArchLength,
  circularArchRadius,
  calculateArch,
} from './calculation';
import { createDefaultInput } from './types';
import { validateArchInput } from './validation';

describe('circular arch formulas', () => {
  it('semicircle: base 2, rise 1 → R=1, S=π', () => {
    const R = circularArchRadius(2, 1);
    assert.ok(Math.abs(R - 1) < 1e-12);
    const theta = circularArchAngleRad(2, R);
    assert.ok(Math.abs(theta - Math.PI) < 1e-12);
    assert.ok(Math.abs(circularArchLength(R, theta) - Math.PI) < 1e-12);
  });

  it('known segment: b=8, h=2 → R=5, θ=2asin(0.8)', () => {
    const R = circularArchRadius(8, 2);
    assert.equal(R, 5);
    const theta = circularArchAngleRad(8, R);
    assert.ok(Math.abs(theta - 2 * Math.asin(0.8)) < 1e-12);
    const S = circularArchLength(R, theta);
    assert.ok(Math.abs(S - 5 * theta) < 1e-12);
  });
});

describe('validation', () => {
  it('blank → no result', () => {
    assert.equal(validateArchInput(createDefaultInput()).result, null);
  });

  it('cm inputs through calculateArch', () => {
    const r = calculateArch(200, 100, 'cm');
    assert.ok(Math.abs(r.radius - 100) < 1e-9);
    assert.ok(Math.abs(r.arcLength - 100 * Math.PI) < 1e-6);
  });
});
