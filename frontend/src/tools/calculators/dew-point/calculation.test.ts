import assert from 'node:assert/strict';
import {
  calculateAirTemperatureC,
  calculateDewPointC,
  calculateRelativeHumidityPercent,
  detectSolveTarget,
  solveDewPointTrio,
} from './calculation';
import { createDefaultInput } from './types';
import { evaluateDewPoint } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

const TOL = 0.15;

// TEST 1 — dew point from 20°C / 65%
{
  const td = calculateDewPointC(20, 65);
  assert.ok(Math.abs(td - 13.2) < TOL, `td=${td}`);
}

// TEST 2 — RH from T + Td
{
  const td = calculateDewPointC(20, 65);
  const rh = calculateRelativeHumidityPercent(20, td);
  assert.ok(Math.abs(rh - 65) < TOL, `rh=${rh}`);
}

// TEST 3 — air temperature from RH + Td
{
  const td = calculateDewPointC(20, 65);
  const t = calculateAirTemperatureC(65, td);
  assert.ok(Math.abs(t - 20) < TOL, `t=${t}`);
}

// Round trip via solveDewPointTrio
{
  const forward = solveDewPointTrio({
    airTemp: 20,
    airUnit: 'C',
    humidity: 65,
    dewPoint: null,
    dewUnit: 'C',
  });
  assert.equal(forward.target, 'dew-point');
  assert.ok(Math.abs(forward.dewPointC - 13.2) < TOL);

  const rhMode = solveDewPointTrio({
    airTemp: 20,
    airUnit: 'C',
    humidity: null,
    dewPoint: forward.dewPointC,
    dewUnit: 'C',
  });
  assert.equal(rhMode.target, 'humidity');
  assert.ok(Math.abs(rhMode.humidity - 65) < TOL);

  const tMode = solveDewPointTrio({
    airTemp: null,
    airUnit: 'C',
    humidity: 65,
    dewPoint: forward.dewPointC,
    dewUnit: 'C',
  });
  assert.equal(tMode.target, 'air-temp');
  assert.ok(Math.abs(tMode.airTempC - 20) < TOL);
}

// 100% RH → Td ≈ T
{
  const td = calculateDewPointC(15, 100);
  assert.ok(Math.abs(td - 15) < 0.05);
}

// Equal T and Td → ~100% RH
{
  const rh = calculateRelativeHumidityPercent(10, 10);
  assert.ok(Math.abs(rh - 100) < 0.5);
}

// Invalid: dew > air
assert.throws(() => calculateRelativeHumidityPercent(10, 12));

// RH = 0 rejected for dew point
assert.throws(() => calculateDewPointC(20, 0));

// Detection
assert.equal(
  detectSolveTarget({ air: true, humidity: true, dew: false }).ok &&
    (detectSolveTarget({ air: true, humidity: true, dew: false }) as { target: string })
      .target,
  'dew-point',
);
assert.equal(detectSolveTarget({ air: true, humidity: true, dew: true }).ok, false);
assert.equal(detectSolveTarget({ air: true, humidity: false, dew: false }).ok, false);

// Validation defaults
{
  const evaled = evaluateDewPoint(createDefaultInput());
  assert.equal(evaled.incomplete, false);
  assert.ok(evaled.result);
  assert.equal(evaled.result!.target, 'dew-point');
  assert.ok(Math.abs(evaled.result!.dewPointC - 13.2) < TOL);
}

{
  const three = evaluateDewPoint({
    airTemp: '20',
    airUnit: 'C',
    humidity: '65',
    dewPoint: '13',
    dewUnit: 'C',
  });
  assert.ok(three.errors.form);
}

// Fahrenheit path
{
  const r = solveDewPointTrio({
    airTemp: 68,
    airUnit: 'F',
    humidity: 65,
    dewPoint: null,
    dewUnit: 'F',
  });
  assert.equal(r.target, 'dew-point');
  assert.equal(r.dewUnit, 'F');
  // 20°C ≈ 68°F → Td ≈ 13.2°C ≈ 55.8°F
  assert.ok(Math.abs(r.dewPointDisplay - 55.8) < 0.5);
}

{
  const worked = solveDewPointTrio({ ...WORKED_EXAMPLE.inputs });
  assert.equal(worked.target, WORKED_EXAMPLE.outputs.target);
  assert.equal(worked.airTempC, WORKED_EXAMPLE.outputs.airTempC);
  assert.equal(worked.humidity, WORKED_EXAMPLE.outputs.humidity);
  assert.ok(Math.abs(worked.dewPointC - WORKED_EXAMPLE.outputs.dewPointC) < 1e-6);
  assert.ok(Math.abs(worked.dewPointDisplay - WORKED_EXAMPLE.outputs.dewPointDisplay) < 1e-6);
  assert.equal(worked.primaryFormatted, WORKED_EXAMPLE.outputs.primaryFormatted);
  assert.equal(worked.summaryText, WORKED_EXAMPLE.outputs.summaryText);
  assert.equal(worked.explanation, WORKED_EXAMPLE.outputs.explanation);
}

console.log('dew-point calculation.test.ts: ok');
