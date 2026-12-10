import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  basicMinorDiameter,
  basicPitchDiameter,
  calculateThread,
  fundamentalTriangleHeight,
} from './calculation';

describe('thread', () => {
  it('Omni FAQ pitch diameter M10×1.5', () => {
    const H = fundamentalTriangleHeight(1.5);
    const d2 = basicPitchDiameter(10, H);
    assert.ok(Math.abs(d2 - 9.026) < 0.001);
  });

  it('Omni FAQ minor diameter M20×2', () => {
    const H = fundamentalTriangleHeight(2);
    const d1 = basicMinorDiameter(20, H);
    assert.ok(Math.abs(d1 - 17.835) < 0.001);
  });

  it('external 5g6g produces max below basic major for g', () => {
    const r = calculateThread({
      mode: 'external',
      pitchMm: 1,
      majorDiameterMm: 10,
      extPitchGrade: 5,
      extMajorGrade: 6,
      extPosition: 'g',
    });
    assert.ok(r.external);
    const ext = r.external!;
    assert.ok(ext.majorMax != null && ext.majorMax < 10);
    assert.ok(
      ext.majorMin != null &&
        ext.majorMax != null &&
        ext.majorMin < ext.majorMax,
    );
    assert.ok(ext.pitchMin < ext.pitchMax);
    assert.equal(r.es, -0.026);
  });

  it('internal H position EI=0', () => {
    const r = calculateThread({
      mode: 'internal',
      pitchMm: 1,
      majorDiameterMm: 10,
      intPitchGrade: 6,
      intMinorGrade: 6,
      intPosition: 'H',
    });
    assert.equal(r.EI, 0);
    assert.ok(r.internal);
    assert.equal(r.internal!.majorMin, 10);
  });
});
