import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateCholesterolRatio,
  cholToMgDl,
  formatRatio,
  trigToMgDl,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('Cholesterol ratios', () => {
  it('FAQ fixture: TC 274 / HDL 61 → 4.49', () => {
    const result = calculateCholesterolRatio({
      totalCholesterol: 274,
      hdl: 61,
      ldl: 180,
      triglycerides: 150,
      unit: 'mg/dL',
      showTgHdlInMmol: false,
    });
    assert.ok(result);
    assert.equal(formatRatio(274 / 61), '4.49');
    assert.equal(result!.formattedTcHdl, '4.49');
    assert.equal(result!.formattedLdlHdl, formatRatio(180 / 61));
    assert.equal(result!.formattedTgHdl, formatRatio(150 / 61));
    assert.equal(result!.tgHdlConvention, 'mg/dL');
  });

  it('mmol/L checkbox changes TG/HDL via 88.57 and 38.67', () => {
    const mg = calculateCholesterolRatio({
      totalCholesterol: 200,
      hdl: 50,
      ldl: 120,
      triglycerides: 150,
      unit: 'mg/dL',
      showTgHdlInMmol: false,
    });
    const mmol = calculateCholesterolRatio({
      totalCholesterol: 200,
      hdl: 50,
      ldl: 120,
      triglycerides: 150,
      unit: 'mg/dL',
      showTgHdlInMmol: true,
    });
    assert.ok(mg && mmol);
    assert.equal(mg!.tgHdl, 150 / 50);
    const expected = 150 / 88.57 / (50 / 38.67);
    assert.ok(Math.abs(mmol!.tgHdl - expected) < 1e-9);
    assert.equal(mmol!.tgHdlConvention, 'mmol/L');
    // TC/HDL and LDL/HDL unchanged
    assert.equal(mmol!.tcHdl, mg!.tcHdl);
    assert.equal(mmol!.ldlHdl, mg!.ldlHdl);
  });

  it('shared mmol/L entry converts with correct factors', () => {
    assert.ok(Math.abs(cholToMgDl(5, 'mmol/L') - 5 * 38.67) < 1e-9);
    assert.ok(Math.abs(trigToMgDl(1.7, 'mmol/L') - 1.7 * 88.57) < 1e-9);
    const result = calculateCholesterolRatio({
      totalCholesterol: 5,
      hdl: 1.3,
      ldl: 3,
      triglycerides: 1.7,
      unit: 'mmol/L',
      showTgHdlInMmol: false,
    });
    assert.ok(result);
    assert.equal(result!.tgHdlConvention, 'mmol/L');
    assert.ok(Math.abs(result!.tcHdl - 5 / 1.3) < 1e-9);
  });

  it('rejects non-positive HDL', () => {
    assert.equal(
      calculateCholesterolRatio({
        totalCholesterol: 200,
        hdl: 0,
        ldl: 100,
        triglycerides: 150,
        unit: 'mg/dL',
        showTgHdlInMmol: false,
      }),
      null,
    );
  });
});

{
  const result = calculateCholesterolRatio(WORKED_EXAMPLE.inputs);
  assert.ok(result);
  assert.ok(Math.abs(result.tcHdl - WORKED_EXAMPLE.outputs.tcHdl) < 1e-6);
  assert.ok(Math.abs(result.tgHdl - WORKED_EXAMPLE.outputs.tgHdl) < 1e-6);
  assert.ok(Math.abs(result.ldlHdl - WORKED_EXAMPLE.outputs.ldlHdl) < 1e-6);
  assert.equal(result.formattedTcHdl, WORKED_EXAMPLE.outputs.formattedTcHdl);
  assert.equal(result.formattedTgHdl, WORKED_EXAMPLE.outputs.formattedTgHdl);
  assert.equal(result.formattedLdlHdl, WORKED_EXAMPLE.outputs.formattedLdlHdl);
  assert.equal(result.tcHdlBand, WORKED_EXAMPLE.outputs.tcHdlBand);
  assert.equal(result.tgHdlBand, WORKED_EXAMPLE.outputs.tgHdlBand);
  assert.equal(result.ldlHdlBand, WORKED_EXAMPLE.outputs.ldlHdlBand);
  assert.equal(result.tgHdlConvention, WORKED_EXAMPLE.outputs.tgHdlConvention);
}
