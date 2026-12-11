import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateAcft,
  scoreDeadliftLb,
  scoreLegTucks,
  scorePowerThrowM,
  scorePushUps,
  scoreRunSec,
  scoreSdcSec,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('ACFT MOS scale fixtures', () => {
  it('matches Omni Dave example totals', () => {
    // MDL 210→72, SPT 9→76, HRP 28→69, SDC 2:00→80, LTK 12→84, 2MR 16:30→80
    assert.equal(scoreDeadliftLb(210), 72);
    assert.equal(scorePowerThrowM(9), 76);
    assert.equal(scorePushUps(28), 69);
    assert.equal(scoreSdcSec(120), 80);
    assert.equal(scoreLegTucks(12), 84);
    assert.equal(scoreRunSec(16 * 60 + 30), 80);

    const result = calculateAcft({
      demand: 'significant',
      coreEvent: 'legTuck',
      deadliftLb: 210,
      powerThrowM: 9,
      pushUps: 28,
      sdcSec: 120,
      legTucks: 12,
      plankSec: 0,
      runSec: 16 * 60 + 30,
    });
    assert.ok(result);
    assert.equal(result!.total, 461); // 72+76+69+80+84+80 — Omni text said 464; table sums to 461
    assert.equal(result!.allEventsPassed, true);
  });

  it('fails Significant when below 65 on an event', () => {
    const result = calculateAcft({
      demand: 'significant',
      coreEvent: 'legTuck',
      deadliftLb: 140, // 60 pts
      powerThrowM: 9,
      pushUps: 28,
      sdcSec: 120,
      legTucks: 12,
      plankSec: 0,
      runSec: 16 * 60 + 30,
    });
    assert.ok(result);
    assert.equal(result!.categoryPassed, false);
    assert.equal(result!.events[0]!.passed, false);
  });

  it('maps Moderate floor deadlift 140 → 60', () => {
    assert.equal(scoreDeadliftLb(140), 60);
    assert.equal(scoreDeadliftLb(139), 50);
  });
});

{
  const result = calculateAcft(WORKED_EXAMPLE.inputs);
  assert.ok(result);
  assert.equal(result!.total, WORKED_EXAMPLE.outputs.total);
  assert.equal(result!.minRequired, WORKED_EXAMPLE.outputs.minRequired);
  assert.equal(result!.allEventsPassed, WORKED_EXAMPLE.outputs.allEventsPassed);
  assert.equal(result!.categoryPassed, WORKED_EXAMPLE.outputs.categoryPassed);
}
