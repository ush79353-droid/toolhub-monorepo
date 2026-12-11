import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateBulbSpacing } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('bulb-spacing', () => {
  it('1×1 m bed, 0 border, 50 cm square → 3×3 = 9 plants', () => {
    const r = calculateBulbSpacing({
      grid: 'rectangular',
      lengthM: 1,
      widthM: 1,
      borderM: 0,
      plantSpacingCm: 50,
      rowSpacingCm: 50,
    });
    assert.equal(r.plantsPerRow, 3);
    assert.equal(r.rows, 3);
    assert.equal(r.plantCount, 9);
  });

  it('Allium default 10.16 cm on 1×1 m, 0 border → floor(1/0.1016)+1 squared', () => {
    const r = calculateBulbSpacing({
      grid: 'rectangular',
      lengthM: 1,
      widthM: 1,
      borderM: 0,
      plantSpacingCm: 10.16,
      rowSpacingCm: 10.16,
    });
    const n = Math.floor(1 / 0.1016) + 1;
    assert.equal(r.plantCount, n * n);
  });

  it('triangular uses √3/2 row spacing', () => {
    const r = calculateBulbSpacing({
      grid: 'triangular',
      lengthM: 2,
      widthM: 2,
      borderM: 0,
      plantSpacingCm: 50,
    });
    assert.ok(Math.abs(r.rowSpacingM - (0.5 * Math.sqrt(3)) / 2) < 1e-5);
    assert.ok(r.plantCount > 0);
  });

  it('worked example matches engine', () => {
    const r = calculateBulbSpacing({ ...WORKED_EXAMPLE.inputs });
    assert.equal(r.areaM2, WORKED_EXAMPLE.outputs.areaM2);
    assert.equal(r.usableLengthM, WORKED_EXAMPLE.outputs.usableLengthM);
    assert.equal(r.usableWidthM, WORKED_EXAMPLE.outputs.usableWidthM);
    assert.ok(Math.abs(r.plantSpacingM - WORKED_EXAMPLE.outputs.plantSpacingM) < 1e-6);
    assert.ok(Math.abs(r.rowSpacingM - WORKED_EXAMPLE.outputs.rowSpacingM) < 1e-6);
    assert.equal(r.plantsPerRow, WORKED_EXAMPLE.outputs.plantsPerRow);
    assert.equal(r.rows, WORKED_EXAMPLE.outputs.rows);
    assert.equal(r.plantCount, WORKED_EXAMPLE.outputs.plantCount);
    assert.equal(r.interpretation, WORKED_EXAMPLE.outputs.interpretation);
  });
});
