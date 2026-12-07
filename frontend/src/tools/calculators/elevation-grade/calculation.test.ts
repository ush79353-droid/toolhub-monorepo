import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateElevationGradeFromRiseRun } from './calculation';

describe('elevation-grade', () => {
  it('Omni default 1/20 → 0.05, 5%, ≈2.8624°', () => {
    const r = calculateElevationGradeFromRiseRun(1, 20);
    assert.equal(r.grade, 0.05);
    assert.equal(r.gradePercent, 5);
    assert.equal(r.angleDeg, 2.8624);
    assert.equal(r.ratioText, '1 in 20');
  });
});
