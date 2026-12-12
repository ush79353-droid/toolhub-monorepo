import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateShiplap } from './calculation';
import { validateShiplapInput } from './validation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('shiplap', () => {
  it('matches Omni FAQ 80 ft² with 8 in × 5 ft boards → 24', () => {
    const areaM2 = 80 * 0.09290304;
    const widthCm = 8 * 2.54;
    const lengthCm = 5 * 30.48;
    const r = calculateShiplap({
      projectAreaM2: areaM2,
      boardWidthCm: widthCm,
      boardLengthCm: lengthCm,
      takeWaste: false,
      wastePercent: 5,
      pricePerBoard: null,
      installPricePerM2: null,
    });
    assert.equal(r.boards, 24);
  });

  it('applies 5% waste and openings subtraction', () => {
    const withWaste = calculateShiplap({
      projectAreaM2: 10,
      boardWidthCm: 20,
      boardLengthCm: 100,
      takeWaste: true,
      wastePercent: 5,
      pricePerBoard: 100,
      installPricePerM2: 50,
    });
    // board=0.2 m²; 10/0.2=50; *1.05=52.5 → 53
    assert.equal(withWaste.boards, 53);
    assert.equal(withWaste.materialCost, 5300);
    assert.equal(withWaste.installCost, 500);

    const ok = validateShiplapInput({
      ...createDefaultInput(),
      surface: 'openings',
      heightM: '2.4384', // 8 ft
      lengthM: '4.8768', // 16 ft
      windowCount: '2',
      windowWidthM: String(2 * 0.3048),
      windowHeightM: String(3 * 0.3048),
      boardWidthCm: String(8 * 2.54),
      boardLengthCm: String(8 * 30.48),
    });
    assert.equal(ok.isValid, true);
    assert.equal(ok.result?.boards, 22);
  });

  it('worked example lock', () => {
    const example = calculateShiplap({ ...WORKED_EXAMPLE.inputs });
    assert.equal(example.projectAreaM2, WORKED_EXAMPLE.outputs.projectAreaM2);
    assert.ok(Math.abs(example.boardAreaM2 - WORKED_EXAMPLE.outputs.boardAreaM2) < 1e-6);
    assert.ok(Math.abs(example.boardsPerM2 - WORKED_EXAMPLE.outputs.boardsPerM2) < 1e-6);
    assert.equal(example.boards, WORKED_EXAMPLE.outputs.boards);
    assert.equal(example.materialCost, WORKED_EXAMPLE.outputs.materialCost);
    assert.equal(example.installCost, WORKED_EXAMPLE.outputs.installCost);
    assert.equal(example.totalCost, WORKED_EXAMPLE.outputs.totalCost);
    assert.equal(example.interpretation, WORKED_EXAMPLE.outputs.interpretation);
  });
});
