import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculatePlantSpacing,
  densityForGrid,
  spacingFromDensity,
} from './calculation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('plant spacing', () => {
  it('FAQ: 3×2 m square, 50 cm spacing → 35 plants', () => {
    const r = calculatePlantSpacing({
      ...createDefaultInput(),
      lengthM: '3',
      widthM: '2',
      borderCm: '0',
      plantSpacingCm: '50',
      gardenGrid: 'square',
    });
    assert.equal(r.totalPlants, 35);
    assert.equal(r.rows, 5);
    assert.equal(r.plantsPerRow, 7);
    assert.equal(r.areaM2, 6);
  });

  it('Omni plants screenshot: 4×4 ft, 12 in spacing, 6 in margin → 16 plants', () => {
    // 4 ft = 1.2192 m; 12 in = 30.48 cm; 6 in = 15.24 cm
    const r = calculatePlantSpacing({
      ...createDefaultInput(),
      lengthM: String(4 * 0.3048),
      widthM: String(4 * 0.3048),
      borderCm: String(6 * 2.54),
      plantSpacingCm: String(12 * 2.54),
      gardenGrid: 'square',
    });
    assert.equal(r.totalPlants, 16);
    assert.equal(r.rows, 4);
    assert.equal(r.plantsPerRow, 4);
    // Area is L×W in m² (≈16 ft²); allow float noise from ft→m conversion.
    assert.ok(Math.abs(r.areaM2 - 4 * 0.3048 * (4 * 0.3048)) < 1e-6);
  });

  it('Omni orchard triangular example → 7059 plants', () => {
    const r = calculatePlantSpacing({
      ...createDefaultInput(),
      lengthM: '320',
      widthM: '240',
      borderCm: '200',
      plantSpacingCm: '350',
      gardenGrid: 'triangular',
    });
    assert.equal(r.totalPlants, 7059);
    assert.ok(r.triangleRowSpacingM !== null);
    assert.ok(Math.abs(r.triangleRowSpacingM! - 3.031) < 0.001);
  });

  it('hedgerow how-many uses Omni round formula', () => {
    const r = calculatePlantSpacing({
      ...createDefaultInput(),
      plantingType: 'hedgerow',
      hedgeQuestion: 'howMany',
      hedgeRows: '3',
      hedgeLengthM: '10',
      hedgeSpacingCm: '33',
    });
    // round(3 * (10 / 0.33)) = round(90.909…) = 91
    assert.equal(r.totalPlants, 91);
  });

  it('density ↔ spacing round-trip for square', () => {
    const s = 0.5;
    const d = densityForGrid('square', s);
    assert.ok(Math.abs(d - 4) < 1e-12);
    assert.ok(Math.abs(spacingFromDensity('square', d) - s) < 1e-12);
  });

  it('rejects oversized border', () => {
    assert.throws(() =>
      calculatePlantSpacing({
        ...createDefaultInput(),
        lengthM: '1',
        widthM: '1',
        borderCm: '60',
        plantSpacingCm: '20',
      }),
    );
  });
});

{
  const example = calculatePlantSpacing({ ...WORKED_EXAMPLE.inputs });
  assert.equal(example.areaM2, WORKED_EXAMPLE.outputs.areaM2);
  assert.equal(example.densityPerM2, WORKED_EXAMPLE.outputs.densityPerM2);
  assert.equal(example.rows, WORKED_EXAMPLE.outputs.rows);
  assert.equal(example.plantsPerRow, WORKED_EXAMPLE.outputs.plantsPerRow);
  assert.equal(example.evenRowPlants, WORKED_EXAMPLE.outputs.evenRowPlants);
  assert.equal(example.totalPlants, WORKED_EXAMPLE.outputs.totalPlants);
  assert.equal(
    example.triangleRowSpacingM,
    WORKED_EXAMPLE.outputs.triangleRowSpacingM,
  );
  assert.equal(example.plantingCost, WORKED_EXAMPLE.outputs.plantingCost);
}
