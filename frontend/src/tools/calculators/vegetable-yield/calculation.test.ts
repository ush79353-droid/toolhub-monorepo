import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateVegetableYield } from './calculation';
import { FT_TO_M, IN_TO_CM } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('calculateVegetableYield', () => {
  it('Artichoke 10 ft → 5 kg; width 6 ft for 1 row', () => {
    const lengthM = String(10 * FT_TO_M);
    const seedCm = String(36 * IN_TO_CM);
    const r = calculateVegetableYield({
      cropId: 'artichoke',
      lengthOfRowsM: lengthM,
      numberOfRows: '1',
      seedDistanceCm: seedCm,
    });
    assert.equal(r.expectedYieldKg, 5);
    assert.equal(r.requiredWidthM, Math.round(6 * FT_TO_M * 10000) / 10000);
    // length_ft=10 → garden_length=10+3+6=19 ft
    assert.equal(r.requiredLengthM, Math.round(19 * FT_TO_M * 10000) / 10000);
  });

  it('rejects missing length', () => {
    assert.throws(
      () =>
        calculateVegetableYield({
          cropId: 'artichoke',
          lengthOfRowsM: '',
          numberOfRows: '1',
          seedDistanceCm: '91.44',
        }),
      /length of rows/i,
    );
  });

  it('Tomatoes yield rate 1.65 kg/ft × 20 ft × 2 rows', () => {
    const r = calculateVegetableYield({
      cropId: 'tomatoes',
      lengthOfRowsM: String(20 * FT_TO_M),
      numberOfRows: '2',
      seedDistanceCm: String(24 * IN_TO_CM),
    });
    assert.equal(r.expectedYieldKg, 66);
  });
});

{
  const example = calculateVegetableYield({ ...WORKED_EXAMPLE.inputs });
  assert.equal(example.expectedYieldKg, WORKED_EXAMPLE.outputs.expectedYieldKg);
  assert.ok(
    Math.abs(example.requiredLengthM - WORKED_EXAMPLE.outputs.requiredLengthM) <
      1e-6,
  );
  assert.ok(
    Math.abs(example.requiredWidthM - WORKED_EXAMPLE.outputs.requiredWidthM) <
      1e-6,
  );
  assert.ok(
    Math.abs(example.requiredAreaM2 - WORKED_EXAMPLE.outputs.requiredAreaM2) <
      1e-6,
  );
}
