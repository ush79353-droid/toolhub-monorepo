import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculatePlywood } from './calculation';
import { validatePlywoodInput } from './validation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('plywood', () => {
  it('ceil sheets for 8×3 m with 130×20 cm sheets and 10% waste', () => {
    // Independent: sheet=1.3×0.2=0.26 m²; need=24×1.1=26.4; 26.4/0.26=101.538… → 102
    const r = calculatePlywood({
      areaM2: 24,
      sheetLengthCm: 130,
      sheetWidthCm: 20,
      wastePercent: 10,
      pricePerM2: 10,
    });
    assert.equal(r.sheetAreaM2, 0.26);
    assert.equal(r.sheets, 102);
    assert.equal(r.purchasedAreaM2, 26.52);
    assert.equal(r.costWholeSheets, 265.2);
    assert.equal(r.costAreaBased, 264);
  });

  it('uses ceil on Omni-style 4×8 ft sheet area in metres', () => {
    // 120 in × 48 in = 3.048×1.2192 = 3.7161216 m²; 24×1.1/that → ceil 8
    const sheetL = 120 * 2.54; // cm
    const sheetW = 48 * 2.54;
    const sheetArea = (sheetL / 100) * (sheetW / 100);
    const exact = (24 * 1.1) / sheetArea;
    const r = calculatePlywood({
      areaM2: 24,
      sheetLengthCm: sheetL,
      sheetWidthCm: sheetW,
      wastePercent: 10,
      pricePerM2: null,
    });
    assert.ok(exact > 7 && exact < 8);
    assert.equal(r.sheets, 8);
  });

  it('derives area from length×width and rejects negative waste', () => {
    const ok = validatePlywoodInput({
      ...createDefaultInput(),
      lengthM: '8',
      widthM: '3',
    });
    assert.equal(ok.isValid, true);
    assert.equal(ok.result?.sheets, 102);

    const bad = validatePlywoodInput({
      ...createDefaultInput(),
      areaM2: '10',
      wastePercent: '-1',
    });
    assert.equal(bad.isValid, false);
    assert.ok(bad.errors.wastePercent);
  });
});

{
  const example = calculatePlywood({ ...WORKED_EXAMPLE.inputs });
  assert.equal(example.sheetAreaM2, WORKED_EXAMPLE.outputs.sheetAreaM2);
  assert.equal(example.sheets, WORKED_EXAMPLE.outputs.sheets);
  assert.equal(example.purchasedAreaM2, WORKED_EXAMPLE.outputs.purchasedAreaM2);
  assert.equal(example.costWholeSheets, WORKED_EXAMPLE.outputs.costWholeSheets);
  assert.equal(example.costAreaBased, WORKED_EXAMPLE.outputs.costAreaBased);
}
