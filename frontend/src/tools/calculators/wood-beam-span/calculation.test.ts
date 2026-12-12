import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateWoodBeamSpan } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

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

  it('WORKED_EXAMPLE matches engine', () => {
    const worked = calculateWoodBeamSpan({ ...WORKED_EXAMPLE.inputs });
    assert.ok(Math.abs(worked.deflectionCm - WORKED_EXAMPLE.outputs.deflectionCm) < 1e-6);
    assert.ok(Math.abs(worked.deflectionMaxCm - WORKED_EXAMPLE.outputs.deflectionMaxCm) < 1e-6);
    assert.equal(worked.deflectionOk, WORKED_EXAMPLE.outputs.deflectionOk);
    assert.ok(Math.abs(worked.FbPrimeMpa - WORKED_EXAMPLE.outputs.FbPrimeMpa) < 1e-6);
    assert.ok(Math.abs(worked.fbMpa - WORKED_EXAMPLE.outputs.fbMpa) < 1e-6);
    assert.ok(Math.abs(worked.fvMpa - WORKED_EXAMPLE.outputs.fvMpa) < 1e-6);
    assert.equal(worked.bendingOk, WORKED_EXAMPLE.outputs.bendingOk);
    assert.equal(worked.shearOk, WORKED_EXAMPLE.outputs.shearOk);
    assert.equal(worked.interpretation, WORKED_EXAMPLE.outputs.interpretation);
  });
});
