/**
 * Self-check for roll length formulas.
 * Run: npx tsx --test src/tools/calculators/roll-length/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  approximateTurns,
  calculateInnerMeters,
  calculateLengthMeters,
  calculateOuterMeters,
  calculateThicknessMeters,
  crossSectionAreaM2,
  diameterToMeters,
  lengthToMeters,
  metersToDiameter,
  metersToLength,
  metersToThickness,
  thicknessToMeters,
} from './calculation';
import { validateRollLengthInputs } from './validation';
import { createEmptyInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

const TOL = 1e-4;

// Test 1 — Standard roll length (D=20cm, d=5cm, T=0.2mm → L≈147.262 m)
{
  const D = diameterToMeters(20, 'cm');
  const d = diameterToMeters(5, 'cm');
  const T = thicknessToMeters(0.2, 'mm');
  const L = calculateLengthMeters(D, d, T);
  assert.ok(Math.abs(L - 147.262) < 0.01, `L=${L}`);
}

// Test 2 — Outer diameter (d=5cm, T=0.2mm, L=100m → D≈16.723 cm)
{
  const d = diameterToMeters(5, 'cm');
  const T = thicknessToMeters(0.2, 'mm');
  const L = 100;
  const D = calculateOuterMeters(d, T, L);
  const expected = Math.sqrt(d ** 2 + (4 * L * T) / Math.PI);
  assert.ok(Math.abs(D - expected) < 1e-12);
  const Dcm = metersToDiameter(D, 'cm');
  assert.ok(Math.abs(Dcm - 16.723) < 0.01, `Dcm=${Dcm}`);
}

// Test 3 — Thickness (D=20cm, d=5cm, L=100m → T≈0.294524 mm)
{
  const D = diameterToMeters(20, 'cm');
  const d = diameterToMeters(5, 'cm');
  const T = calculateThicknessMeters(D, d, 100);
  const Tmm = metersToThickness(T, 'mm');
  assert.ok(Math.abs(Tmm - 0.294524) < 0.001, `Tmm=${Tmm}`);
}

// Test 4 — Inner > outer validation
{
  const input = createEmptyInput();
  input.outerDiameter = '10';
  input.innerDiameter = '12';
  input.outerUnit = 'cm';
  input.innerUnit = 'cm';
  const { ok, errors } = validateRollLengthInputs(input);
  assert.equal(ok, false);
  assert.ok(errors.innerDiameter);
}

// Test 5 — Zero thickness
{
  const input = createEmptyInput();
  input.thickness = '0';
  const { ok, errors } = validateRollLengthInputs(input);
  assert.equal(ok, false);
  assert.ok(errors.thickness);
}

// Test 6 — Negative thickness
{
  const input = createEmptyInput();
  input.thickness = '-0.5';
  const { ok, errors } = validateRollLengthInputs(input);
  assert.equal(ok, false);
  assert.ok(errors.thickness);
}

// Test 7 — Unit round-trip m ↔ ft
{
  const m = 12.5;
  const ft = metersToLength(m, 'ft');
  const back = lengthToMeters(ft, 'ft');
  assert.ok(Math.abs(back - m) < 1e-12);
}

// Test 8 — Zero length when D=d
{
  const L = calculateLengthMeters(0.1, 0.1, 0.0002);
  assert.equal(L, 0);
}

// Test 9 — Inverse: L → D reconstructs
{
  const D0 = 0.2;
  const d = 0.05;
  const T = 0.0002;
  const L = calculateLengthMeters(D0, d, T);
  const D1 = calculateOuterMeters(d, T, L);
  assert.ok(Math.abs(D1 - D0) < TOL);
}

// Test 10 — Approximate turns
{
  const N = approximateTurns(0.2, 0.05, 0.0002);
  assert.ok(Math.abs(N - (0.2 - 0.05) / (2 * 0.0002)) < 1e-12);
}

// Bonus — inner diameter formula
{
  const D = 0.2;
  const T = 0.0002;
  const L = calculateLengthMeters(D, 0.05, T);
  const d = calculateInnerMeters(D, T, L);
  assert.ok(Math.abs(d - 0.05) < TOL);
}

{
  const outerM = diameterToMeters(WORKED_EXAMPLE.inputs.outerDiameterCm, 'cm');
  const innerM = diameterToMeters(WORKED_EXAMPLE.inputs.innerDiameterCm, 'cm');
  const thicknessM = thicknessToMeters(WORKED_EXAMPLE.inputs.thicknessMm, 'mm');
  const lengthM = calculateLengthMeters(outerM, innerM, thicknessM);
  const turns = approximateTurns(outerM, innerM, thicknessM);
  const area = crossSectionAreaM2(outerM, innerM);
  assert.ok(Math.abs(outerM - WORKED_EXAMPLE.outputs.outerM) < 1e-6);
  assert.ok(Math.abs(innerM - WORKED_EXAMPLE.outputs.innerM) < 1e-6);
  assert.ok(Math.abs(thicknessM - WORKED_EXAMPLE.outputs.thicknessM) < 1e-6);
  assert.ok(Math.abs(lengthM - WORKED_EXAMPLE.outputs.lengthM) < 1e-6);
  assert.ok(Math.abs(turns - WORKED_EXAMPLE.outputs.approxTurns) < 1e-6);
  assert.ok(Math.abs(area - WORKED_EXAMPLE.outputs.crossSectionAreaM2) < 1e-6);
}

console.log('roll-length calculation.test.ts: ok');
