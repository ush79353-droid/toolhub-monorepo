import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  btuToTons,
  calculateAcTonnage,
  calculateManualJBtu,
  calculateQuickBtu,
  energyStarBaseBtu,
  roundTons,
} from './calculation';
import { createDefaultInput } from './types';
import { validateAcTonnageInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('ENERGY STAR base chart', () => {
  it('200 sq ft → 6,000 BTU/h', () => {
    assert.equal(energyStarBaseBtu(200), 6_000);
  });

  it('120 sq ft → 5,000 BTU/h', () => {
    assert.equal(energyStarBaseBtu(120), 5_000);
  });
});

describe('Quick estimate fixtures', () => {
  it('Omni kitchen sunny example ≈ 0.97 ton', () => {
    const btu = calculateQuickBtu({
      areaSqFt: 200,
      ceilingFt: 8,
      occupants: 3,
      roomType: 'kitchen',
      sunlight: 'sunny',
      insulation: 'average',
    });
    assert.ok(Math.abs(btu - 11_660) < 1e-6);
    assert.equal(roundTons(btuToTons(btu)), 0.97);
  });

  it('living room 2 people normal → base only', () => {
    const btu = calculateQuickBtu({
      areaSqFt: 200,
      ceilingFt: 8,
      occupants: 2,
      roomType: 'living',
      sunlight: 'normal',
      insulation: 'average',
    });
    assert.equal(btu, 6_000);
  });

  it('good insulation reduces 10%', () => {
    const btu = calculateQuickBtu({
      areaSqFt: 200,
      ceilingFt: 8,
      occupants: 2,
      roomType: 'living',
      sunlight: 'normal',
      insulation: 'good',
    });
    assert.equal(btu, 5_400);
  });

  it('extra ceiling foot adds 1,000 BTU before sun', () => {
    const btu = calculateQuickBtu({
      areaSqFt: 200,
      ceilingFt: 9,
      occupants: 2,
      roomType: 'living',
      sunlight: 'normal',
      insulation: 'average',
    });
    assert.equal(btu, 7_000);
  });
});

describe('Simplified Manual J fixtures', () => {
  it('Omni example → 4,900 BTU/h ≈ 0.41 ton', () => {
    const btu = calculateManualJBtu({
      areaSqFt: 200,
      ceilingFt: 8,
      occupants: 3,
      windows: 2,
      exteriorDoors: 1,
    });
    assert.equal(btu, 4_900);
    assert.equal(roundTons(btuToTons(btu)), 0.41);
  });
});

describe('calculateAcTonnage + validation', () => {
  it('wires quick path', () => {
    const r = calculateAcTonnage({
      method: 'quick',
      areaSqFt: 200,
      ceilingFt: 8,
      occupants: 3,
      roomType: 'kitchen',
      sunlight: 'sunny',
      insulation: 'average',
      windows: 0,
      exteriorDoors: 0,
    });
    assert.equal(r.formattedTons, '0.97');
    assert.equal(r.coolingBtuPerHour, 11_660);
  });

  it('blank area → no result', () => {
    assert.equal(validateAcTonnageInput(createDefaultInput()).result, null);
  });

  it('valid area through validation', () => {
    const v = validateAcTonnageInput({
      ...createDefaultInput(),
      floorArea: '200',
      roomType: 'kitchen',
      sunlight: 'sunny',
      occupants: '3',
    });
    assert.ok(v.result);
    assert.equal(v.result!.formattedTons, '0.97');
  });
});

{
  const r = calculateAcTonnage(WORKED_EXAMPLE.inputs);
  assert.equal(r.coolingBtuPerHour, WORKED_EXAMPLE.outputs.coolingBtuPerHour);
  assert.ok(
    Math.abs(r.tonnageTons - WORKED_EXAMPLE.outputs.tonnageTons) < 1e-6,
  );
  assert.equal(r.formattedTons, WORKED_EXAMPLE.outputs.formattedTons);
}
