import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateWhiteChristmasProbability,
  convertSnowDepth,
  convertTemperature,
  depthToCm,
  evaluateWhiteChristmasConditions,
  generateWhiteChristmasResult,
} from './calculation';
import { resolveStationCounts, stationById } from './catalog';
import { WORKED_EXAMPLE } from './worked-example';

describe('white-christmas probability', () => {
  it('computes (qualifying/valid)×100', () => {
    assert.equal(calculateWhiteChristmasProbability(12, 20), 60);
  });

  it('rejects missing or invalid counts', () => {
    assert.equal(calculateWhiteChristmasProbability(0, 0), null);
    assert.equal(calculateWhiteChristmasProbability(-1, 10), null);
    assert.equal(calculateWhiteChristmasProbability(11, 10), null);
  });

  it('never invents probability when valid is zero', () => {
    const r = generateWhiteChristmasResult({
      mode: 'historical',
      stationId: 'custom',
      useCustomCounts: true,
      customLocationLabel: 'Nowhere',
      customQualifying: 0,
      customValid: 0,
      customPeriodLabel: 'n/a',
      thresholdCm: 2.54,
      thresholdUnit: 'in',
      snowDepthCm: null,
      freshSnowfallCm: null,
      coverage: 'full',
      temperatureC: null,
      observationDate: '',
    });
    assert.equal(r.historical?.dataAvailable, false);
    assert.ok(r.historical?.unavailableReason);
  });
});

describe('minneapolis catalog', () => {
  it('uses explicit 87/124 qualifying count', () => {
    const s = stationById('minneapolis-st-paul');
    assert.ok(s);
    const resolved = resolveStationCounts(s!);
    assert.ok(resolved);
    assert.equal(resolved!.qualifying, 87);
    assert.equal(resolved!.valid, 124);
    assert.equal(resolved!.reconstructionNote, null);
    const pct = calculateWhiteChristmasProbability(87, 124)!;
    assert.ok(Math.abs(pct - (87 / 124) * 100) < 1e-9);
  });
});

describe('depth and temperature conversion', () => {
  it('converts inches ↔ cm ↔ mm', () => {
    assert.ok(Math.abs(convertSnowDepth(1, 'in', 'cm') - 2.54) < 1e-9);
    assert.ok(Math.abs(convertSnowDepth(2.54, 'cm', 'in') - 1) < 1e-9);
    assert.ok(Math.abs(depthToCm(10, 'mm') - 1) < 1e-9);
  });

  it('converts C ↔ F', () => {
    assert.ok(Math.abs(convertTemperature(0, 'C', 'F') - 32) < 1e-9);
    assert.ok(Math.abs(convertTemperature(32, 'F', 'C') - 0) < 1e-9);
  });
});

describe('custom qualification', () => {
  it('qualifies when depth meets threshold', () => {
    const q = evaluateWhiteChristmasConditions({
      snowDepthCm: 3,
      coverage: 'full',
      thresholdCm: 2.54,
    });
    assert.equal(q.status, 'qualifies');
  });

  it('does not qualify for none coverage', () => {
    const q = evaluateWhiteChristmasConditions({
      snowDepthCm: 10,
      coverage: 'none',
      thresholdCm: 2.54,
    });
    assert.equal(q.status, 'does-not-qualify');
  });

  it('insufficient when unknown without depth', () => {
    const q = evaluateWhiteChristmasConditions({
      snowDepthCm: null,
      coverage: 'unknown',
      thresholdCm: 2.54,
    });
    assert.equal(q.status, 'insufficient');
  });
});

describe('WORKED_EXAMPLE', () => {
  it('locks Minneapolis historical counts and probability', () => {
    const r = generateWhiteChristmasResult({
      mode: WORKED_EXAMPLE.inputs.mode,
      stationId: WORKED_EXAMPLE.inputs.stationId,
      useCustomCounts: false,
      customLocationLabel: '',
      customQualifying: 0,
      customValid: 0,
      customPeriodLabel: '',
      thresholdCm: WORKED_EXAMPLE.inputs.thresholdCm,
      thresholdUnit: WORKED_EXAMPLE.inputs.thresholdUnit,
      snowDepthCm: null,
      freshSnowfallCm: null,
      coverage: 'full',
      temperatureC: null,
      observationDate: '',
    });
    const h = r.historical!;
    assert.equal(h.qualifyingYears, WORKED_EXAMPLE.outputs.qualifyingYears);
    assert.equal(h.validYears, WORKED_EXAMPLE.outputs.validYears);
    assert.equal(h.locationLabel, WORKED_EXAMPLE.outputs.locationLabel);
    assert.equal(h.thresholdLabel, WORKED_EXAMPLE.outputs.thresholdLabel);
    assert.ok(
      Math.abs(
        h.probabilityPercent - WORKED_EXAMPLE.outputs.probabilityPercent,
      ) < 1e-6,
    );
  });
});
