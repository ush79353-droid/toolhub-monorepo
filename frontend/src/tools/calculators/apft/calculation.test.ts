import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  ageToBand,
  calculateApft,
  scorePushUps,
  scoreRunSec,
  scoreSitUps,
  toSeconds,
} from './calculation';
import { validateAndCalculate } from './validation';
import { createDefaultInput } from './types';

describe('APFT scoring (DA Form 705)', () => {
  it('maps age to band and rejects out of range', () => {
    assert.equal(ageToBand(17), '17-21');
    assert.equal(ageToBand(26), '22-26');
    assert.equal(ageToBand(62), '62+');
    assert.equal(ageToBand(16), null);
    assert.equal(ageToBand(100), null);
  });

  it('male 26 (22-26): 67 push-ups → 91 (USARJ example)', () => {
    assert.equal(scorePushUps(67, '22-26', 'mc'), 91);
  });

  it('male 17-21: 42 push-ups → 60', () => {
    assert.equal(scorePushUps(42, '17-21', 'mc'), 60);
  });

  it('scores run between chart rows with lower points', () => {
    const at605 = scoreRunSec(toSeconds(15, 54), '17-21', 'mc');
    const between = scoreRunSec(toSeconds(15, 55), '17-21', 'mc');
    assert.equal(at605, 60);
    assert.equal(between, 59);
  });

  it('passes when every event ≥60 and total ≥180', () => {
    const r = calculateApft({
      ageBand: '17-21',
      sex: 'male',
      pushUps: 42,
      sitUps: 53,
      runSec: toSeconds(15, 54),
    });
    assert.equal(r.total, 180);
    assert.equal(r.passed, true);
    assert.equal(r.events.every((e) => e.passed), true);
  });

  it('fails when one event is below 60', () => {
    const r = calculateApft({
      ageBand: '22-26',
      sex: 'male',
      pushUps: 39,
      sitUps: 60,
      runSec: toSeconds(16, 0),
    });
    assert.equal(r.passed, false);
    assert.equal(r.events.find((e) => e.key === 'pushUps')?.passed, false);
  });

  it('sit-ups use shared male table for female sex column', () => {
    assert.equal(scoreSitUps(53, '17-21', 'f'), scoreSitUps(53, '17-21', 'mc'));
  });

  it('validateAndCalculate requires age 17-99', () => {
    const base = createDefaultInput();
    const bad = validateAndCalculate({
      ...base,
      ageYears: '15',
      pushUps: '40',
      sitUps: '50',
      runMin: '16',
      runSec: '0',
    });
    assert.equal(bad.ok, false);
    if (!bad.ok) assert.ok(bad.errors.ageYears);
  });
});