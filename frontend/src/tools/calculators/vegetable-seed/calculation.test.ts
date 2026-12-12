import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateVegetableSeed } from './calculation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('calculateVegetableSeed', () => {
  it('100 cm row, 25.4 cm spacing, 2 rows → floor(3)×2 = 6', () => {
    const r = calculateVegetableSeed({
      ...createDefaultInput(),
      rowLengthCm: '100',
      rowCount: '2',
      seedDistanceCm: '25.4',
      seedlingRowLengthCm: '100',
      seedlingRowCount: '1',
      seedlingDistanceCm: '30.48',
    });
    assert.equal(r.seedCount, 6);
    assert.equal(r.seedlingCount, 3);
  });

  it('rejects non-positive spacing', () => {
    assert.throws(() =>
      calculateVegetableSeed({
        ...createDefaultInput(),
        rowLengthCm: '50',
        seedDistanceCm: '0',
        seedlingRowLengthCm: '50',
      }),
    );
  });
});

{
  const example = calculateVegetableSeed({
    ...createDefaultInput(),
    ...WORKED_EXAMPLE.inputs,
  });
  assert.equal(example.seedCount, WORKED_EXAMPLE.outputs.seedCount);
  assert.equal(example.seedlingCount, WORKED_EXAMPLE.outputs.seedlingCount);
}
