import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateLadderAngle } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('ladder-angle', () => {
  it('4:1 rule: R=4, B=1 → α≈75.96°, L=√17', () => {
    const r = calculateLadderAngle({
      reachM: 4,
      bottomM: 1,
      lengthM: null,
      angleDeg: null,
    });
    assert.equal(Math.round(r.angleDeg * 100) / 100, 75.96);
    assert.equal(Math.round(r.lengthM * 10000) / 10000, 4.1231);
    assert.equal(r.fourToOneBottomM, 1);
  });

  it('solves from length and angle', () => {
    const r = calculateLadderAngle({
      reachM: null,
      bottomM: null,
      lengthM: 5,
      angleDeg: 75.96375653,
    });
    assert.ok(Math.abs(r.reachM - 4.844) < 0.01);
    assert.ok(Math.abs(r.bottomM - 1.211) < 0.01);
  });
});

{
  const example = calculateLadderAngle(WORKED_EXAMPLE.inputs);
  assert.equal(example.reachM, WORKED_EXAMPLE.outputs.reachM);
  assert.equal(example.bottomM, WORKED_EXAMPLE.outputs.bottomM);
  assert.ok(Math.abs(example.lengthM - WORKED_EXAMPLE.outputs.lengthM) < 1e-6);
  assert.ok(Math.abs(example.angleDeg - WORKED_EXAMPLE.outputs.angleDeg) < 1e-6);
  assert.equal(example.fourToOneBottomM, WORKED_EXAMPLE.outputs.fourToOneBottomM);
  assert.equal(example.interpretation, WORKED_EXAMPLE.outputs.interpretation);
  assert.equal(example.sourceNote, WORKED_EXAMPLE.outputs.sourceNote);
  assert.equal(example.disclaimer, WORKED_EXAMPLE.outputs.disclaimer);
}
