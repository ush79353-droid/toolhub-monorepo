import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateSquareYard } from './calculation';

describe('square-yard', () => {
  it('matches Omni 18×12 ft rectangle → 24 yd² and 20 yd perimeter', () => {
    const r = calculateSquareYard({
      shape: 'rectangle',
      sideAFt: 18,
      sideBFt: 12,
      radiusFt: null,
      baseFt: null,
      heightFt: null,
      areaMaterialPerYd2: 20,
      areaLaborPerYd2: 30,
      borderMaterialPerYd: 10,
      borderLaborPerYd: 10,
    });
    assert.equal(r.areaYd2, 24);
    assert.equal(r.perimeterYd, 20);
    // 24*(20+30) + 20*(10+10) = 1200 + 400 = 1600
    assert.equal(r.totalCost, 1600);
  });

  it('computes square side in feet to yd²', () => {
    const r = calculateSquareYard({
      shape: 'square',
      sideAFt: 9,
      sideBFt: null,
      radiusFt: null,
      baseFt: null,
      heightFt: null,
      areaMaterialPerYd2: 0,
      areaLaborPerYd2: 0,
      borderMaterialPerYd: 0,
      borderLaborPerYd: 0,
    });
    assert.equal(r.areaYd2, 9);
    assert.equal(r.perimeterYd, 12);
  });
});
