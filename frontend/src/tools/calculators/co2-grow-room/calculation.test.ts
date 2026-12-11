import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateCo2GrowRoom } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('co2-grow-room', () => {
  it('dims 2×3×2.5 → V=15; 420→1200 ppm → required=(780/1e6)*15', () => {
    const r = calculateCo2GrowRoom({
      widthM: 2,
      lengthM: 3,
      heightM: 2.5,
      currentPpm: 420,
      targetPpm: 1200,
      timeMinutes: 30,
    });
    assert.ok(Math.abs(r.volumeM3 - 15) < 1e-9);
    assert.ok(Math.abs(r.areaM2! - 6) < 1e-9);
    const expected = (780 / 1_000_000) * 15;
    assert.ok(Math.abs(r.requiredCo2M3 - expected) < 1e-12);
    assert.ok(r.flowRateM3PerHr != null);
    assert.ok(Math.abs(r.flowRateM3PerHr! - expected / 0.5) < 1e-12);
  });

  it('FAQ band: 70 ft³ ≈ 1.982 m³, 420→1200 → ~0.00155 m³', () => {
    const cuFtToM3 = 0.028316846592;
    const vol = 70 * cuFtToM3;
    const r = calculateCo2GrowRoom({
      volumeM3: vol,
      currentPpm: 420,
      targetPpm: 1200,
    });
    const expectedCuFt = (780 / 1_000_000) * 70;
    assert.ok(Math.abs(expectedCuFt - 0.0546) < 1e-6);
    assert.ok(Math.abs(r.requiredCo2M3 - expectedCuFt * cuFtToM3) < 1e-10);
  });

  it('rejects target below current', () => {
    assert.throws(() =>
      calculateCo2GrowRoom({
        volumeM3: 10,
        currentPpm: 800,
        targetPpm: 400,
      }),
    );
  });

  it('worked example matches engine', () => {
    const worked = calculateCo2GrowRoom(WORKED_EXAMPLE.inputs);
    assert.equal(worked.areaM2, WORKED_EXAMPLE.outputs.areaM2);
    assert.ok(Math.abs(worked.volumeM3 - WORKED_EXAMPLE.outputs.volumeM3) < 1e-6);
    assert.ok(
      Math.abs(worked.requiredCo2M3 - WORKED_EXAMPLE.outputs.requiredCo2M3) < 1e-6,
    );
    assert.ok(worked.flowRateM3PerHr != null);
    assert.ok(
      Math.abs(worked.flowRateM3PerHr! - WORKED_EXAMPLE.outputs.flowRateM3PerHr!) < 1e-6,
    );
    assert.equal(worked.safetyNote, WORKED_EXAMPLE.outputs.safetyNote);
    assert.equal(worked.interpretation, WORKED_EXAMPLE.outputs.interpretation);
    assert.equal(worked.sourceNote, WORKED_EXAMPLE.outputs.sourceNote);
    assert.equal(worked.disclaimer, WORKED_EXAMPLE.outputs.disclaimer);
  });
});
