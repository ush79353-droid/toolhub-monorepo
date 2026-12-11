import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateCarpet,
  regularHexagonArea,
  regularPentagonArea,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('Carpet calculator', () => {
  it('rectangle 4×3 m at 500 PKR/m² → 12 m² / 6000', () => {
    const result = calculateCarpet({
      shape: 'rectangle',
      lengthM: 4,
      widthM: 3,
      pricePerArea: 500,
      priceAreaUnit: 'm2',
      displayAreaUnit: 'm2',
    });
    assert.equal(result.areaM2, 12);
    assert.equal(result.cost, 6000);
  });

  it('circle radius 2 m → 4π m²', () => {
    const result = calculateCarpet({
      shape: 'circle',
      radiusM: 2,
      pricePerArea: 100,
      priceAreaUnit: 'm2',
      displayAreaUnit: 'm2',
    });
    assert.ok(Math.abs(result.areaM2 - 4 * Math.PI) < 0.001);
    assert.equal(result.cost, Math.round(4 * Math.PI * 100 * 100) / 100);
  });

  it('ellipse semi-axes 2×1 → 2π m²', () => {
    const result = calculateCarpet({
      shape: 'ellipse',
      axisAM: 2,
      axisBM: 1,
      pricePerArea: 50,
      priceAreaUnit: 'm2',
      displayAreaUnit: 'm2',
    });
    assert.ok(Math.abs(result.areaM2 - 2 * Math.PI) < 0.001);
  });

  it('pentagon and hexagon match closed-form areas', () => {
    assert.ok(Math.abs(regularPentagonArea(1) - 1.720477) < 0.001);
    assert.ok(Math.abs(regularHexagonArea(1) - 2.598076) < 0.001);
  });

  it('worked example lock', () => {
    const result = calculateCarpet({ ...WORKED_EXAMPLE.inputs });
    assert.equal(result.areaM2, WORKED_EXAMPLE.outputs.areaM2);
    assert.equal(result.areaDisplay, WORKED_EXAMPLE.outputs.areaDisplay);
    assert.equal(result.areaUnit, WORKED_EXAMPLE.outputs.areaUnit);
    assert.equal(result.pricePerM2, WORKED_EXAMPLE.outputs.pricePerM2);
    assert.equal(result.cost, WORKED_EXAMPLE.outputs.cost);
    assert.equal(result.interpretation, WORKED_EXAMPLE.outputs.interpretation);
  });
});
