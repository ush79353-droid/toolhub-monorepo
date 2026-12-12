import assert from 'node:assert/strict';
import {
  calculateAvailableSnow,
  calculateSnowArea,
  calculateSnowballMass,
  calculateSnowmanDimensions,
  calculateSphereVolume,
  generateSnowmanResult,
  resolveRatioParts,
  scaleDiametersToVolume,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateSnowman } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

{
  // Unit sphere diameter 2 → r=1 → V=4/3 π
  const v = calculateSphereVolume(2);
  assert.ok(Math.abs(v - (4 / 3) * Math.PI) < 1e-12);
  assert.ok(Math.abs(calculateSphereVolume(1) - Math.PI / 6) < 1e-12);
}

{
  assert.equal(calculateSnowballMass(2, 110), 220);
  assert.equal(calculateSnowArea({ shape: 'rect', lengthM: 5, widthM: 5, radiusM: 0 }), 25);
  assert.ok(
    Math.abs(
      calculateSnowArea({ shape: 'circle', lengthM: 0, widthM: 0, radiusM: 1 }) -
        Math.PI
    ) < 1e-12
  );
  assert.equal(calculateAvailableSnow(25, 0.2), 5);
}

{
  const parts = resolveRatioParts(3, '3-5-8', []);
  assert.deepEqual(parts, [3, 5, 8]);
  const d = calculateSnowmanDimensions({
    ballCount: 3,
    ratioParts: parts,
    driveDim: 'height',
    driveMeters: 1.6, // 160 cm
  });
  assert.ok(Math.abs(d.reduce((a, b) => a + b, 0) - 1.6) < 1e-12);
  // bottom/top = large/small = 8/3
  assert.ok(Math.abs(d[0]! / d[2]! - 8 / 3) < 1e-12);
}

{
  const parts = resolveRatioParts(3, '1-2-3', []);
  const d = calculateSnowmanDimensions({
    ballCount: 3,
    ratioParts: parts,
    driveDim: 'small',
    driveMeters: 0.3,
  });
  // bottom→top: 0.9, 0.6, 0.3
  assert.ok(Math.abs(d[2]! - 0.3) < 1e-12);
  assert.ok(Math.abs(d[0]! - 0.9) < 1e-12);
  assert.ok(Math.abs(d[1]! - 0.6) < 1e-12);
}

{
  const two = resolveRatioParts(2, '1-2-3', []);
  assert.deepEqual(two, [1, 2]);
}

{
  const base = [0.3, 0.5, 0.8];
  const vol = base.reduce((s, d) => s + calculateSphereVolume(d), 0);
  const scaled = scaleDiametersToVolume(base, vol * 8);
  const newVol = scaled.reduce((s, d) => s + calculateSphereVolume(d), 0);
  assert.ok(Math.abs(newVol - vol * 8) < 1e-9);
}

{
  const r = generateSnowmanResult({
    mode: 'build',
    densityKgM3: 110,
    depthM: 0.2,
    areaM2: 25,
    ballCount: 3,
    ratioParts: [3, 5, 8],
    ratioLabel: '3:5:8',
    driveDim: 'height',
    driveMeters: 1.5,
    liftThresholdKg: 25,
    ambientC: -2,
    sun: 'low',
    wind: 'calm',
  });
  assert.equal(r.balls.length, 3);
  assert.ok(Math.abs(r.heightM - 1.5) < 1e-12);
  assert.ok(r.totalVolumeM3 > 0);
  assert.ok(r.totalMassKg > 0);
  assert.equal(r.availableVolumeM3, 5);
  assert.equal(r.snowEnough, r.availableVolumeM3 >= r.requiredVolumeM3);
}

{
  const est = generateSnowmanResult({
    mode: 'estimate',
    densityKgM3: 110,
    depthM: 0.2,
    areaM2: 25,
    ballCount: 3,
    ratioParts: [3, 5, 8],
    ratioLabel: '3:5:8',
    driveDim: 'height',
    driveMeters: 1.5,
    liftThresholdKg: 25,
    ambientC: 8,
    sun: 'high',
    wind: 'windy',
  });
  assert.ok(Math.abs(est.requiredVolumeM3 - 5) < 1e-9);
  assert.equal(est.survivalBand, 'short');
}

{
  const ok = evaluateSnowman(createEmptyInput());
  assert.equal(Object.keys(ok.errors).length, 0);
  assert.ok(ok.result);

  const bad = evaluateSnowman({
    ...createEmptyInput(),
    driveValue: '0',
  });
  assert.ok(bad.errors.driveValue);
  assert.equal(bad.result, null);
}

{
  const r = generateSnowmanResult({
    ...WORKED_EXAMPLE.inputs,
    ratioParts: [...WORKED_EXAMPLE.inputs.ratioParts],
  });
  assert.ok(Math.abs(r.heightM - WORKED_EXAMPLE.outputs.heightM) < 1e-6);
  assert.equal(r.diametersM.length, WORKED_EXAMPLE.outputs.diametersM.length);
  for (let i = 0; i < r.diametersM.length; i++) {
    assert.ok(
      Math.abs(r.diametersM[i]! - WORKED_EXAMPLE.outputs.diametersM[i]!) < 1e-6,
    );
  }
  assert.ok(Math.abs(r.totalVolumeM3 - WORKED_EXAMPLE.outputs.totalVolumeM3) < 1e-6);
  assert.ok(Math.abs(r.totalMassKg - WORKED_EXAMPLE.outputs.totalMassKg) < 1e-6);
  assert.equal(r.availableVolumeM3, WORKED_EXAMPLE.outputs.availableVolumeM3);
  assert.ok(
    Math.abs(r.requiredVolumeM3 - WORKED_EXAMPLE.outputs.requiredVolumeM3) < 1e-6,
  );
  assert.equal(r.snowEnough, WORKED_EXAMPLE.outputs.snowEnough);
  assert.ok(
    Math.abs(r.leftoverVolumeM3 - WORKED_EXAMPLE.outputs.leftoverVolumeM3) < 1e-6,
  );
  assert.ok(
    Math.abs(r.largestMassKg - WORKED_EXAMPLE.outputs.largestMassKg) < 1e-6,
  );
  assert.equal(r.survivalBand, WORKED_EXAMPLE.outputs.survivalBand);
}

console.log('snowman calculation.test.ts: ok');
