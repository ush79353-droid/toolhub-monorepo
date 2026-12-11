import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateHorseWeight } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('horse-weight', () => {
  it('Arabian estimated and ideal weights', () => {
    const r = calculateHorseWeight({
      horseType: 'arabian',
      heightCm: 150,
      neckCm: 90,
      girthCm: 180,
      lengthCm: 160,
    });
    // Independent fixture for Arabian 150/90/180/160 cm
    assert.equal(r.actualWeightKg, 455.16);
    assert.equal(r.idealWeightKg, 467);
  });

  it('rejects non-positive girth', () => {
    assert.throws(() =>
      calculateHorseWeight({
        horseType: 'pony',
        heightCm: 120,
        neckCm: 70,
        girthCm: 0,
        lengthCm: 130,
      }),
    );
  });
});

const example = calculateHorseWeight({ ...WORKED_EXAMPLE.inputs });
assert.equal(example.horseType, WORKED_EXAMPLE.outputs.horseType);
assert.ok(Math.abs(example.actualWeightKg - WORKED_EXAMPLE.outputs.actualWeightKg) < 1e-6);
assert.ok(Math.abs(example.idealWeightKg - WORKED_EXAMPLE.outputs.idealWeightKg) < 1e-6);
assert.equal(example.interpretation, WORKED_EXAMPLE.outputs.interpretation);
