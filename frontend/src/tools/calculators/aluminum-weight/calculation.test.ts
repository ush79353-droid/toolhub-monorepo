import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  ALLOY_DENSITY_KG_M3,
  calculateAluminumWeight,
  lengthToMeters,
  rectangularVolumeM3,
} from './calculation';
import { createDefaultInput } from './types';
import { validateAluminumWeightInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('aluminum plate fixture', () => {
  it('4×8 ft × 1/4 in average ≈ 51 kg', () => {
    const lengthM = lengthToMeters(4, 'ft');
    const widthM = lengthToMeters(8, 'ft');
    const thicknessM = lengthToMeters(0.25, 'in');
    const volume = rectangularVolumeM3(lengthM, widthM, thicknessM);
    const kg = ALLOY_DENSITY_KG_M3.average * volume;
    assert.ok(Math.abs(kg - 51.05) < 0.1);
    const r = calculateAluminumWeight({
      alloy: 'average',
      shape: 'rectangular',
      lengthM,
      widthM,
      thicknessM,
      diameterM: 0,
      outerDiameterM: 0,
      wallThicknessM: 0,
      pieces: 1,
      massUnit: 'kg',
    });
    assert.ok(Math.abs(r.totalWeightKg - 51.05) < 0.1);
  });
});

describe('validation', () => {
  it('blank → no result', () => {
    assert.equal(validateAluminumWeightInput(createDefaultInput()).result, null);
  });

  it('metric plate', () => {
    const v = validateAluminumWeightInput({
      ...createDefaultInput(),
      length: '1',
      width: '1',
      thickness: '0.01',
      pieces: '2',
    });
    assert.ok(v.result);
    // 1×1×0.01 m³ × 2700 × 2 = 54 kg
    assert.ok(Math.abs(v.result!.totalWeightKg - 54) < 1e-9);
  });
});

{
  const example = calculateAluminumWeight(WORKED_EXAMPLE.inputs);
  assert.ok(
    Math.abs(example.volumeM3 - WORKED_EXAMPLE.outputs.volumeM3) < 1e-6,
  );
  assert.equal(
    example.densityKgPerM3,
    WORKED_EXAMPLE.outputs.densityKgPerM3,
  );
  assert.ok(
    Math.abs(example.totalWeightKg - WORKED_EXAMPLE.outputs.totalWeightKg) <
      1e-6,
  );
  assert.equal(
    example.formattedWeight,
    WORKED_EXAMPLE.outputs.formattedWeight,
  );
}

console.log('aluminum-weight calculation.test.ts: ok');
