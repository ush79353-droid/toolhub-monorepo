import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  alternateGo,
  calculateAft,
  scoreDeadliftLb,
  scorePlankSec,
  scorePushUps,
  scoreRunSec,
  scoreSdcSec,
  sexColumn,
  toSeconds,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('AFT scoring (effective 1 June 2025)', () => {
  it('uses M|C for combat regardless of sex', () => {
    assert.equal(sexColumn('combat', 'female'), 'mc');
    assert.equal(sexColumn('general', 'female'), 'f');
    assert.equal(sexColumn('general', 'male'), 'mc');
  });

  it('scores MDL 350 lb at 100 for male 22-26', () => {
    assert.equal(scoreDeadliftLb(350, '22-26', 'mc'), 100);
  });

  it('scores MDL 150 lb at 60 for male 22-26', () => {
    assert.equal(scoreDeadliftLb(150, '22-26', 'mc'), 60);
  });

  it('scores HRP 61 reps at 100 for male 22-26', () => {
    assert.equal(scorePushUps(61, '22-26', 'mc'), 100);
  });

  it('scores SDC 1:30 at 100 for male 22-26', () => {
    assert.equal(scoreSdcSec(toSeconds(1, 30), '22-26', 'mc'), 100);
  });

  it('scores plank 3:35 at 100 for male 22-26', () => {
    assert.equal(scorePlankSec(toSeconds(3, 35), '22-26', 'mc'), 100);
  });

  it('scores 2MR 13:25 at 100 for male 22-26', () => {
    assert.equal(scoreRunSec(toSeconds(13, 25), '22-26', 'mc'), 100);
  });

  it('scores 2MR 19:45 at 60 for male 22-26', () => {
    assert.equal(scoreRunSec(toSeconds(19, 45), '22-26', 'mc'), 60);
  });

  it('passes general at 300 with five 60s', () => {
    const r = calculateAft({
      ageBand: '22-26',
      standard: 'general',
      sex: 'male',
      deadliftLb: 150,
      pushUps: 14,
      sdcSec: toSeconds(2, 31),
      plankSec: toSeconds(1, 25),
      runSec: toSeconds(19, 45),
      medicalAlternate: false,
      alternateKind: 'walk',
      altSec: null,
    });
    assert.equal(r.total, 300);
    assert.equal(r.standardPassed, true);
    assert.equal(r.minRequired, 300);
  });

  it('fails combat at 300 (needs 350)', () => {
    const r = calculateAft({
      ageBand: '22-26',
      standard: 'combat',
      sex: 'female',
      deadliftLb: 150,
      pushUps: 14,
      sdcSec: toSeconds(2, 31),
      plankSec: toSeconds(1, 25),
      runSec: toSeconds(19, 45),
      medicalAlternate: false,
      alternateKind: 'walk',
      altSec: null,
    });
    assert.equal(r.total, 300);
    assert.equal(r.minRequired, 350);
    assert.equal(r.standardPassed, false);
  });

  it('treats alternate walk as Go/No-Go', () => {
    assert.equal(
      alternateGo('walk', toSeconds(30, 45), '22-26', 'mc'),
      true,
    );
    assert.equal(
      alternateGo('walk', toSeconds(30, 46), '22-26', 'mc'),
      false,
    );
  });

  it('locks WORKED_EXAMPLE to the engine', () => {
    const example = calculateAft({
      ...WORKED_EXAMPLE.inputs,
      altSec: WORKED_EXAMPLE.inputs.altSec,
    });
    assert.equal(example.total, WORKED_EXAMPLE.outputs.total);
    assert.equal(example.minRequired, WORKED_EXAMPLE.outputs.minRequired);
    assert.equal(example.standardPassed, WORKED_EXAMPLE.outputs.standardPassed);
    assert.equal(example.allEventsPassed, WORKED_EXAMPLE.outputs.allEventsPassed);
  });
});

