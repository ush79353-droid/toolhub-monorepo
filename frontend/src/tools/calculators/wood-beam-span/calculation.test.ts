import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateWoodBeamSpan } from './calculation';

describe('wood-beam-span', () => {
  it('Omni-style 2×10 DF-L SS example order: deflection under L/240', () => {
    // 8 ft = 2.4384 m; 240 lbf/ft = 3502.54 N/m
    const r = calculateWoodBeamSpan({
      species: 'douglas_fir_larch',
      grade: 'select_structural',
      size: '2x10',
      spanM: 8 * 0.3048,
      loadNpm: 240 * 14.5939,
      deflectionDivisor: 240,
    });
    assert.equal(r.deflectionOk, true);
    assert.ok(r.deflectionCm < r.deflectionMaxCm);
    assert.ok(r.FbPrimeMpa > 0);
  });

  it('rejects non-positive span', () => {
    assert.throws(() =>
      calculateWoodBeamSpan({
        species: 'douglas_fir_larch',
        grade: 'select_structural',
        size: '2x8',
        spanM: 0,
        loadNpm: 100,
        deflectionDivisor: 360,
      }),
    );
  });
});
