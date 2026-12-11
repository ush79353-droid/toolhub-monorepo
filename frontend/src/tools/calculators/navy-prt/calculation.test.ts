/**
 * Run: npx tsx --test src/tools/calculators/navy-prt/calculation.test.ts
 */
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  ageToBand,
  calculateNavyPrt,
  performanceRankFromTotal,
  scoreCardioSec,
  scorePlankSec,
  scorePushUps,
  toSeconds,
} from './calculation';
import { validateAndCalculate } from './validation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('Navy PRT scoring (Guide 5, JUN 2021)', () => {
  it('maps age to Navy bands', () => {
    assert.equal(ageToBand(18), '17-19');
    assert.equal(ageToBand(24), '20-24');
    assert.equal(ageToBand(67), '65+');
    assert.equal(ageToBand(16), null);
  });

  it('male 17-19 table rows match Guide 5 (<5,000 ft)', () => {
    assert.equal(scorePushUps(92, 'male', '17-19', 'below5000'), 100);
    assert.equal(scorePlankSec(toSeconds(3, 40), 'male', '17-19', 'below5000'), 100);
    assert.equal(
      scoreCardioSec(toSeconds(8, 15), 'run15Mi', 'male', '17-19', 'below5000'),
      100,
    );
  });

  it('perfect male 17-19 run scores 300 Outstanding High', () => {
    const r = calculateNavyPrt({
      sex: 'male',
      ageBand: '17-19',
      elevation: 'below5000',
      pushUps: 92,
      plankSec: toSeconds(3, 40),
      cardio: 'run15Mi',
      cardioSec: toSeconds(8, 15),
    });
    assert.equal(r.total, 300);
    assert.equal(r.performance.label, 'Outstanding High');
    assert.equal(r.passed, true);
  });

  it('screenshot-style male 17-19: 45 PU, 2:15 plank, 12:30 run → 150 Satisfactory Medium', () => {
    const r = calculateNavyPrt({
      sex: 'male',
      ageBand: '17-19',
      elevation: 'below5000',
      pushUps: 45,
      plankSec: toSeconds(2, 15),
      cardio: 'run15Mi',
      cardioSec: toSeconds(12, 30),
    });
    assert.equal(r.total, 150);
    assert.equal(r.performance.label, 'Satisfactory Medium');
    assert.equal(r.passed, true);
  });

  it('fails when push-ups fall below probationary minimum', () => {
    assert.equal(scorePushUps(41, 'male', '17-19', 'below5000'), 0);
    const r = calculateNavyPrt({
      sex: 'male',
      ageBand: '17-19',
      elevation: 'below5000',
      pushUps: 41,
      plankSec: toSeconds(3, 40),
      cardio: 'run15Mi',
      cardioSec: toSeconds(8, 15),
    });
    assert.equal(r.passed, false);
    assert.equal(r.performance.label, 'Failure');
  });

  it('cardio between tiers uses the qualifying lower-time bucket', () => {
    const at735 = scoreCardioSec(
      toSeconds(12, 15),
      'run15Mi',
      'male',
      '17-19',
      'below5000',
    );
    const slower = scoreCardioSec(
      toSeconds(12, 16),
      'run15Mi',
      'male',
      '17-19',
      'below5000',
    );
    assert.equal(at735, 50);
    assert.equal(slower, 45);
  });

  it('uses elevated altitude tables when selected', () => {
    const sec = toSeconds(8, 25);
    const low = scoreCardioSec(sec, 'run15Mi', 'male', '17-19', 'below5000');
    const high = scoreCardioSec(sec, 'run15Mi', 'male', '17-19', 'atOrAbove5000');
    assert.equal(low, 95);
    assert.equal(high, 100);
  });

  it('scores 450-meter swim (not run)', () => {
    const pts = scoreCardioSec(
      toSeconds(6, 20),
      'swim450m',
      'male',
      '17-19',
      'below5000',
    );
    assert.equal(pts, 100);
  });

  it('performanceRankFromTotal respects probationary floor', () => {
    const rank = performanceRankFromTotal(134, true);
    assert.equal(rank.label, 'Failure');
  });

  it('validateAndCalculate requires complete inputs', () => {
    const bad = validateAndCalculate({ ...createDefaultInput(), ageYears: '18' });
    assert.equal(bad.ok, false);
  });
});

{
  const example = calculateNavyPrt({ ...WORKED_EXAMPLE.inputs });
  assert.equal(example.total, WORKED_EXAMPLE.outputs.total);
  assert.equal(example.average, WORKED_EXAMPLE.outputs.average);
  assert.equal(
    example.performance.label,
    WORKED_EXAMPLE.outputs.performanceLabel,
  );
  assert.equal(example.passed, WORKED_EXAMPLE.outputs.passed);
}