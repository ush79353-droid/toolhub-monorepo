import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateHaversineDistanceKm,
  convertDMSToDecimalDegrees,
  convertDistanceFromKm,
  pointDmsFromDecimal,
} from './calculation';
import { EARTH_RADIUS_KM, createEmptyInput } from './types';
import { evaluateLatLonDistance } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

const QUARTER = (EARTH_RADIUS_KM * Math.PI) / 2;

describe('latitude-longitude-distance-calculator', () => {
  it('0,0 → 0,90 ≈ quarter circle km', () => {
    const d = calculateHaversineDistanceKm(0, 0, 0, 90);
    assert.ok(Math.abs(d - QUARTER) < 0.02);
  });

  it('identical points → 0', () => {
    assert.equal(calculateHaversineDistanceKm(40, 30, 40, 30), 0);
  });

  it('antipodal ≈ πR', () => {
    const d = calculateHaversineDistanceKm(0, 0, 0, 180);
    assert.ok(Math.abs(d - Math.PI * EARTH_RADIUS_KM) < 0.05);
  });

  it('antimeridian short arc', () => {
    const d = calculateHaversineDistanceKm(10, 179, 10, -179);
    assert.ok(d > 100 && d < 400);
  });

  it('DMS 40°30′0″ N = 40.5°; 74°15′0″ W = −74.25°', () => {
    assert.equal(convertDMSToDecimalDegrees(40, 30, 0, 1), 40.5);
    assert.equal(convertDMSToDecimalDegrees(74, 15, 0, -1), -74.25);
  });

  it('unit conversions from km', () => {
    assert.equal(convertDistanceFromKm(1, 'm'), 1000);
    assert.ok(Math.abs(convertDistanceFromKm(1, 'mi') - 0.621371) < 1e-12);
    assert.ok(Math.abs(convertDistanceFromKm(1, 'nmi') - 0.539957) < 1e-12);
  });

  it('poles ≈ 20015.09 km (πR)', () => {
    const d = calculateHaversineDistanceKm(90, 0, -90, 0);
    assert.ok(Math.abs(d - Math.PI * EARTH_RADIUS_KM) < 0.05);
    assert.ok(Math.abs(d - 20015.09) < 0.1);
  });

  it('default fixture and DMS mode evaluate', () => {
    const ok = evaluateLatLonDistance(createEmptyInput());
    assert.ok(ok.result);
    assert.ok(Math.abs(ok.result!.distanceKm - QUARTER) < 0.02);

    const dms = evaluateLatLonDistance({
      ...createEmptyInput(),
      format: 'dms',
      aDms: pointDmsFromDecimal(0, 0),
      bDms: pointDmsFromDecimal(0, 90),
    });
    assert.ok(dms.result);
    assert.ok(Math.abs(dms.result!.distanceKm - QUARTER) < 0.02);
  });

  it('Paris–Kraków finite distance', () => {
    const d = calculateHaversineDistanceKm(48.8566, 2.3522, 50.0647, 19.945);
    assert.ok(d > 1000 && d < 1600);
  });

  it('WORKED_EXAMPLE matches engine', () => {
    const d = calculateHaversineDistanceKm(
      WORKED_EXAMPLE.inputs.lat1,
      WORKED_EXAMPLE.inputs.lon1,
      WORKED_EXAMPLE.inputs.lat2,
      WORKED_EXAMPLE.inputs.lon2,
    );
    assert.ok(Math.abs(d - WORKED_EXAMPLE.outputs.distanceKm) < 1e-6);
  });
});
