import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateFireFlow } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('fire-flow', () => {
  it('NFA 20×20 ft → ≈133.333 GPM', () => {
    const lengthM = 20 * 0.3048;
    const widthM = 20 * 0.3048;
    const r = calculateFireFlow({
      method: 'nfa',
      lengthM,
      widthM,
      involvementPct: 100,
      burningFloors: 1,
      interiorExposures: 0,
      exteriorExposures: 0,
    });
    assert.ok(Math.abs(r.rffGpm - 400 / 3) < 0.01);
  });
});

{
  const r = calculateFireFlow(WORKED_EXAMPLE.inputs);
  assert.ok(Math.abs(r.rffM3PerMin - WORKED_EXAMPLE.outputs.rffM3PerMin) < 1e-6);
  assert.ok(Math.abs(r.rffGpm - WORKED_EXAMPLE.outputs.rffGpm) < 1e-6);
  assert.equal(r.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}
