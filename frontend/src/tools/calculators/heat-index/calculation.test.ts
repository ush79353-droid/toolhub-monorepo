import assert from 'node:assert/strict';
import {
  calculateHeatIndexFahrenheit,
  calculateHeatIndexFromDewPoint,
  calculateHeatIndexFromHumidity,
  celsiusToFahrenheit,
  dewPointFromHumidity,
  getHeatIndexClassification,
  relativeHumidityFromDewPoint,
  rothfuszRegressionF,
  steadmanHeatIndexF,
} from './calculation';
import {
  createDefaultDewPointInput,
  createDefaultHumidityInput,
} from './types';
import { evaluateDewPointMode, evaluateHumidityMode } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

// Temperature conversions
assert.equal(celsiusToFahrenheit(30), 86);
assert.ok(Math.abs(celsiusToFahrenheit(0) - 32) < 1e-9);

// Default 30°C / 70% RH — Rothfusz path (simple ≥ 80)
{
  const tempF = 86;
  const rh = 70;
  const simple = steadmanHeatIndexF(tempF, rh);
  assert.ok(simple >= 80);
  const raw = rothfuszRegressionF(tempF, rh);
  const { heatIndexF, usedRothfusz } = calculateHeatIndexFahrenheit(tempF, rh);
  assert.equal(usedRothfusz, true);
  assert.ok(Math.abs(heatIndexF - raw) < 0.01); // no adj at RH 70, T 86

  const r = calculateHeatIndexFromHumidity({
    airTemp: 30,
    airUnit: 'C',
    humidity: 70,
  });
  assert.equal(r.heatIndexF, Math.round(heatIndexF * 10) / 10);
  assert.equal(r.category, 'extreme-caution');
}

{
  const { heatIndexF } = calculateHeatIndexFahrenheit(86, 70);
  const classif = getHeatIndexClassification(heatIndexF);
  assert.ok(
    classif.category === 'caution' || classif.category === 'extreme-caution',
  );
  const r = calculateHeatIndexFromHumidity({
    airTemp: 30,
    airUnit: 'C',
    humidity: 70,
  });
  assert.equal(r.category, classif.category);
  assert.equal(r.relativeHumidity, 70);
}

// Cool condition uses Steadman
{
  const { heatIndexF, usedRothfusz } = calculateHeatIndexFahrenheit(70, 50);
  assert.equal(usedRothfusz, false);
  assert.ok(heatIndexF < 80);
  assert.equal(getHeatIndexClassification(heatIndexF).category, 'none');
}

// Low humidity adjustment path (RH < 13, T 80–112)
{
  const { heatIndexF } = calculateHeatIndexFahrenheit(90, 10);
  const raw = rothfuszRegressionF(90, 10);
  assert.ok(heatIndexF < raw);
}

// High humidity adjustment (RH > 85, T 80–87)
{
  const { heatIndexF } = calculateHeatIndexFahrenheit(84, 90);
  const raw = rothfuszRegressionF(84, 90);
  assert.ok(heatIndexF > raw);
}

// Classification bands
assert.equal(getHeatIndexClassification(85).category, 'caution');
assert.equal(getHeatIndexClassification(95).category, 'extreme-caution');
assert.equal(getHeatIndexClassification(110).category, 'danger');
assert.equal(getHeatIndexClassification(130).category, 'extreme-danger');

// Dew point ↔ RH Magnus round-ish
{
  const rh = relativeHumidityFromDewPoint(30, 22);
  assert.ok(rh > 50 && rh < 75);
  const td = dewPointFromHumidity(30, rh);
  assert.ok(Math.abs(td - 22) < 0.2);

  const r = calculateHeatIndexFromDewPoint({
    airTemp: 30,
    airUnit: 'C',
    dewPoint: 22,
    dewUnit: 'C',
  });
  assert.ok(r.relativeHumidity > 0);
  assert.ok(r.heatIndexF > 80);
}

// Dew point = air → ~100% RH
{
  const rh = relativeHumidityFromDewPoint(25, 25);
  assert.ok(Math.abs(rh - 100) < 0.5);
}

// Validation
{
  const badRh = evaluateHumidityMode({
    ...createDefaultHumidityInput(),
    humidity: '110',
  });
  assert.ok(badRh.errors.humidity);

  const badDew = evaluateDewPointMode({
    ...createDefaultDewPointInput(),
    airTemp: '20',
    dewPoint: '25',
  });
  assert.ok(badDew.errors.dewPoint);

  const ok = evaluateHumidityMode(createDefaultHumidityInput());
  assert.ok(ok.result);
  assert.equal(ok.incomplete, false);
}

// Fahrenheit input path
{
  const r = calculateHeatIndexFromHumidity({
    airTemp: 86,
    airUnit: 'F',
    humidity: 70,
  });
  assert.equal(r.displayUnit, 'F');
  assert.ok(Math.abs(r.heatIndexDisplay - r.heatIndexF) < 0.15);
}

{
  const example = calculateHeatIndexFromHumidity(WORKED_EXAMPLE.inputs);
  assert.ok(
    Math.abs(example.airTempF - WORKED_EXAMPLE.outputs.airTempF) < 1e-6,
  );
  assert.equal(
    example.relativeHumidity,
    WORKED_EXAMPLE.outputs.relativeHumidity,
  );
  assert.ok(
    Math.abs(example.dewPointC - WORKED_EXAMPLE.outputs.dewPointC) < 1e-6,
  );
  assert.ok(
    Math.abs(example.heatIndexF - WORKED_EXAMPLE.outputs.heatIndexF) < 1e-6,
  );
  assert.ok(
    Math.abs(
      example.heatIndexDisplay - WORKED_EXAMPLE.outputs.heatIndexDisplay,
    ) < 1e-6,
  );
  assert.equal(
    example.heatIndexFormatted,
    WORKED_EXAMPLE.outputs.heatIndexFormatted,
  );
  assert.equal(example.category, WORKED_EXAMPLE.outputs.category);
  assert.equal(example.categoryLabel, WORKED_EXAMPLE.outputs.categoryLabel);
}

console.log('heat-index calculation.test.ts: ok');
