import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  M2_PER_ACRE,
  calculateAcresPerHour,
  speedToMetersPerSecond,
  squareMetersPerHourToRate,
  widthToMeters,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('acres-per-hour', () => {
  it('1 m width at 1 m/s with 10% overlap → 0.324 ha/hr', () => {
    const r = calculateAcresPerHour({
      width: 100,
      widthUnit: 'cm',
      speed: 3.6,
      speedUnit: 'km/h',
      overlapFraction: 0.1,
      areaRateUnit: 'ha/hr',
      plotAreaUnit: 'ha',
      timeUnit: 'hr',
    });
    assert.ok(Math.abs(r.areaPerSecondM2 - 0.9) < 1e-12);
    assert.ok(Math.abs(r.areaRateDisplay - 0.324) < 1e-9);
  });

  it('60 in × 6 mph × 10% overlap ≈ 3.2727 ac/hr (÷99 rule)', () => {
    const widthIn = 60;
    const mph = 6;
    const classic = (widthIn * mph * 0.9) / 99;
    const r = calculateAcresPerHour({
      width: widthIn,
      widthUnit: 'in',
      speed: mph,
      speedUnit: 'mph',
      overlapFraction: 0.1,
      areaRateUnit: 'ac/hr',
      plotAreaUnit: 'ac',
      timeUnit: 'hr',
    });
    assert.ok(Math.abs(r.areaRateDisplay - classic) < 1e-4);

    const widthM = widthToMeters(widthIn, 'in');
    const speedMs = speedToMetersPerSecond(mph, 'mph');
    const m2h = widthM * speedMs * 0.9 * 3600;
    assert.ok(
      Math.abs(squareMetersPerHourToRate(m2h, 'ac/hr') - m2h / M2_PER_ACRE) <
        1e-12,
    );
  });

  it('plot time = area ÷ rate', () => {
    const r = calculateAcresPerHour({
      width: 2,
      widthUnit: 'm',
      speed: 5,
      speedUnit: 'km/h',
      overlapFraction: 0,
      areaRateUnit: 'ha/hr',
      plotArea: 1,
      plotAreaUnit: 'ha',
      timeUnit: 'hr',
    });
    // 2 m × (5/3.6) m/s = 2.777... m²/s → 10_000 m²/hr = 1 ha/hr
    assert.ok(Math.abs(r.areaRateDisplay - 1) < 1e-9);
    assert.ok(r.timeHours != null && Math.abs(r.timeHours - 1) < 1e-9);
  });

  it('worked example matches engine', () => {
    const r = calculateAcresPerHour({ ...WORKED_EXAMPLE.inputs });
    assert.ok(Math.abs(r.areaPerSecondM2 - WORKED_EXAMPLE.outputs.areaPerSecondM2) < 1e-6);
    assert.ok(Math.abs(r.areaRateDisplay - WORKED_EXAMPLE.outputs.areaRateDisplay) < 1e-6);
    assert.equal(r.areaRateUnit, WORKED_EXAMPLE.outputs.areaRateUnit);
    assert.equal(r.interpretation, WORKED_EXAMPLE.outputs.interpretation);
  });
});

{
  const r = calculateAcresPerHour({ ...WORKED_EXAMPLE.inputs });
  assert.ok(Math.abs(r.areaPerSecondM2 - WORKED_EXAMPLE.outputs.areaPerSecondM2) < 1e-6);
  assert.ok(Math.abs(r.areaRateDisplay - WORKED_EXAMPLE.outputs.areaRateDisplay) < 1e-6);
  assert.equal(r.areaRateUnit, WORKED_EXAMPLE.outputs.areaRateUnit);
  assert.equal(r.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}
