import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateBaseCost,
  calculateFilamentCrossSection,
  calculateFilamentVolume,
  calculateFilamentWeightGrams,
  calculateFilamentWeightKgFromGeometry,
  calculateFinalPrice,
  calculateLaborCost,
  calculateMaterialCost,
  calculatePrintingTimeHours,
} from './calculation';
import { evaluatePrintingCost } from './validation';
import { createEmptyInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('filament geometry (ABS fixture)', () => {
  it('1.75 mm × 100 cm @ 1.05 ≈ 2.52555 g', () => {
    const A = calculateFilamentCrossSection(1.75);
    assert.ok(Math.abs(A - 0.024052818) < 1e-6);
    const V = calculateFilamentVolume(A, 100);
    assert.ok(Math.abs(V - 2.4052818) < 1e-5);
    const g = calculateFilamentWeightGrams(V, 1.05);
    assert.ok(Math.abs(g - 2.5255459) < 1e-4);

    const geo = calculateFilamentWeightKgFromGeometry(1.05, 1.75, 100);
    assert.ok(Math.abs(geo.weightGrams - 2.5255459) < 1e-4);
    assert.ok(Math.abs(geo.weightKg - 0.0025255459) < 1e-8);
  });
});

describe('cost stacking', () => {
  it('material 1 kg × 20 → 20', () => {
    assert.equal(calculateMaterialCost(1, 20), 20);
  });

  it('labor 2 h × 5 → 10', () => {
    assert.equal(calculatePrintingTimeHours(2, 0), 2);
    assert.equal(calculateLaborCost(2, 5), 10);
  });

  it('final with 10% markup → 33', () => {
    const base = calculateBaseCost(20, 10);
    assert.equal(base, 30);
    assert.equal(calculateFinalPrice(base, 10), 33);
  });

  it('zero markup → base', () => {
    assert.equal(calculateFinalPrice(30, 0), 30);
  });

  it('manual 0.5 kg × 20 → 10', () => {
    assert.equal(calculateMaterialCost(0.5, 20), 10);
  });
});

describe('validation modes', () => {
  it('default PLA auto evaluates', () => {
    const { result, errors } = evaluatePrintingCost(createEmptyInput());
    assert.equal(Object.keys(errors).length, 0);
    assert.ok(result);
    assert.equal(result!.material, 'PLA');
    assert.equal(result!.weightMode, 'auto');
    assert.ok(result!.weightGrams > 0);
    assert.equal(result!.laborCost, 10);
    assert.equal(result!.markupPercent, 10);
  });

  it('manual weight ignores length for cost', () => {
    const base = createEmptyInput();
    const { result } = evaluatePrintingCost({
      ...base,
      weightMode: 'manual',
      weightKg: '0.5',
      pricePerKg: '20',
      lengthCm: '9999',
      printHours: '0',
      printMinutes: '0',
      costPerHour: '0',
      markupPercent: '0',
    });
    assert.ok(result);
    assert.equal(result!.materialCost, 10);
    assert.equal(result!.finalPrice, 10);
  });
});

{
  const materialCost = calculateMaterialCost(
    WORKED_EXAMPLE.inputs.weightKg,
    WORKED_EXAMPLE.inputs.pricePerKg,
  );
  const printingTimeHours = calculatePrintingTimeHours(
    WORKED_EXAMPLE.inputs.printHours,
    WORKED_EXAMPLE.inputs.printMinutes,
  );
  const laborCost = calculateLaborCost(
    printingTimeHours,
    WORKED_EXAMPLE.inputs.costPerHour,
  );
  const baseCost = calculateBaseCost(materialCost, laborCost);
  const finalPrice = calculateFinalPrice(
    baseCost,
    WORKED_EXAMPLE.inputs.markupPercent,
  );
  assert.equal(materialCost, WORKED_EXAMPLE.outputs.materialCost);
  assert.equal(printingTimeHours, WORKED_EXAMPLE.outputs.printingTimeHours);
  assert.equal(laborCost, WORKED_EXAMPLE.outputs.laborCost);
  assert.equal(baseCost, WORKED_EXAMPLE.outputs.baseCost);
  assert.equal(finalPrice, WORKED_EXAMPLE.outputs.finalPrice);
}
