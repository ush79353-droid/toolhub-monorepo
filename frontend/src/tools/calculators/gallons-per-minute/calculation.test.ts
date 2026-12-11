import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateGallonsPerMinute } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('gallons-per-minute', () => {
  it('30 gal in 60 s → 30 GPM', () => {
    const r = calculateGallonsPerMinute({ volumeGal: 30, timeSec: 60 });
    assert.equal(r.flowGpm, 30);
  });

  it('rejects zero time', () => {
    assert.throws(() =>
      calculateGallonsPerMinute({ volumeGal: 10, timeSec: 0 }),
    );
  });
});

{
  const example = calculateGallonsPerMinute(WORKED_EXAMPLE.inputs);
  assert.equal(example.volumeGal, WORKED_EXAMPLE.outputs.volumeGal);
  assert.equal(example.timeSec, WORKED_EXAMPLE.outputs.timeSec);
  assert.equal(example.flowGpm, WORKED_EXAMPLE.outputs.flowGpm);
  assert.equal(example.solvedField, WORKED_EXAMPLE.outputs.solvedField);
  assert.equal(example.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}
