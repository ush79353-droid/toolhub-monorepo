/**
 * Self-check for paper thickness.
 * Run: npx tsx --test src/tools/calculators/paper-thickness/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  MM_PER_INCH,
  calculateReamStack,
  calculateSheetCount,
  calculateSheetThickness,
  calculateStackThickness,
  caliperToMm,
  computePaperThickness,
  estimateThicknessFromGsm,
  mmToSheetEquivalents,
  stackToMm,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluatePaperThickness, validatePaperThicknessInputs } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function nearly(a: number, b: number, eps = 1e-9): void {
  assert.ok(Math.abs(a - b) <= eps, `${a} ≉ ${b}`);
}

// Test 1 — 50 mm / 500 = 0.1 mm
nearly(calculateSheetThickness(50, 500), 0.1);
{
  const { result } = evaluatePaperThickness(createEmptyInput());
  assert.ok(result);
  nearly(result!.sheetMm!, 0.1);
  nearly(result!.equivalents!.µm, 100);
}

// Test 2 — 250 × 0.12 = 30 mm
nearly(calculateStackThickness(0.12, 250), 30);

// Test 3 — 75 / 0.1 = 750
nearly(calculateSheetCount(75, 0.1), 750);

// Test 4 — 0.1 mm = 100 µm
nearly(mmToSheetEquivalents(0.1).µm, 100);

// Test 5 — 4 pt = 0.1016 mm
nearly(caliperToMm(4, 'pt'), 0.1016);

// Test 6 — 0.2 mm ≈ 7.874 pt
nearly(mmToSheetEquivalents(0.2).pt, 0.2 / 0.0254, 1e-6);

// Test 7 — ream 2×500×0.1 = 100 mm
{
  const r = calculateReamStack(2, 500, 0.1);
  assert.equal(r.totalSheets, 1000);
  nearly(r.stackMm, 100);
}

// Test 8 — GSM 80 @ 0.8 = 0.1
nearly(estimateThicknessFromGsm(80, 0.8), 0.1);

// Test 9 — negative sheets
{
  const input = createEmptyInput();
  input.sheets = '-10';
  assert.equal(validatePaperThicknessInputs(input).ok, false);
}

// Test 10 — zero thickness
{
  const input = createEmptyInput();
  input.mode = 'stackThickness';
  input.sheetValue = '0';
  assert.equal(validatePaperThicknessInputs(input).ok, false);
}

// Test 11 — fractional sheets
{
  const input = createEmptyInput();
  input.sheets = '250.5';
  assert.equal(validatePaperThicknessInputs(input).ok, false);
}

// Test 13 — 1 inch = 25.4 mm
nearly(stackToMm(1, 'in'), MM_PER_INCH);

{
  const example = computePaperThickness({
    mode: WORKED_EXAMPLE.inputs.mode,
    stackMm: WORKED_EXAMPLE.inputs.stackMm,
    sheets: WORKED_EXAMPLE.inputs.sheets,
  });
  assert.ok(Math.abs(example.sheetMm! - WORKED_EXAMPLE.outputs.sheetMm) < 1e-6);
  assert.ok(Math.abs(example.caliperPt! - WORKED_EXAMPLE.outputs.caliperPt) < 1e-6);
  assert.equal(example.explanation, WORKED_EXAMPLE.outputs.explanation);
}

console.log('paper-thickness calculation.test.ts: ok');
