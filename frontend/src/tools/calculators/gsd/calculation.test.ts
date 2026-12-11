import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateGSD,
  calculateGroundCoverage,
  convertAltitudeToMeters,
  convertFocalLengthToMeters,
  convertSensorWidthToMeters,
  generateGsdResult,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateGsd } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('GSD math', () => {
  it('TEST 1 — 100 m · 10 mm · 5000 px · 13 mm → 0.026 m/px', () => {
    const a = convertAltitudeToMeters(100, 'm');
    const f = convertFocalLengthToMeters(10, 'mm');
    const s = convertSensorWidthToMeters(13, 'mm');
    const gsd = calculateGSD(a, s, f, 5000);
    assert.ok(Math.abs(gsd - 0.026) < 1e-12);
    assert.ok(Math.abs(gsd * 100 - 2.6) < 1e-10);
    assert.ok(Math.abs(gsd * 1000 - 26) < 1e-9);
    assert.equal(calculateGroundCoverage(gsd, 5000), 130);
  });

  it('TEST 2 — altitude ft equivalent', () => {
    const aM = convertAltitudeToMeters(100, 'm');
    const aFt = convertAltitudeToMeters(100 / 0.3048, 'ft');
    assert.ok(Math.abs(aM - aFt) < 1e-9);
  });

  it('TEST 3 — focal 10 mm ≡ 1 cm', () => {
    assert.equal(
      convertFocalLengthToMeters(10, 'mm'),
      convertFocalLengthToMeters(1, 'cm')
    );
  });

  it('TEST 4 — sensor 13 mm ≡ 1.3 cm', () => {
    assert.equal(
      convertSensorWidthToMeters(13, 'mm'),
      convertSensorWidthToMeters(1.3, 'cm')
    );
  });

  it('TEST 5 — wider image lowers GSD', () => {
    const a = 100;
    const s = 0.013;
    const f = 0.01;
    const g5 = calculateGSD(a, s, f, 5000);
    const g6 = calculateGSD(a, s, f, 6000);
    assert.ok(g6 < g5);
    assert.ok(Math.abs(g6 - g5 * (5000 / 6000)) < 1e-12);
  });

  it('TEST 6 — altitude proportional', () => {
    const base = calculateGSD(100, 0.013, 0.01, 5000);
    const double = calculateGSD(200, 0.013, 0.01, 5000);
    assert.ok(Math.abs(double - 2 * base) < 1e-12);
  });

  it('TEST 7 — focal inverse', () => {
    const base = calculateGSD(100, 0.013, 0.01, 5000);
    const longer = calculateGSD(100, 0.013, 0.02, 5000);
    assert.ok(Math.abs(longer - base / 2) < 1e-12);
  });

  it('TEST 8 — sensor proportional', () => {
    const base = calculateGSD(100, 0.013, 0.01, 5000);
    const wider = calculateGSD(100, 0.026, 0.01, 5000);
    assert.ok(Math.abs(wider - 2 * base) < 1e-12);
  });
});

describe('evaluateGsd', () => {
  it('defaults → 2.6 cm/px', () => {
    const { result, errors } = evaluateGsd(createEmptyInput());
    assert.equal(Object.keys(errors).length, 0);
    assert.ok(result);
    assert.ok(Math.abs(result.gsdCmPerPx - 2.6) < 1e-10);
    assert.equal(result.coverageWidthM, 130);
  });

  it('TEST 9 — empty → error', () => {
    const { result, errors } = evaluateGsd({
      ...createEmptyInput(),
      altitude: '',
    });
    assert.equal(result, null);
    assert.ok(errors.altitude);
  });

  it('TEST 10 — zero rejected', () => {
    const { result, errors } = evaluateGsd({
      ...createEmptyInput(),
      focalLength: '0',
    });
    assert.equal(result, null);
    assert.ok(errors.focalLength);
  });

  it('TEST 11 — negative rejected', () => {
    const { result, errors } = evaluateGsd({
      ...createEmptyInput(),
      sensorWidth: '-1',
    });
    assert.equal(result, null);
    assert.ok(errors.sensorWidth);
  });

  it('non-integer image width rejected', () => {
    const { result, errors } = evaluateGsd({
      ...createEmptyInput(),
      imageWidth: '5000.5',
    });
    assert.equal(result, null);
    assert.ok(errors.imageWidth);
  });
});

describe('generateGsdResult', () => {
  it('breakdown includes coverage', () => {
    const r = generateGsdResult({
      altitudeM: 100,
      sensorM: 0.013,
      focalM: 0.01,
      imageWidthPx: 5000,
    });
    assert.equal(r.displayGsdCm, '2.6 cm/pixel');
    assert.ok(r.breakdownText.includes('130'));
  });
});

{
  const example = generateGsdResult(WORKED_EXAMPLE.inputs);
  assert.ok(Math.abs(example.gsdMPerPx - WORKED_EXAMPLE.outputs.gsdMPerPx) < 1e-6);
  assert.ok(Math.abs(example.gsdCmPerPx - WORKED_EXAMPLE.outputs.gsdCmPerPx) < 1e-6);
  assert.ok(Math.abs(example.gsdMmPerPx - WORKED_EXAMPLE.outputs.gsdMmPerPx) < 1e-6);
  assert.equal(example.coverageWidthM, WORKED_EXAMPLE.outputs.coverageWidthM);
  assert.equal(example.displayGsdCm, WORKED_EXAMPLE.outputs.displayGsdCm);
  assert.equal(example.displayGsdM, WORKED_EXAMPLE.outputs.displayGsdM);
  assert.equal(example.displayGsdMm, WORKED_EXAMPLE.outputs.displayGsdMm);
  assert.equal(example.displayCoverage, WORKED_EXAMPLE.outputs.displayCoverage);
}
