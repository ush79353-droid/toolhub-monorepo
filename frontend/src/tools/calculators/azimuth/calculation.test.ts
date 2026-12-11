import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateGreatCircleDistanceKm,
  calculateInitialAzimuthDeg,
  generateAzimuthResult,
  normalizeAzimuth,
} from './calculation';
import { EARTH_RADIUS_KM, createEmptyInput } from './types';
import { evaluateAzimuth } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

const QUARTER = (EARTH_RADIUS_KM * Math.PI) / 2;

describe('azimuth-calculator', () => {
  it('eastward equator: 0,0 → 0,90 ≈ quarter-circle, azimuth 90°', () => {
    const d = calculateGreatCircleDistanceKm(0, 0, 0, 90);
    assert.ok(Math.abs(d - QUARTER) < 0.02);
    assert.ok(Math.abs(d - 10007.56) < 0.05);
    assert.equal(calculateInitialAzimuthDeg(0, 0, 0, 90), 90);
  });

  it('northward: 0,0 → 90,0 → azimuth 0°', () => {
    const d = calculateGreatCircleDistanceKm(0, 0, 90, 0);
    assert.ok(Math.abs(d - QUARTER) < 0.02);
    assert.equal(calculateInitialAzimuthDeg(0, 0, 90, 0), 0);
  });

  it('southward: 0,0 → −90,0 → azimuth 180°', () => {
    assert.ok(
      Math.abs(calculateGreatCircleDistanceKm(0, 0, -90, 0) - QUARTER) < 0.02
    );
    assert.equal(calculateInitialAzimuthDeg(0, 0, -90, 0), 180);
  });

  it('westward: 0,90 → 0,0 → azimuth 270°', () => {
    assert.ok(
      Math.abs(calculateGreatCircleDistanceKm(0, 90, 0, 0) - QUARTER) < 0.02
    );
    assert.equal(calculateInitialAzimuthDeg(0, 90, 0, 0), 270);
  });

  it('identical points: distance 0, azimuth undefined', () => {
    const r = generateAzimuthResult(40, 30, 40, 30);
    assert.equal(r.distanceKm, 0);
    assert.equal(r.azimuthDeg, null);
    assert.equal(r.status, 'identical');
  });

  it('decimal coordinates: finite distance and normalized bearing', () => {
    const r = generateAzimuthResult(12.345, 67.89, -23.456, 120.789);
    assert.ok(Number.isFinite(r.distanceKm) && r.distanceKm > 0);
    assert.ok(r.azimuthDeg != null);
    assert.ok(r.azimuthDeg! >= 0 && r.azimuthDeg! < 360);
  });

  it('antimeridian: 10°,179° → 10°,−179° short eastward arc', () => {
    const d = calculateGreatCircleDistanceKm(10, 179, 10, -179);
    // ~2° of longitude at lat 10 ≈ 2 * 111.2 * cos(10°) ≈ 219 km
    assert.ok(d > 100 && d < 400);
    const az = calculateInitialAzimuthDeg(10, 179, 10, -179);
    assert.ok(az != null);
    // Eastward ≈ 90°
    assert.ok(Math.abs(az! - 90) < 5);
  });

  it('antipodal: azimuth undefined; distance ≈ half circumference', () => {
    const r = generateAzimuthResult(0, 0, 0, 180);
    assert.equal(r.status, 'antipodal');
    assert.equal(r.azimuthDeg, null);
    assert.ok(Math.abs(r.distanceKm - Math.PI * EARTH_RADIUS_KM) < 0.05);
  });

  it('normalize and default fixture', () => {
    assert.equal(normalizeAzimuth(-90), 270);
    assert.equal(normalizeAzimuth(360), 0);
    const ok = evaluateAzimuth(createEmptyInput());
    assert.ok(ok.result);
    assert.equal(ok.result!.azimuthDeg, 90);
  });
});

const example = generateAzimuthResult(
  WORKED_EXAMPLE.inputs.startLatitude,
  WORKED_EXAMPLE.inputs.startLongitude,
  WORKED_EXAMPLE.inputs.endLatitude,
  WORKED_EXAMPLE.inputs.endLongitude,
);
assert.ok(Math.abs(example.distanceKm - WORKED_EXAMPLE.outputs.distanceKm) < 1e-6);
assert.equal(example.azimuthDeg, WORKED_EXAMPLE.outputs.azimuthDeg);
assert.equal(example.status, WORKED_EXAMPLE.outputs.status);
assert.equal(example.distanceFormatted, WORKED_EXAMPLE.outputs.distanceFormatted);
assert.equal(example.azimuthFormatted, WORKED_EXAMPLE.outputs.azimuthFormatted);
