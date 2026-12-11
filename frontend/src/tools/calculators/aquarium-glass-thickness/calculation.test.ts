/**
 * Aquarium glass thickness fixtures.
 * Run: npx tsx src/tools/calculators/aquarium-glass-thickness/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  calculateAquariumGlass,
  calculateAquariumVolumeM3,
  calculateGlassPanelVolume,
  calculateHydrostaticPressure,
  deflectionFromThickness,
  kgToLb,
  plateCoefficients,
  roundUpStockThickness,
  thicknessFromStress,
} from './calculation';
import { G, M3_PER_US_GAL, toMeters } from './units';
import { evaluateAquariumGlass } from './validation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

function almost(a: number, b: number, eps = 1e-9) {
  assert.ok(Math.abs(a - b) <= eps, `${a} ≉ ${b}`);
}

// Unit conversions
almost(toMeters(100, 'cm'), 1);
almost(toMeters(1, 'in'), 0.0254);
almost(toMeters(1, 'ft'), 0.3048);
almost(toMeters(1000, 'mm'), 1);
almost(kgToLb(1), 1 / 0.45359237);

// Volume: 48×18×24 in
{
  const L = toMeters(48, 'in');
  const W = toMeters(18, 'in');
  const H = toMeters(24, 'in');
  const V = calculateAquariumVolumeM3(L, W, H);
  almost(V, L * W * H);
  almost(V * 1000, V / 0.001); // liters
  const gal = V / M3_PER_US_GAL;
  assert.ok(gal > 89 && gal < 91);
}

// Hydrostatic: 1000 kg/m³ × g × 0.5 m
almost(calculateHydrostaticPressure(1000, 0.5), 1000 * G * 0.5);

// Plate coefficients
{
  const square = plateCoefficients(1);
  almost(square.betaStress, 0.2874, 1e-6);
  const strip = plateCoefficients(5);
  almost(strip.betaStress, 0.75, 1e-6);
}

// Thickness & deflection sanity
{
  const t = thicknessFromStress(0.5, 5000, 0.2874, 3.8, 19.2e6);
  assert.ok(t > 0 && t < 0.05);
  const d = deflectionFromThickness(0.5, 5000 * 3.8, 0.044, t);
  assert.ok(Number.isFinite(d) && d >= 0);
}

almost(roundUpStockThickness(0.0051), 0.006);
almost(roundUpStockThickness(0.006), 0.006);

{
  const gv = calculateGlassPanelVolume(1, 0.5, 0.5, 0.01, 0.012);
  // 2*1*0.5*0.01 + 2*0.5*0.5*0.01 + 1*0.5*0.012
  almost(gv, 0.01 + 0.005 + 0.006);
}

{
  const L = toMeters(48, 'in');
  const W = toMeters(18, 'in');
  const H = toMeters(24, 'in');
  const result = calculateAquariumGlass({
    lengthM: L,
    widthM: W,
    heightM: H,
    waterDepthM: H,
    safetyFactor: 3.8,
    glassType: 'annealed',
    strengthPa: 19.2e6,
    waterDensity: 1000,
    glassDensity: 2500,
    bottomSupport: 'full',
    extraWeightKg: 0,
  });
  assert.ok(result.wallThicknessStockM >= result.panels[0]!.thicknessCalcM - 1e-9);
  assert.ok(result.volumeL > 300);
  almost(result.waterWeightKg, result.volumeM3 * 1000, 1e-6);
  almost(
    result.totalWeightKg,
    result.glassWeightKg + result.waterWeightKg,
    1e-6,
  );
  assert.equal(result.panels.length, 5);
  const bottom = result.panels.find((p) => p.panel === 'bottom')!;
  assert.equal(bottom.status, 'caution'); // full support note
  assert.ok(result.glassWeightKg > 0);
}

{
  const peri = calculateAquariumGlass({
    lengthM: 1.2,
    widthM: 0.45,
    heightM: 0.6,
    waterDepthM: 0.6,
    safetyFactor: 3.8,
    glassType: 'annealed',
    strengthPa: 19.2e6,
    waterDensity: 1000,
    glassDensity: 2500,
    bottomSupport: 'perimeter',
    extraWeightKg: 10,
  });
  const bottom = peri.panels.find((p) => p.panel === 'bottom')!;
  assert.ok(bottom.thicknessCalcM > 0);
  assert.ok(bottom.deflectionM >= 0);
  almost(peri.totalWeightKg, peri.glassWeightKg + peri.waterWeightKg + 10, 1e-6);
}

{
  const tempered = calculateAquariumGlass({
    lengthM: 1.2,
    widthM: 0.45,
    heightM: 0.6,
    waterDepthM: 0.6,
    safetyFactor: 3.8,
    glassType: 'tempered',
    strengthPa: 48e6,
    waterDensity: 1000,
    glassDensity: 2500,
    bottomSupport: 'full',
    extraWeightKg: 0,
  });
  const annealed = calculateAquariumGlass({
    lengthM: 1.2,
    widthM: 0.45,
    heightM: 0.6,
    waterDepthM: 0.6,
    safetyFactor: 3.8,
    glassType: 'annealed',
    strengthPa: 19.2e6,
    waterDensity: 1000,
    glassDensity: 2500,
    bottomSupport: 'full',
    extraWeightKg: 0,
  });
  assert.ok(
    tempered.wallThicknessStockM <= annealed.wallThicknessStockM,
  );
}

{
  const ok = evaluateAquariumGlass(createDefaultInput());
  assert.equal(Object.keys(ok.errors).length, 0);
  assert.ok(ok.result);

  const bad = evaluateAquariumGlass({
    ...createDefaultInput(),
    length: '',
    safetyFactor: '0.5',
  });
  assert.ok(bad.errors.length);
  assert.ok(bad.errors.safetyFactor);
  assert.equal(bad.result, null);
}

{
  const example = calculateAquariumGlass({
    lengthM: toMeters(WORKED_EXAMPLE.inputs.lengthIn, 'in'),
    widthM: toMeters(WORKED_EXAMPLE.inputs.widthIn, 'in'),
    heightM: toMeters(WORKED_EXAMPLE.inputs.heightIn, 'in'),
    waterDepthM: toMeters(WORKED_EXAMPLE.inputs.heightIn, 'in'),
    safetyFactor: WORKED_EXAMPLE.inputs.safetyFactor,
    glassType: WORKED_EXAMPLE.inputs.glassType,
    strengthPa: WORKED_EXAMPLE.inputs.strengthPa,
    waterDensity: WORKED_EXAMPLE.inputs.waterDensity,
    glassDensity: WORKED_EXAMPLE.inputs.glassDensity,
    bottomSupport: WORKED_EXAMPLE.inputs.bottomSupport,
    extraWeightKg: WORKED_EXAMPLE.inputs.extraWeightKg,
  });
  assert.ok(
    Math.abs(example.volumeM3 - WORKED_EXAMPLE.outputs.volumeM3) < 1e-6,
  );
  assert.ok(Math.abs(example.volumeL - WORKED_EXAMPLE.outputs.volumeL) < 1e-6);
  assert.equal(
    example.wallThicknessStockM,
    WORKED_EXAMPLE.outputs.wallThicknessStockM,
  );
  assert.ok(
    Math.abs(
      example.panels[0]!.thicknessCalcM -
        WORKED_EXAMPLE.outputs.wallThicknessCalcM,
    ) < 1e-6,
  );
  assert.ok(
    Math.abs(example.glassWeightKg - WORKED_EXAMPLE.outputs.glassWeightKg) <
      1e-6,
  );
  assert.ok(
    Math.abs(example.waterWeightKg - WORKED_EXAMPLE.outputs.waterWeightKg) <
      1e-6,
  );
  assert.ok(
    Math.abs(example.totalWeightKg - WORKED_EXAMPLE.outputs.totalWeightKg) <
      1e-6,
  );
}

console.log('aquarium-glass-thickness calculation.test.ts: ok');
