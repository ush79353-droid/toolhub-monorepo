import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateRoofPitch } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('roof-pitch', () => {
  it('Omni example: rise 1.5 m, run 6 m → 3:12 / 25% / ~14°', () => {
    const r = calculateRoofPitch({ riseM: 1.5, runM: 6 });
    assert.ok(Math.abs(r.rafterM - 6.184658) < 1e-4);
    assert.equal(r.pitchPct, 25);
    assert.equal(r.pitchX12, 3);
    assert.ok(Math.abs(r.pitchDeg - 14.036243) < 1e-4);
  });

  it('4/12 pitch FAQ → ~18.43°', () => {
    const r = calculateRoofPitch({ runM: 12, pitchX12: 4 });
    assert.ok(Math.abs(r.pitchDeg - ((Math.atan(4 / 12) * 180) / Math.PI)) < 1e-6);
    assert.equal(r.riseM, 4);
  });

  it('12/12 pitch → 45°', () => {
    const r = calculateRoofPitch({ pitchX12: 12, runM: 1 });
    assert.ok(Math.abs(r.pitchDeg - 45) < 1e-6);
  });
});

{
  const r = calculateRoofPitch(WORKED_EXAMPLE.inputs);
  assert.ok(Math.abs(r.riseM - WORKED_EXAMPLE.outputs.riseM) < 1e-6);
  assert.ok(Math.abs(r.runM - WORKED_EXAMPLE.outputs.runM) < 1e-6);
  assert.ok(Math.abs(r.rafterM - WORKED_EXAMPLE.outputs.rafterM) < 1e-6);
  assert.ok(Math.abs(r.pitchDeg - WORKED_EXAMPLE.outputs.pitchDeg) < 1e-6);
  assert.ok(Math.abs(r.pitchPct - WORKED_EXAMPLE.outputs.pitchPct) < 1e-6);
  assert.ok(Math.abs(r.pitchX12 - WORKED_EXAMPLE.outputs.pitchX12) < 1e-6);
  assert.equal(r.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}
