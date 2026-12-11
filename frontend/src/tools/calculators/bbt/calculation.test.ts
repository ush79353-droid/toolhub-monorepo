/**
 * BBT Calculator — assert-based engine check (no test framework).
 * Run: npx tsx src/tools/calculators/bbt/calculation.test.ts
 */
import assert from 'node:assert/strict';
import {
  calculateBbtAdjustment,
  celsiusDeltaToFahrenheit,
  celsiusToFahrenheit,
  fahrenheitToCelsius,
  formatDeltaTemperature,
  signedTimeDifferenceMinutes,
  temperatureDifferenceCelsius,
  K_CELSIUS_PER_HOUR,
  MAX_CORRECTION_ABS_MINUTES,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

function check(cond: unknown, msg: string): asserts cond {
  if (!cond) throw new Error(msg);
}

function approx(a: number, b: number, eps = 1e-9): boolean {
  return Math.abs(a - b) <= eps;
}

// Omni / hexacalculator fixture: 6:30 usual, 7:00 actual, 36.60 °C → 36.55
{
  const r = calculateBbtAdjustment({
    usualHours: 6,
    usualMinutes: 30,
    actualHours: 7,
    actualMinutes: 0,
    measuredTemperature: 36.6,
    temperatureUnit: 'celsius',
  });
  check(r.timeDifferenceMinutes === -30, 'time diff −30 min');
  check(approx(r.temperatureDifferenceCelsius!, -0.05), 'ΔT −0.05 °C');
  check(approx(r.adjustedCelsius, 36.55), 'adjusted 36.55 °C');
  check(r.correctionApplied, 'correction applied');
}

// Earlier by 1 hour → +0.1 °C
{
  const r = calculateBbtAdjustment({
    usualHours: 7,
    usualMinutes: 0,
    actualHours: 6,
    actualMinutes: 0,
    measuredTemperature: 36.5,
    temperatureUnit: 'celsius',
  });
  check(r.timeDifferenceMinutes === 60, 'time +60');
  check(approx(r.temperatureDifferenceCelsius!, K_CELSIUS_PER_HOUR), '+0.1');
  check(approx(r.adjustedCelsius, 36.6), 'adjusted 36.6');
}

// Overnight wrap: usual 06:00, actual 23:00 → usual is 7h after actual → +420 min
{
  const d = signedTimeDifferenceMinutes(6 * 60, 23 * 60);
  check(d === 7 * 60, `overnight wrap got ${d}`);
}

// Outside ±6h window: no temp correction
{
  const r = calculateBbtAdjustment({
    usualHours: 6,
    usualMinutes: 0,
    actualHours: 14,
    actualMinutes: 0,
    measuredTemperature: 36.7,
    temperatureUnit: 'celsius',
  });
  check(
    Math.abs(r.timeDifferenceMinutes) > MAX_CORRECTION_ABS_MINUTES ||
      Math.abs(r.timeDifferenceMinutes) === 8 * 60,
    '8h gap',
  );
  check(!r.correctionApplied, 'no correction');
  check(r.temperatureDifferenceCelsius == null, 'no ΔT');
  check(approx(r.adjustedCelsius, 36.7), 'adjusted = measured');
}

// °F absolute offset vs difference scale
{
  check(approx(celsiusToFahrenheit(0), 32), '0°C = 32°F');
  check(approx(fahrenheitToCelsius(32), 0), '32°F = 0°C');
  check(approx(celsiusDeltaToFahrenheit(0.05), 0.09), 'Δ0.05°C = 0.09°F');
  check(
    formatDeltaTemperature(0.05, 'fahrenheit') === '+0.09 °F',
    'delta format',
  );
  const r = calculateBbtAdjustment({
    usualHours: 6,
    usualMinutes: 30,
    actualHours: 7,
    actualMinutes: 0,
    measuredTemperature: celsiusToFahrenheit(36.6),
    temperatureUnit: 'fahrenheit',
  });
  check(approx(r.adjustedCelsius, 36.55, 1e-6), 'F path adjusted °C');
  check(r.formattedTemperatureDifference.includes('°F'), 'Δ in °F');
  check(!r.formattedTemperatureDifference.includes('+32'), 'no offset in Δ');
}

// Same time → zero delta
{
  check(temperatureDifferenceCelsius(0) === 0, 'zero delta');
}

{
  const worked = calculateBbtAdjustment({
    usualHours: WORKED_EXAMPLE.inputs.usualHours,
    usualMinutes: WORKED_EXAMPLE.inputs.usualMinutes,
    actualHours: WORKED_EXAMPLE.inputs.actualHours,
    actualMinutes: WORKED_EXAMPLE.inputs.actualMinutes,
    measuredTemperature: WORKED_EXAMPLE.inputs.measuredTemperature,
    temperatureUnit: WORKED_EXAMPLE.inputs.temperatureUnit,
  });
  assert.equal(
    worked.timeDifferenceMinutes,
    WORKED_EXAMPLE.outputs.timeDifferenceMinutes,
  );
  assert.ok(
    Math.abs(
      (worked.temperatureDifferenceCelsius ?? NaN) -
        WORKED_EXAMPLE.outputs.temperatureDifferenceCelsius,
    ) < 1e-6,
  );
  assert.ok(
    Math.abs(worked.adjustedCelsius - WORKED_EXAMPLE.outputs.adjustedCelsius) <
      1e-6,
  );
  assert.equal(
    worked.formattedAdjusted,
    WORKED_EXAMPLE.outputs.formattedAdjusted,
  );
  assert.equal(
    worked.formattedMeasured,
    WORKED_EXAMPLE.outputs.formattedMeasured,
  );
}

console.log('bbt calculation.test.ts: ok');
