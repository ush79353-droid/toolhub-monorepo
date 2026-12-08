import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateKayaIdentity } from './calculation';
import { createDefaultInput } from './types';

describe('calculateKayaIdentity', () => {
  it('Omni defaults → 161,393,474,743 CO₂ impact', () => {
    const r = calculateKayaIdentity(createDefaultInput());
    assert.equal(r.impactCo2, 161393474743);
  });

  it('rejects non-positive population', () => {
    assert.throws(() =>
      calculateKayaIdentity({ ...createDefaultInput(), population: '0' }),
    );
  });
});
