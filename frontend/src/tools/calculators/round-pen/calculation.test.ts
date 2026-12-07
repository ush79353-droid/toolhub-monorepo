import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateRoundPen } from './calculation';

describe('round-pen', () => {
  it('Omni FAQ: 60 ft Ø with 12 ft panels → 16', () => {
    const r = calculateRoundPen({
      diameterM: 60 * 0.3048,
      panelLengthM: 12 * 0.3048,
    });
    assert.equal(r.panelCount, 16);
  });

  it('100 ft Ø / 15 ft panels → 21', () => {
    const r = calculateRoundPen({
      diameterM: 100 * 0.3048,
      panelLengthM: 15 * 0.3048,
    });
    assert.equal(r.panelCount, 21);
  });

  it('circumference links to diameter', () => {
    const r = calculateRoundPen({
      circumferenceM: Math.PI * 10,
      panelLengthM: 2,
    });
    assert.ok(Math.abs(r.diameterM - 10) < 1e-6);
    assert.equal(r.panelCount, Math.ceil((Math.PI * 10) / 2 - 1e-12));
  });
});
