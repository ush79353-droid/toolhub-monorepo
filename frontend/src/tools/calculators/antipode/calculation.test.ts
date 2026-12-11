import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateAntipodeCoordinates,
  calculateAntipodeLatitude,
  calculateAntipodeLongitude,
  generateAntipodeResult,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateAntipode } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('antipode-calculator', () => {
  it('40°, 30° → −40°, −150°', () => {
    const r = calculateAntipodeCoordinates(40, 30);
    assert.equal(r.antipodeLatitude, -40);
    assert.equal(r.antipodeLongitude, -150);
  });

  it('−25°, −70° → 25°, 110°', () => {
    const r = calculateAntipodeCoordinates(-25, -70);
    assert.equal(r.antipodeLatitude, 25);
    assert.equal(r.antipodeLongitude, 110);
  });

  it('0°, 0° → 0°, −180°', () => {
    assert.equal(calculateAntipodeLatitude(0), 0);
    assert.equal(calculateAntipodeLongitude(0), -180);
  });

  it('90°, 45° → −90°, −135°', () => {
    const r = calculateAntipodeCoordinates(90, 45);
    assert.equal(r.antipodeLatitude, -90);
    assert.equal(r.antipodeLongitude, -135);
  });

  it('−90°, −180° → 90°, 0°', () => {
    const r = calculateAntipodeCoordinates(-90, -180);
    assert.equal(r.antipodeLatitude, 90);
    assert.equal(r.antipodeLongitude, 0);
  });

  it('12.345°, 67.890° → −12.345°, −112.110°', () => {
    const r = calculateAntipodeCoordinates(12.345, 67.89);
    assert.equal(r.antipodeLatitude, -12.345);
    assert.ok(Math.abs(r.antipodeLongitude - -112.11) < 1e-10);
  });

  it('default fixture and validation bounds', () => {
    const ok = evaluateAntipode(createEmptyInput());
    assert.ok(ok.result);
    assert.equal(ok.result!.antipodeLatitude, -40);
    assert.equal(ok.result!.antipodeLongitude, -150);

    const badLat = evaluateAntipode({ latitude: '91', longitude: '0' });
    assert.equal(badLat.result, null);

    const badLon = evaluateAntipode({ latitude: '0', longitude: '181' });
    assert.equal(badLon.result, null);

    const poles = generateAntipodeResult(90, 180);
    assert.equal(poles.antipodeLatitude, -90);
    assert.equal(poles.antipodeLongitude, 0);
  });
});

{
  const example = generateAntipodeResult(
    WORKED_EXAMPLE.inputs.latitude,
    WORKED_EXAMPLE.inputs.longitude,
  );
  assert.equal(example.latitude, WORKED_EXAMPLE.outputs.latitude);
  assert.equal(example.longitude, WORKED_EXAMPLE.outputs.longitude);
  assert.equal(
    example.antipodeLatitude,
    WORKED_EXAMPLE.outputs.antipodeLatitude,
  );
  assert.equal(
    example.antipodeLongitude,
    WORKED_EXAMPLE.outputs.antipodeLongitude,
  );
  assert.equal(
    example.latitudeFormatted,
    WORKED_EXAMPLE.outputs.latitudeFormatted,
  );
  assert.equal(
    example.longitudeFormatted,
    WORKED_EXAMPLE.outputs.longitudeFormatted,
  );
  assert.equal(
    example.antipodeLatitudeFormatted,
    WORKED_EXAMPLE.outputs.antipodeLatitudeFormatted,
  );
  assert.equal(
    example.antipodeLongitudeFormatted,
    WORKED_EXAMPLE.outputs.antipodeLongitudeFormatted,
  );
  assert.equal(
    example.originalDirectional,
    WORKED_EXAMPLE.outputs.originalDirectional,
  );
  assert.equal(
    example.antipodeDirectional,
    WORKED_EXAMPLE.outputs.antipodeDirectional,
  );
}

console.log('antipode/calculation.test.ts: ok');
