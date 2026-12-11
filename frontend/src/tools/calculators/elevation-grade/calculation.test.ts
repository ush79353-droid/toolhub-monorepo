import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateElevationGradeFromRiseRun } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('elevation-grade', () => {
  it('Omni default 1/20 → 0.05, 5%, ≈2.8624°', () => {
    const r = calculateElevationGradeFromRiseRun(1, 20);
    assert.equal(r.grade, 0.05);
    assert.equal(r.gradePercent, 5);
    assert.equal(r.angleDeg, 2.8624);
    assert.equal(r.ratioText, '1 in 20');
  });
});

{
  const r = calculateElevationGradeFromRiseRun(
    WORKED_EXAMPLE.inputs.rise,
    WORKED_EXAMPLE.inputs.run,
  );
  assert.equal(r.riseM, WORKED_EXAMPLE.outputs.riseM);
  assert.equal(r.runM, WORKED_EXAMPLE.outputs.runM);
  assert.ok(Math.abs(r.grade - WORKED_EXAMPLE.outputs.grade) < 1e-6);
  assert.equal(r.gradePercent, WORKED_EXAMPLE.outputs.gradePercent);
  assert.ok(Math.abs(r.angleDeg - WORKED_EXAMPLE.outputs.angleDeg) < 1e-6);
  assert.equal(r.ratioText, WORKED_EXAMPLE.outputs.ratioText);
}
