import assert from 'node:assert/strict';
import {
  calculateBasisWeightToGSM,
  calculatePaperArea,
  calculatePaperWeight,
  calculateSheetWeight,
  calculateTotalPaperWeight,
  convertPaperWeight,
  sheetWeightForGsmA4,
} from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type PaperWeightInput,
} from './types';
import {
  convertLength,
  gramsToUnit,
  toMeters,
} from './units';
import {
  clearPaperWeightCalculator,
  evaluatePaperWeight,
  resetPaperWeightCalculator,
} from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function almost(a: number, b: number, eps = 1e-9) {
  assert.ok(Math.abs(a - b) <= eps, `${a} ≈ ${b}`);
}

function base(partial: Partial<PaperWeightInput> = {}): PaperWeightInput {
  return { ...createDefaultInput(), ...partial };
}

// TEST 1 — A4 80 GSM 1 sheet
{
  const area = calculatePaperArea(0.21, 0.297);
  almost(area, 0.06237);
  almost(calculateSheetWeight(80, area), 4.9896);
  const r = calculatePaperWeight(base({ quantity: '1' }));
  almost(r.areaM2, 0.06237);
  almost(r.sheetWeightG, 4.9896);
  almost(r.totalWeightG, 4.9896);
}

// TEST 2 — 500 sheets
{
  const r = calculatePaperWeight(base({ quantity: '500' }));
  almost(r.sheetWeightG, 4.9896);
  almost(r.totalWeightG, 2494.8);
  almost(gramsToUnit(r.totalWeightG, 'kg'), 2.4948);
}

// TEST 3 — 100 GSM × 100
{
  const r = calculatePaperWeight(
    base({
      method: 'customGsm',
      gsmCategory: 'custom',
      customGsm: '100',
      quantity: '100',
    }),
  );
  almost(r.sheetWeightG, 6.237);
  almost(r.totalWeightG, 623.7);
}

// TEST 4 — A3 80 GSM
{
  const r = calculatePaperWeight(base({ paperSize: 'A3', quantity: '1' }));
  almost(r.areaM2, 0.297 * 0.42);
  almost(r.areaM2, 0.12474);
  almost(r.sheetWeightG, 9.9792);
}

// TEST 5 — Letter 80 GSM
{
  const r = calculatePaperWeight(base({ paperSize: 'Letter', quantity: '1' }));
  const area = toMeters(8.5, 'in') * toMeters(11, 'in');
  almost(r.areaM2, area);
  almost(r.sheetWeightG, 80 * area, 1e-6);
  // 8.5×11 in @ 80 GSM ≈ 4.83 g (international inch)
  almost(r.sheetWeightG, 4.826, 0.01);
}

// TEST 6 — unit conversions
{
  almost(convertPaperWeight(1000, 'kg'), 1);
  almost(convertPaperWeight(1, 'mg'), 1000);
  almost(convertPaperWeight(453.59237, 'lb'), 1);
  almost(convertPaperWeight(28.349523125, 'oz'), 1);
}

// TEST 7 — custom dimensions / length convert
{
  almost(convertLength(210, 'mm', 'cm'), 21);
  almost(toMeters(1, 'ft'), 0.3048);
  const r = calculatePaperWeight(
    base({
      paperSize: 'Custom',
      width: '21',
      height: '29.7',
      dimUnit: 'cm',
      quantity: '1',
    }),
  );
  almost(r.sheetWeightG, 4.9896);
}

// TEST 8 — validation
{
  assert.equal(
    evaluatePaperWeight(
      base({ method: 'customGsm', gsmCategory: 'custom', customGsm: '' }),
    ).result,
    null,
  );
  assert.equal(
    evaluatePaperWeight(
      base({ method: 'customGsm', gsmCategory: 'custom', customGsm: '-1' }),
    ).result,
    null,
  );
  assert.equal(
    evaluatePaperWeight(
      base({ method: 'customGsm', gsmCategory: 'custom', customGsm: '0' }),
    ).result,
    null,
  );
  assert.equal(
    evaluatePaperWeight(
      base({ paperSize: 'Custom', width: '', height: '297' }),
    ).result,
    null,
  );
  assert.equal(
    evaluatePaperWeight(
      base({ paperSize: 'Custom', width: '-1', height: '297' }),
    ).result,
    null,
  );
  assert.equal(evaluatePaperWeight(base({ quantity: '0' })).result, null);
  assert.equal(evaluatePaperWeight(base({ quantity: '-2' })).result, null);
  assert.equal(evaluatePaperWeight(base({ quantity: '1.5' })).result, null);
  assert.equal(evaluatePaperWeight(base({ quantity: 'abc' })).result, null);
  assert.throws(() => calculateTotalPaperWeight(1, 0));
}

// TEST 9 — paper sizes exist via defaults
{
  for (const id of ['A0', 'A4', 'A5', 'Letter', 'Legal', 'Tabloid'] as const) {
    const r = calculatePaperWeight(base({ paperSize: id, quantity: '1' }));
    assert.ok(r.areaM2 > 0);
  }
}

// TEST 10 — clear / reset
{
  assert.equal(clearPaperWeightCalculator().quantity, '');
  assert.equal(resetPaperWeightCalculator().paperSize, 'A4');
  assert.equal(createBlankInput().customGsm, '');
  assert.equal(createDefaultInput().gsmCategory, 'standard');
}

// TEST 11 — basis weight
{
  almost(calculateBasisWeightToGSM(20, 'bond'), 75.2);
  const r = calculatePaperWeight(
    base({ method: 'basis', basisGrade: 'bond', basisLb: '20', quantity: '1' }),
  );
  almost(r.gsm, 75.2);
  assert.ok(r.sheetWeightG > 0);
}

// A4 sheet helper table values
{
  almost(sheetWeightForGsmA4(80), 4.9896);
  almost(sheetWeightForGsmA4(60), 3.7422);
}

{
  const example = calculatePaperWeight(
    base({
      method: WORKED_EXAMPLE.inputs.method,
      gsmCategory: WORKED_EXAMPLE.inputs.gsmCategory,
      paperSize: WORKED_EXAMPLE.inputs.paperSize,
      quantity: WORKED_EXAMPLE.inputs.quantity,
      outputUnit: WORKED_EXAMPLE.inputs.outputUnit,
    }),
  );
  assert.equal(example.gsm, WORKED_EXAMPLE.outputs.gsm);
  assert.ok(Math.abs(example.areaM2 - WORKED_EXAMPLE.outputs.areaM2) < 1e-6);
  assert.ok(
    Math.abs(example.sheetWeightG - WORKED_EXAMPLE.outputs.sheetWeightG) < 1e-6,
  );
  assert.ok(
    Math.abs(example.totalWeightG - WORKED_EXAMPLE.outputs.totalWeightG) < 1e-6,
  );
  assert.equal(
    example.sheetWeightFormatted,
    WORKED_EXAMPLE.outputs.sheetWeightFormatted,
  );
  assert.equal(
    example.totalWeightFormatted,
    WORKED_EXAMPLE.outputs.totalWeightFormatted,
  );
  assert.equal(example.totalKgFormatted, WORKED_EXAMPLE.outputs.totalKgFormatted);
}

console.log('paper-weight calculation.test.ts: ok');
