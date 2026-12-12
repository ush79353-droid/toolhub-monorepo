import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateAltitudeRelativeFactor,
  calculateErythemalIrradiance,
  calculateSpfTransmittance,
  calculateStandardErythemaDose,
  calculateUVExposureDose,
  calculateUVIndexRisk,
  generateSunbathingResult,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateSunbathing } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('sunbathing-calculator', () => {
  it('UVI 2 → E = 0.05 W/m²', () => {
    assert.equal(calculateErythemalIrradiance(2), 0.05);
  });

  it('60 min @ UVI 2 → D = 180 J/m² → 1.8 SED', () => {
    const E = calculateErythemalIrradiance(2);
    const D = calculateUVExposureDose(E, 60 * 60);
    assert.equal(D, 180);
    assert.equal(calculateStandardErythemaDose(D), 1.8);
  });

  it('risk bands', () => {
    assert.equal(calculateUVIndexRisk(2).category, 'Low');
    assert.equal(calculateUVIndexRisk(4).category, 'Moderate');
    assert.equal(calculateUVIndexRisk(7).category, 'High');
    assert.equal(calculateUVIndexRisk(9).category, 'Very high');
    assert.equal(calculateUVIndexRisk(11).category, 'Extreme');
  });

  it('SPF 30 transmittance = 1/30', () => {
    assert.ok(
      Math.abs(calculateSpfTransmittance(30) - 1 / 30) < 1e-12
    );
  });

  it('altitude factor illustrative only (~+10%/1000 m)', () => {
    assert.equal(calculateAltitudeRelativeFactor(0), 1);
    assert.equal(calculateAltitudeRelativeFactor(1000), 1.1);
  });

  it('measured UVI not multiplied by altitude', () => {
    const r = generateSunbathingResult({
      uvIndex: 2,
      weather: 'clear',
      altitudePreset: 'high',
      altitudeMeters: 3000,
      phototype: 'III',
      useSunscreen: false,
      spf: null,
      spfPreset: '30',
      durationMinutes: 60,
    });
    assert.equal(r.altitudeAppliedToUvi, false);
    assert.equal(r.erythemalIrradianceWm2, 0.05);
    assert.equal(r.doseJm2, 180);
  });

  it('default fixture evaluates', () => {
    const { result, errors } = evaluateSunbathing(createEmptyInput());
    assert.equal(Object.keys(errors).length, 0);
    assert.ok(result);
    assert.equal(result!.uvIndex, 2);
    assert.equal(result!.riskCategory, 'Low');
    assert.equal(result!.phototype, 'III');
    assert.equal(result!.useSunscreen, false);
  });

  it('rejects negative UVI and zero SPF', () => {
    const neg = evaluateSunbathing({
      ...createEmptyInput(),
      uvIndex: '-1',
    });
    assert.ok(neg.errors.uvIndex);
    assert.equal(neg.result, null);

    const spf0 = evaluateSunbathing({
      ...createEmptyInput(),
      useSunscreen: 'yes',
      spfPreset: 'custom',
      customSpf: '0',
    });
    assert.ok(spf0.errors.customSpf);
    assert.equal(spf0.result, null);
  });

  it('WORKED_EXAMPLE matches engine', () => {
    const r = generateSunbathingResult({ ...WORKED_EXAMPLE.inputs });
    assert.ok(
      Math.abs(r.erythemalIrradianceWm2 - WORKED_EXAMPLE.outputs.erythemalIrradianceWm2) < 1e-6,
    );
    assert.equal(r.doseJm2, WORKED_EXAMPLE.outputs.doseJm2);
    assert.ok(Math.abs((r.sed ?? 0) - WORKED_EXAMPLE.outputs.sed) < 1e-6);
    assert.equal(r.riskCategory, WORKED_EXAMPLE.outputs.riskCategory);
    assert.equal(r.altitudeAppliedToUvi, WORKED_EXAMPLE.outputs.altitudeAppliedToUvi);
    assert.ok(
      Math.abs(
        (r.altitudeRelativeFactor ?? 0) - WORKED_EXAMPLE.outputs.altitudeRelativeFactor,
      ) < 1e-6,
    );
  });
});
