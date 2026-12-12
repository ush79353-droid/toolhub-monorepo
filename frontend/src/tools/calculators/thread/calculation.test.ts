import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  basicMinorDiameter,
  basicPitchDiameter,
  calculateThread,
  fundamentalTriangleHeight,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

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

  it('locks WORKED_EXAMPLE to calculateThread', () => {
    const worked = calculateThread(WORKED_EXAMPLE.inputs);
    assert.ok(Math.abs(worked.H - WORKED_EXAMPLE.outputs.H) < 1e-6);
    assert.equal(worked.d, WORKED_EXAMPLE.outputs.d);
    assert.ok(Math.abs(worked.d2 - WORKED_EXAMPLE.outputs.d2) < 1e-6);
    assert.ok(Math.abs(worked.d1 - WORKED_EXAMPLE.outputs.d1) < 1e-6);
    assert.ok(
      worked.es != null &&
        Math.abs(worked.es - WORKED_EXAMPLE.outputs.es!) < 1e-6
    );
    assert.equal(worked.EI, WORKED_EXAMPLE.outputs.EI);
    assert.ok(
      worked.Td != null &&
        Math.abs(worked.Td - WORKED_EXAMPLE.outputs.Td!) < 1e-6
    );
    assert.ok(
      worked.Td2 != null &&
        Math.abs(worked.Td2 - WORKED_EXAMPLE.outputs.Td2!) < 1e-6
    );
    assert.equal(worked.TD1, WORKED_EXAMPLE.outputs.TD1);
    assert.equal(worked.TD2, WORKED_EXAMPLE.outputs.TD2);
    assert.ok(
      worked.y != null && Math.abs(worked.y - WORKED_EXAMPLE.outputs.y!) < 1e-6
    );
    assert.ok(
      worked.z != null && Math.abs(worked.z - WORKED_EXAMPLE.outputs.z!) < 1e-6
    );
    assert.ok(Math.abs(worked.Rmin - WORKED_EXAMPLE.outputs.Rmin) < 1e-6);
    assert.ok(worked.external);
    const ext = worked.external!;
    const expected = WORKED_EXAMPLE.outputs.external;
    assert.ok(
      Math.abs(ext.majorMax! - expected.majorMax) < 1e-6
    );
    assert.ok(
      Math.abs(ext.majorMin! - expected.majorMin) < 1e-6
    );
    assert.ok(Math.abs(ext.pitchMax - expected.pitchMax) < 1e-6);
    assert.ok(Math.abs(ext.pitchMin - expected.pitchMin) < 1e-6);
    assert.ok(
      Math.abs(ext.minorMax! - expected.minorMax) < 1e-6
    );
    assert.ok(
      Math.abs(ext.minorMin! - expected.minorMin) < 1e-6
    );
    assert.equal(worked.internal, WORKED_EXAMPLE.outputs.internal);
    assert.equal(
      worked.interpretation,
      WORKED_EXAMPLE.outputs.interpretation
    );
  });
});
