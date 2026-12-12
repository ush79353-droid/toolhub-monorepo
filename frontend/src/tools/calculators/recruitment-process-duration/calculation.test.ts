import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateRecruitment,
  hoursPerPerson,
  interviewMinutes,
  minutesToHours,
  offerMinutes,
  screeningMinutes,
  toMinutes,
} from './calculation';
import { createBlankInput, createEmptyInput } from './types';
import { evaluateRecruitment } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function approx(a: number, b: number, eps = 1e-9) {
  assert.ok(Math.abs(a - b) <= eps, `expected ${b}, got ${a}`);
}

describe('recruitment-process-duration-calculator', () => {
  it('toMinutes converts hours', () => {
    assert.equal(toMinutes(30, 'min'), 30);
    assert.equal(toMinutes(2, 'h'), 120);
  });

  it('CV screening 10 min × 30 = 5 hours', () => {
    const s = screeningMinutes({
      skillTime: 0,
      skillUnit: 'min',
      skillApplicants: 0,
      cvTime: 10,
      cvUnit: 'min',
      cvApplicants: 30,
      phoneTime: 0,
      phoneUnit: 'min',
      phoneApplicants: 0,
      otherTime: 0,
      otherUnit: 'min',
      otherApplicants: 0,
    });
    assert.equal(s.cv, 300);
    approx(minutesToHours(s.total), 5);
  });

  it('mixed min/h screening sums correctly', () => {
    const s = screeningMinutes({
      skillTime: 1,
      skillUnit: 'h',
      skillApplicants: 2,
      cvTime: 30,
      cvUnit: 'min',
      cvApplicants: 2,
      phoneTime: 0,
      phoneUnit: 'min',
      phoneApplicants: 0,
      otherTime: 0,
      otherUnit: 'min',
      otherApplicants: 0,
    });
    // 60*2 + 30*2 = 180
    assert.equal(s.total, 180);
  });

  it('two interview rounds aggregate', () => {
    const i = interviewMinutes([
      { duration: 30, unit: 'min', count: 4 },
      { duration: 1, unit: 'h', count: 2 },
    ]);
    assert.equal(i.total, 30 * 4 + 60 * 2);
    assert.deepEqual(i.perRound, [120, 120]);
  });

  it('offer discussion averages and totals', () => {
    const o = offerMinutes({
      referenceTime: 30,
      referenceUnit: 'min',
      offerTime: 30,
      offerUnit: 'min',
      candidates: 2,
    });
    assert.equal(o.averagePerCandidate, 60);
    assert.equal(o.total, 120);
  });

  it('hoursPerPerson and rejects zero people', () => {
    approx(hoursPerPerson(10, 2), 5);
    assert.throws(() => hoursPerPerson(10, 0));
  });

  it('default empty input calculates finite totals', () => {
    const r = calculateRecruitment(createEmptyInput());
    assert.ok(r.screeningHours > 0);
    assert.ok(r.interviewHours > 0);
    assert.ok(r.offerHours > 0);
    assert.ok(r.totalRecruitmentHours > 0);
    assert.equal(r.roundMinutes.length, 2);
  });

  it('validation rejects blank and zero recruiters', () => {
    const blank = evaluateRecruitment(createBlankInput());
    assert.equal(blank.result, null);

    const zero = evaluateRecruitment({
      ...createEmptyInput(),
      screeningRecruiters: '0',
    });
    assert.equal(zero.result, null);
    assert.ok(zero.errors.screeningRecruiters);
  });

  it('rejects negative duration text', () => {
    const r = evaluateRecruitment({
      ...createEmptyInput(),
      cvTime: '-5',
    });
    assert.equal(r.result, null);
    assert.ok(r.errors.cvTime);
  });
});

{
  const actual = calculateRecruitment({
    screeningOpen: true,
    interviewOpen: true,
    offerOpen: true,
    totalsOpen: true,
    ...WORKED_EXAMPLE.inputs,
    rounds: WORKED_EXAMPLE.inputs.rounds.map((r) => ({ ...r })),
  });
  assert.ok(
    Math.abs(actual.screeningHours - WORKED_EXAMPLE.outputs.screeningHours) <
      1e-6
  );
  assert.ok(
    Math.abs(actual.interviewHours - WORKED_EXAMPLE.outputs.interviewHours) <
      1e-6
  );
  assert.ok(
    Math.abs(actual.offerHours - WORKED_EXAMPLE.outputs.offerHours) < 1e-6
  );
  assert.ok(
    Math.abs(
      actual.totalRecruitmentHours -
        WORKED_EXAMPLE.outputs.totalRecruitmentHours
    ) < 1e-6
  );
  assert.ok(
    Math.abs(
      actual.combinedHoursPerPerson -
        WORKED_EXAMPLE.outputs.combinedHoursPerPerson
    ) < 1e-6
  );
  assert.equal(
    actual.totalApplicantsScreened,
    WORKED_EXAMPLE.outputs.totalApplicantsScreened
  );
  assert.equal(actual.totalInterviews, WORKED_EXAMPLE.outputs.totalInterviews);
  assert.equal(actual.offerCandidates, WORKED_EXAMPLE.outputs.offerCandidates);
}
