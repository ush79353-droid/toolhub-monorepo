import assert from 'node:assert/strict';
import {
  calculateBoxesRequired,
  calculateEffectiveTileDimensions,
  calculateMaterialCost,
  calculateTileRequirements,
  convertAreaToSquareMeters,
  convertLengthToMillimeters,
} from './calculation';
import { evaluateTile } from './validation';
import { createBlankInput, createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

function nearly(a: number, b: number, eps = 1e-9) {
  assert.ok(Math.abs(a - b) <= eps, `${a} ≈ ${b}`);
}

// TEST 1 — basic square tiles, 0% wastage
{
  const r = calculateTileRequirements({
    tileLength: 12,
    tileLengthUnit: 'cm',
    tileWidth: 12,
    tileWidthUnit: 'cm',
    areaMode: 'dimensions',
    surfaceLength: 20,
    surfaceLengthUnit: 'm',
    surfaceWidth: 15,
    surfaceWidthUnit: 'm',
    gap: 0.25,
    gapUnit: 'cm',
    wastagePercent: 0,
    tilesPerBox: null,
    price: null,
    priceMethod: 'per-tile',
    currency: 'USD',
    layoutPattern: 'straight',
    includeLayout: false,
  });
  nearly(r.surfaceAreaM2, 300);
  nearly(r.effectiveLengthMm, 122.5);
  nearly(r.effectiveWidthMm, 122.5);
  nearly(r.effectiveAreaM2, 0.01500625);
  assert.equal(r.baseTiles, 19992);
  assert.equal(r.finalTiles, 19992);
}

// TEST 2 — rectangular + 10% wastage
{
  const r = calculateTileRequirements({
    tileLength: 60,
    tileLengthUnit: 'cm',
    tileWidth: 30,
    tileWidthUnit: 'cm',
    areaMode: 'dimensions',
    surfaceLength: 6,
    surfaceLengthUnit: 'm',
    surfaceWidth: 4,
    surfaceWidthUnit: 'm',
    gap: 0.5,
    gapUnit: 'cm',
    wastagePercent: 10,
    tilesPerBox: null,
    price: null,
    priceMethod: 'per-tile',
    currency: 'USD',
    layoutPattern: 'straight',
    includeLayout: false,
  });
  // Effective 60.5 × 30.5 cm = 0.605 × 0.305 = 0.184525 m²
  nearly(r.effectiveAreaM2, 0.184525);
  nearly(r.surfaceAreaM2, 24);
  // ceil(24/0.184525) = ceil(130.065...) = 131
  assert.equal(r.baseTiles, 131);
  // ceil(131 * 1.1) = ceil(144.1) = 145
  assert.equal(r.finalTiles, 145);
}

// TEST 3 — total area mode
{
  const r = calculateTileRequirements({
    tileLength: 30,
    tileLengthUnit: 'cm',
    tileWidth: 30,
    tileWidthUnit: 'cm',
    areaMode: 'total-area',
    totalArea: 50,
    totalAreaUnit: 'm2',
    gap: 0,
    gapUnit: 'cm',
    wastagePercent: 10,
    tilesPerBox: null,
    price: null,
    priceMethod: 'per-tile',
    currency: 'USD',
    layoutPattern: 'straight',
    includeLayout: false,
  });
  nearly(r.effectiveAreaM2, 0.09);
  assert.equal(r.baseTiles, 556);
  assert.equal(r.finalTiles, 612);
}

// TEST 4 — boxes
{
  const b = calculateBoxesRequired(612, 12);
  assert.equal(b.boxesRequired, 51);
  assert.equal(b.purchasedTiles, 612);
  assert.equal(b.extraTiles, 0);
}

// TEST 5 — cost per tile
{
  const cost = calculateMaterialCost({
    method: 'per-tile',
    unitPrice: 2,
    finalTiles: 612,
    boxesRequired: 51,
    surfaceAreaM2: 50,
    surfaceAreaFt2: 538.195,
  });
  nearly(cost, 1224);
}

// TEST 6 — negative gap
{
  const e = calculateEffectiveTileDimensions(300, 300, -5);
  nearly(e.effectiveLengthMm, 295);
  nearly(e.effectiveWidthMm, 295);

  const r = calculateTileRequirements({
    tileLength: 30,
    tileLengthUnit: 'cm',
    tileWidth: 30,
    tileWidthUnit: 'cm',
    areaMode: 'total-area',
    totalArea: 10,
    totalAreaUnit: 'm2',
    gap: -0.5,
    gapUnit: 'cm',
    wastagePercent: 0,
    tilesPerBox: null,
    price: null,
    priceMethod: 'per-tile',
    currency: 'USD',
    layoutPattern: 'straight',
    includeLayout: false,
  });
  nearly(r.effectiveLengthMm, 295);
  nearly(r.effectiveWidthMm, 295);
}

// Unit conversions
{
  nearly(convertLengthToMillimeters(1, 'cm'), 10);
  nearly(convertLengthToMillimeters(1, 'm'), 1000);
  nearly(convertLengthToMillimeters(1, 'in'), 25.4);
  nearly(convertAreaToSquareMeters(1, 'ft2'), 0.09290304);
}

// Default evaluates with 10% wastage
{
  const e = evaluateTile(createDefaultInput());
  assert.ok(e.result);
  assert.equal(e.result!.baseTiles, 19992);
  assert.equal(e.result!.finalTiles, Math.ceil(19992 * 1.1));
}

// Validation
{
  assert.equal(evaluateTile(createBlankInput()).result, null);
  const bad = evaluateTile({
    ...createDefaultInput(),
    tileLength: '0',
  });
  assert.ok(bad.errors.tileLength || bad.errors.form);
}

// Too much overlap rejected
{
  const e = evaluateTile({
    ...createDefaultInput(),
    tileLength: '10',
    tileWidth: '10',
    gap: '-15',
    gapUnit: 'cm',
  });
  assert.equal(e.result, null);
  assert.ok(e.errors.form);
}

{
  const r = calculateTileRequirements({ ...WORKED_EXAMPLE.inputs });
  nearly(r.surfaceAreaM2, WORKED_EXAMPLE.outputs.surfaceAreaM2);
  nearly(r.effectiveLengthMm, WORKED_EXAMPLE.outputs.effectiveLengthMm);
  nearly(r.effectiveWidthMm, WORKED_EXAMPLE.outputs.effectiveWidthMm);
  nearly(r.effectiveAreaM2, WORKED_EXAMPLE.outputs.effectiveAreaM2);
  assert.equal(r.baseTiles, WORKED_EXAMPLE.outputs.baseTiles);
  assert.equal(r.finalTiles, WORKED_EXAMPLE.outputs.finalTiles);
  assert.equal(r.summaryText, WORKED_EXAMPLE.outputs.summaryText);
}

console.log('tile calculation.test.ts: ok');
