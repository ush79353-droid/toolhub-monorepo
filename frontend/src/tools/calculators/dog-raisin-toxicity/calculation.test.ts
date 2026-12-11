import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateDogRaisinToxicity } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('dog-raisin-toxicity', () => {
  it('Affenpinscher ~3.63 kg Standard ≈ 10.16 raisins', () => {
    const r = calculateDogRaisinToxicity({
      weightKg: 3.62873896,
      raisinSize: 'standard',
    });
    assert.ok(Math.abs(r.toxicAmountGrams - 10.160468) < 1e-4);
    assert.ok(Math.abs(r.approximateRaisinCount - 10.160468) < 1e-4);
  });

  it('Labrador ~24.95 kg Small ≈ 139.7 raisins', () => {
    const r = calculateDogRaisinToxicity({
      weightKg: 24.94758035,
      raisinSize: 'small',
    });
    assert.ok(Math.abs(r.approximateRaisinCount - 139.70645) < 0.01);
  });

  it('rejects non-positive weight', () => {
    assert.throws(() =>
      calculateDogRaisinToxicity({ weightKg: 0, raisinSize: 'standard' }),
    );
  });
});

const example = calculateDogRaisinToxicity(WORKED_EXAMPLE.inputs);
assert.ok(Math.abs(example.weightKg - WORKED_EXAMPLE.outputs.weightKg) < 1e-6);
assert.equal(example.raisinSize, WORKED_EXAMPLE.outputs.raisinSize);
assert.equal(example.raisinSizeLabel, WORKED_EXAMPLE.outputs.raisinSizeLabel);
assert.ok(
  Math.abs(example.toxicAmountKg - WORKED_EXAMPLE.outputs.toxicAmountKg) < 1e-6,
);
assert.ok(
  Math.abs(example.toxicAmountGrams - WORKED_EXAMPLE.outputs.toxicAmountGrams) <
    1e-6,
);
assert.ok(
  Math.abs(
    example.approximateRaisinCount -
      WORKED_EXAMPLE.outputs.approximateRaisinCount,
  ) < 1e-6,
);
assert.equal(example.interpretation, WORKED_EXAMPLE.outputs.interpretation);
