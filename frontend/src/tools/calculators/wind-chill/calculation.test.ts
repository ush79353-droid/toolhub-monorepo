import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateWindChillCelsius,
  calculateWindChillFahrenheit,
  convertTemperature,
  convertWindSpeed,
  generateWindChillResult,
  isWindChillFormulaApplicable,
  windToKmh,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateWindChill } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('wind-chill-calculator', () => {
  it('Celsius formula: −10 °C, 30 km/h', () => {
    const wct = calculateWindChillCelsius(-10, 30);
    // NWS/EC equation → ≈ −19.5 °C
    assert.ok(Math.abs(wct - -19.52) < 0.05);
  });

  it('Fahrenheit formula: 14 °F, 18.64 mph (~30 km/h)', () => {
    const mph = convertWindSpeed(30, 'kmh', 'mph');
    const wct = calculateWindChillFahrenheit(14, mph);
    // ≈ −2.7 °F (cross-check via C path)
    const viaC = convertTemperature(
      calculateWindChillCelsius(-10, 30),
      'C',
      'F'
    );
    assert.ok(Math.abs(wct - viaC) < 0.5);
  });

  it('default fixture 5 °C / 25 km/h is applicable', () => {
    const { result, errors } = evaluateWindChill(createEmptyInput());
    assert.equal(Object.keys(errors).length, 0);
    assert.ok(result);
    assert.equal(result!.applicable, true);
    assert.ok(result!.windChill != null);
    const expected = calculateWindChillCelsius(5, 25);
    assert.ok(Math.abs((result!.windChill as number) - expected) < 1e-9);
  });

  it('rejects warm air / calm wind for formula', () => {
    assert.equal(isWindChillFormulaApplicable(15, 30), false);
    assert.equal(isWindChillFormulaApplicable(5, 4), false);
    assert.equal(isWindChillFormulaApplicable(5, 4.8), false);
    assert.equal(isWindChillFormulaApplicable(10, 4.81), true);
  });

  it('warm conditions return no wind chill value', () => {
    const r = generateWindChillResult({
      temperature: 20,
      tempUnit: 'C',
      windSpeed: 30,
      windUnit: 'kmh',
      windPreset: 'fresh-breeze',
    });
    assert.equal(r.applicable, false);
    assert.equal(r.windChill, null);
  });

  it('temperature and wind conversions', () => {
    assert.equal(convertTemperature(0, 'C', 'F'), 32);
    assert.ok(Math.abs(convertTemperature(32, 'F', 'C')) < 1e-12);
    assert.ok(Math.abs(windToKmh(1, 'ms') - 3.6) < 1e-12);
    assert.ok(Math.abs(convertWindSpeed(10, 'mph', 'kmh') - 16.09344) < 1e-6);
    assert.ok(Math.abs(convertWindSpeed(36, 'kmh', 'ms') - 10) < 1e-12);
  });

  it('negative temperature accepted; negative wind rejected', () => {
    const cold = evaluateWindChill({
      ...createEmptyInput(),
      temperature: '-20',
      windPreset: 'custom',
      customWind: '40',
    });
    assert.ok(cold.result?.applicable);
    assert.ok((cold.result?.windChill as number) < -20);

    const badWind = evaluateWindChill({
      ...createEmptyInput(),
      windPreset: 'custom',
      customWind: '-1',
    });
    assert.ok(badWind.errors.customWind);
    assert.equal(badWind.result, null);
  });

  it('WORKED_EXAMPLE matches engine', () => {
    const worked = generateWindChillResult({ ...WORKED_EXAMPLE.inputs });
    assert.equal(worked.applicable, WORKED_EXAMPLE.outputs.applicable);
    assert.equal(worked.airTempFormatted, WORKED_EXAMPLE.outputs.airTempFormatted);
    assert.equal(worked.windFormatted, WORKED_EXAMPLE.outputs.windFormatted);
    assert.ok(
      Math.abs((worked.windChill as number) - WORKED_EXAMPLE.outputs.windChill) < 1e-6,
    );
    assert.equal(worked.windChillFormatted, WORKED_EXAMPLE.outputs.windChillFormatted);
    assert.ok(Math.abs(worked.difference! - WORKED_EXAMPLE.outputs.difference) < 1e-6);
    assert.equal(worked.differenceFormatted, WORKED_EXAMPLE.outputs.differenceFormatted);
  });
});
