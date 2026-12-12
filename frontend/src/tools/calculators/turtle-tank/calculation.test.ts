import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateTurtleTank } from './calculation';
import { GAL_TO_L, GALLONS_PER_INCH, IN_TO_CM } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('calculateTurtleTank', () => {
  it('12 in RES → 120 gal → liters', () => {
    const r = calculateTurtleTank({
      speciesId: 'red-eared-slider',
      lengthCm: String(12 * IN_TO_CM),
    });
    assert.equal(r.maxLengthCm, 30.48);
    assert.equal(r.tankGallons, 120);
    assert.equal(r.tankLiters, round2(120 * GAL_TO_L));
  });

  it('1 inch shell → 10 gallons', () => {
    const r = calculateTurtleTank({
      speciesId: 'musk',
      lengthCm: String(IN_TO_CM),
    });
    assert.equal(r.tankGallons, GALLONS_PER_INCH);
  });

  it('rejects empty length', () => {
    assert.throws(() =>
      calculateTurtleTank({ speciesId: 'map', lengthCm: '' }),
    );
  });

  it('WORKED_EXAMPLE verified scenario', () => {
    const worked = calculateTurtleTank({ ...WORKED_EXAMPLE.inputs });
    assert.equal(worked.tankGallons, WORKED_EXAMPLE.outputs.tankGallons);
    assert.equal(worked.tankLiters, WORKED_EXAMPLE.outputs.tankLiters);
    assert.equal(worked.lengthIn, WORKED_EXAMPLE.outputs.lengthIn);
    assert.equal(worked.maxLengthCm, WORKED_EXAMPLE.outputs.maxLengthCm);
  });
});

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}
