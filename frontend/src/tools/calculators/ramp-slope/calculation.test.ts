import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateRampSlope } from './calculation';
import { validateRampSlopeInput } from './validation';
import { createDefaultInput } from './types';

describe('ramp-slope', () => {
  it('matches 1.2 m rise at 1:12 geometry', () => {
    const r = calculateRampSlope({
      riseM: 1.2,
      ratioN: 12,
      rampType: 'straight',
    });
    assert.equal(r.runM, 14.4);
    assert.equal(r.gradePercent, 8.3333);
    // atan(1/12) deg
    const expectedAngle = (Math.atan(1 / 12) * 180) / Math.PI;
    assert.ok(Math.abs(r.angleDeg - Math.round(expectedAngle * 1e4) / 1e4) < 1e-9);
    const expectedLen = Math.sqrt(14.4 ** 2 + 1.2 ** 2);
    assert.ok(
      Math.abs(r.rampLengthM - Math.round(expectedLen * 1e4) / 1e4) < 1e-9,
    );
  });

  it('splits rise across two runs for dog-leg', () => {
    const r = calculateRampSlope({
      riseM: 1.2,
      ratioN: 12,
      rampType: 'dogleg',
    });
    assert.equal(r.runs.length, 2);
    assert.equal(r.runs[0].riseM, 0.6);
    assert.equal(r.runs[0].runM, 7.2);
    assert.ok(r.landingNote);
  });

  it('validates rise from cm and rejects blank', () => {
    assert.equal(validateRampSlopeInput(createDefaultInput()).isValid, false);
    const ok = validateRampSlopeInput({
      ...createDefaultInput(),
      riseCm: '120',
    });
    assert.equal(ok.isValid, true);
    assert.equal(ok.result?.runM, 14.4);
  });
});
