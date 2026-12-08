import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateRatCage } from './calculation';
import { createDefaultInput } from './types';

describe('rat cage', () => {
  it('80×50×50 cm at 71 L → 200 L → 2 rats', () => {
    const r = calculateRatCage(createDefaultInput());
    assert.equal(r.volumeL, 200);
    assert.equal(r.maxRats, 2);
  });

  it('custom 100 L space', () => {
    const r = calculateRatCage({
      ...createDefaultInput(),
      spaceMode: 'custom',
      customLitersPerRat: '100',
    });
    assert.equal(r.maxRats, 2);
  });
});
