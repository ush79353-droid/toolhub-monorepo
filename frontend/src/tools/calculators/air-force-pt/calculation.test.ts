import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateAfpt,
  cmToIn,
  estimatedWalkVo2,
  scoreAcInches,
  scorePushUps,
  scoreRunSec,
  toSeconds,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('Legacy Air Force PT scoring', () => {
  it('scores AC 35 in at 20 for male <30', () => {
    assert.equal(scoreAcInches(35, 'male', '<30'), 20);
  });

  it('converts cm to inches for AC', () => {
    const inches = cmToIn(88.9); // ~35 in
    assert.ok(Math.abs(inches - 35) < 0.05);
    assert.equal(scoreAcInches(inches, 'male', '<30'), 20);
  });

  it('scores max push-ups for male <30', () => {
    assert.equal(scorePushUps(67, 'male', '<30'), 10);
  });

  it('scores fast 1.5-mile run near 60 for male <30', () => {
    const pts = scoreRunSec(toSeconds(9, 12), 'male', '<30');
    assert.equal(pts, 60);
  });

  it('matches Attachment 15 VO₂ example (~52)', () => {
    const vo2 = estimatedWalkVo2({
      weightLb: 160,
      ageYears: 33,
      male: true,
      timeMin: 11 + 20 / 60,
      hrBpm: 160,
    });
    assert.ok(Math.abs(vo2 - 52) < 0.2);
  });

  it('builds a passing male <30 composite ≥ 75', () => {
    const r = calculateAfpt({
      ageBand: '<30',
      sex: 'male',
      acInches: 35,
      pushUps: 67,
      sitUps: 58,
      mode: 'run',
      runSec: toSeconds(9, 12),
    });
    assert.ok(r.composite >= 90);
    assert.equal(r.category, 'Excellent');
    assert.equal(r.passed, true);
  });

  it('fails when composite components miss minima', () => {
    const r = calculateAfpt({
      ageBand: '<30',
      sex: 'male',
      acInches: 45,
      pushUps: 5,
      sitUps: 5,
      mode: 'run',
      runSec: toSeconds(22, 0),
    });
    assert.equal(r.passed, false);
    assert.equal(r.category, 'Unsatisfactory');
  });
});

const worked = calculateAfpt(WORKED_EXAMPLE.inputs);
assert.equal(worked.composite, WORKED_EXAMPLE.outputs.composite);
assert.equal(worked.bodyComposition, WORKED_EXAMPLE.outputs.bodyComposition);
assert.equal(worked.pushUps, WORKED_EXAMPLE.outputs.pushUps);
assert.equal(worked.sitUps, WORKED_EXAMPLE.outputs.sitUps);
assert.equal(worked.aerobicPoints, WORKED_EXAMPLE.outputs.aerobicPoints);
assert.equal(worked.aerobicLabel, WORKED_EXAMPLE.outputs.aerobicLabel);
assert.equal(worked.category, WORKED_EXAMPLE.outputs.category);
assert.equal(worked.componentsMet, WORKED_EXAMPLE.outputs.componentsMet);
assert.equal(worked.passed, WORKED_EXAMPLE.outputs.passed);
