import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateGallonsPerMinute } from './calculation';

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
