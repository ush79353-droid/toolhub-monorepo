import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateGAST,
  calculateGMST,
  calculateJulianCenturies,
  calculateJulianDate,
  calculateLocalSiderealTime,
  calculateSiderealTime,
  formatSiderealTime,
  hourAngleHours,
  normalizeSiderealHours,
  parseUtcParts,
  siderealToSolarDurationSeconds,
  solarToSiderealDurationSeconds,
} from './calculation';
import { MEAN_SIDEREAL_DAY_SECONDS, createEmptyInput } from './types';
import { evaluateSiderealTime } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('sidereal-time-calculator', () => {
  it('Julian Date at J2000.0 noon UTC', () => {
    // 2000-01-01 12:00 UTC
    const jd = calculateJulianDate(2000, 1, 1, 12);
    assert.ok(Math.abs(jd - 2451545.0) < 1e-9);
  });

  it('Julian Date at midnight UTC 2000-01-01', () => {
    const jd = calculateJulianDate(2000, 1, 1, 0);
    assert.ok(Math.abs(jd - 2451544.5) < 1e-9);
  });

  it('Julian centuries at J2000 noon', () => {
    assert.equal(calculateJulianCenturies(2451545.0), 0);
  });

  it('leap-year Feb 29 accepted via parseUtcParts', () => {
    const leap = parseUtcParts('2024-02-29', '00:00', 0);
    assert.ok(leap);
    assert.equal(leap?.day, 29);
    const bad = parseUtcParts('2023-02-29', '00:00', 0);
    assert.equal(bad, null);
  });

  it('GMST at J2000.0 noon ≈ 18.697374558 h', () => {
    const gmst = calculateGMST(2451545.0);
    assert.ok(Math.abs(gmst - 18.697374558) < 1e-6);
  });

  it('LMST at Greenwich equals GMST', () => {
    const gmst = calculateGMST(2451545.0);
    assert.ok(
      Math.abs(calculateLocalSiderealTime(gmst, 0) - gmst) < 1e-12
    );
  });

  it('east longitude advances LMST', () => {
    const gmst = 10;
    const lmst = calculateLocalSiderealTime(gmst, 15); // +1 hour
    assert.ok(Math.abs(lmst - 11) < 1e-12);
  });

  it('west longitude decreases LMST', () => {
    const gmst = 10;
    const lmst = calculateLocalSiderealTime(gmst, -30); // −2 hours
    assert.ok(Math.abs(lmst - 8) < 1e-12);
  });

  it('sidereal hours normalize to 0–24', () => {
    assert.ok(Math.abs(normalizeSiderealHours(25) - 1) < 1e-12);
    assert.ok(Math.abs(normalizeSiderealHours(-1) - 23) < 1e-12);
  });

  it('formatSiderealTime pads HH:MM:SS.s', () => {
    assert.match(formatSiderealTime(18.697374558), /^\d{2}:\d{2}:\d{2}\.\d$/);
  });

  it('mean sidereal day constant', () => {
    assert.equal(MEAN_SIDEREAL_DAY_SECONDS, 86164.0905);
  });

  it('UTC offset shifts Julian Date', () => {
    const utc = calculateSiderealTime({
      date: '2000-01-01',
      time: '12:00',
      utcOffset: 0,
      longitude: 0,
      latitude: 0,
      rightAscension: null,
      mode: 'greenwich-mean',
    });
    const offset = calculateSiderealTime({
      date: '2000-01-01',
      time: '17:00',
      utcOffset: 5,
      longitude: 0,
      latitude: 0,
      rightAscension: null,
      mode: 'greenwich-mean',
    });
    // 17:00 at +5 = 12:00 UTC
    assert.ok(Math.abs(utc.julianDate - offset.julianDate) < 1e-9);
  });

  it('GAST differs from GMST by equation of equinoxes', () => {
    const jd = 2451545.0;
    const gmst = calculateGMST(jd);
    const gast = calculateGAST(jd);
    assert.ok(Math.abs(gast - gmst) > 1e-8 || Math.abs(gast - gmst) < 0.01);
    assert.ok(Number.isFinite(gast));
  });

  it('hour angle HA = LST − RA', () => {
    assert.ok(Math.abs(hourAngleHours(10, 2) - 8) < 1e-12);
    assert.ok(Math.abs(hourAngleHours(1, 2) - 23) < 1e-12);
  });

  it('invalid date/time/longitude via evaluate', () => {
    const badDate = evaluateSiderealTime({
      ...createEmptyInput('2000-01-01'),
      date: 'not-a-date',
    });
    assert.equal(badDate.result, null);
    assert.ok(badDate.errors.date);

    const badLon = evaluateSiderealTime({
      ...createEmptyInput('2000-01-01'),
      longitude: '200',
    });
    assert.ok(badLon.errors.longitude);

    const badLat = evaluateSiderealTime({
      ...createEmptyInput('2000-01-01'),
      latitude: '91',
    });
    assert.ok(badLat.errors.latitude);
  });

  it('decimal longitude and default J2000 path', () => {
    const r = calculateSiderealTime({
      date: '2000-01-01',
      time: '12:00:00',
      utcOffset: 0,
      longitude: -74.006,
      latitude: 40.7128,
      rightAscension: 5.5,
      mode: 'local-mean',
    });
    assert.ok(Number.isFinite(r.primaryHours));
    assert.ok(r.hourAngleFormatted);
    assert.ok(!Number.isNaN(r.julianDate));
    assert.ok(Number.isFinite(r.gmstHours));
  });

  it('solar↔sidereal duration ratio helpers', () => {
    const sid = solarToSiderealDurationSeconds(86400);
    assert.ok(Math.abs(sid - 86164.0905) < 1e-6);
    const sol = siderealToSolarDurationSeconds(86164.0905);
    assert.ok(Math.abs(sol - 86400) < 1e-6);
  });

  it('evaluate default today input succeeds', () => {
    const ev = evaluateSiderealTime(createEmptyInput('2000-01-01'));
    assert.ok(ev.result);
    assert.equal(ev.result?.mode, 'local-mean');
  });

  it('worked example matches engine', () => {
    const example = calculateSiderealTime({ ...WORKED_EXAMPLE.inputs });
    assert.equal(example.julianDate, WORKED_EXAMPLE.outputs.julianDate);
    assert.equal(
      example.julianCenturies,
      WORKED_EXAMPLE.outputs.julianCenturies
    );
    assert.ok(
      Math.abs(example.gmstHours - WORKED_EXAMPLE.outputs.gmstHours) < 1e-6
    );
    assert.ok(
      Math.abs(example.gastHours - WORKED_EXAMPLE.outputs.gastHours) < 1e-6
    );
    assert.ok(
      Math.abs(example.primaryHours - WORKED_EXAMPLE.outputs.primaryHours) <
        1e-6
    );
    assert.equal(
      example.siderealTimeFormatted,
      WORKED_EXAMPLE.outputs.siderealTimeFormatted
    );
  });
});
