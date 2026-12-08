import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateRaisedBedSoil } from './calculation';
import { createDefaultInput } from './types';

describe('raised bed soil', () => {
  it('2m × 1m × 30cm × 1 bed → 0.6 m³', () => {
    const r = calculateRaisedBedSoil(createDefaultInput());
    assert.equal(r.volumeM3, 0.6);
  });

  it('applies 60/30/10 mix', () => {
    const r = calculateRaisedBedSoil({
      ...createDefaultInput(),
      mixId: '60-30-10',
      topsoilPct: '0.6',
      compostPct: '0.3',
      othersPct: '0.1',
    });
    assert.equal(r.topsoilM3, 0.36);
    assert.equal(r.compostM3, 0.18);
    assert.equal(r.othersM3, 0.06);
  });

  it('accepts percent-scale mix summing to 100', () => {
    const r = calculateRaisedBedSoil({
      ...createDefaultInput(),
      mixId: 'custom',
      topsoilPct: '50',
      compostPct: '50',
      othersPct: '0',
    });
    assert.equal(r.topsoilM3, 0.3);
    assert.equal(r.compostM3, 0.3);
  });
});
