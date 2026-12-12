import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { addDaysToIsoDate } from '../loan/calculation';
import {
  calculatePregnancyCountdown,
  estimatedDueDateFromLmp,
  exclusiveDaysBetween,
  lmpEquivalentFromDue,
} from './calculation';
import { createBlankInput, createEmptyInput } from './types';
import { evaluatePregnancyCountdown } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('pregnancy-countdown-calculator', () => {
  it('LMP + 280 fixtures', () => {
    assert.equal(estimatedDueDateFromLmp('2024-01-01'), '2024-10-07');
    assert.equal(estimatedDueDateFromLmp('2023-03-01'), '2023-12-06');
    assert.equal(estimatedDueDateFromLmp('2024-02-01'), '2024-11-07');
  });

  it('conception Mar 1 2023 ≈ Nov 22 via +266 (FAQ)', () => {
    assert.equal(estimatedDueDateFromLmp('2023-03-01'), '2023-12-06');
    assert.equal(addDaysToIsoDate('2023-03-01', 266), '2023-11-22');
  });

  it('LMP-only mode computes EDD and remaining days', () => {
    const r = calculatePregnancyCountdown('2024-01-01', null, '2024-06-01');
    assert.equal(r.dueDateIso, '2024-10-07');
    assert.equal(r.eddComputedFromLmp, true);
    assert.equal(r.status, 'remaining');
    assert.equal(r.daysRemaining, exclusiveDaysBetween('2024-06-01', '2024-10-07'));
    assert.equal(r.elapsedDays, exclusiveDaysBetween('2024-01-01', '2024-06-01'));
    assert.equal(r.completedWeeks, Math.floor(r.elapsedDays / 7));
  });

  it('direct due-date mode does not add 280', () => {
    const r = calculatePregnancyCountdown(null, '2024-10-07', '2024-06-01');
    assert.equal(r.dueDateIso, '2024-10-07');
    assert.equal(r.eddComputedFromLmp, false);
    assert.equal(r.lmpIso, lmpEquivalentFromDue('2024-10-07'));
    assert.equal(r.lmpIso, '2024-01-01');
    assert.equal(r.mode, 'direct-due');
  });

  it('due today → 0 remaining', () => {
    const r = calculatePregnancyCountdown('2024-01-01', '2024-10-07', '2024-10-07');
    assert.equal(r.status, 'due-today');
    assert.equal(r.daysRemaining, 0);
    assert.equal(r.signedDaysRemaining, 0);
  });

  it('overdue status uses absolute days, not negative remaining', () => {
    const r = calculatePregnancyCountdown('2024-01-01', '2024-10-07', '2024-10-08');
    assert.equal(r.status, 'overdue');
    assert.equal(r.daysOverdue, 1);
    assert.equal(r.daysRemaining, 0);
    assert.ok(r.primaryLabel.includes('passed'));
  });

  it('100 elapsed days → 14 weeks and 2 days', () => {
    // LMP 2024-01-01; asOf = +100 days = 2024-04-10
    const r = calculatePregnancyCountdown('2024-01-01', null, '2024-04-10');
    assert.equal(r.elapsedDays, 100);
    assert.equal(r.completedWeeks, 14);
    assert.equal(r.remainingDaysInWeek, 2);
    assert.equal(r.gestationalLabel, '14 weeks and 2 days');
  });

  it('progress clamps at 100 after 280 days', () => {
    const r = calculatePregnancyCountdown('2024-01-01', null, '2025-01-01');
    assert.ok(r.elapsedDays > 280);
    assert.equal(r.progressPercent, 100);
  });

  it('leap-year LMP span', () => {
    assert.equal(estimatedDueDateFromLmp('2024-02-29'), '2024-12-05');
    const r = calculatePregnancyCountdown('2024-02-29', null, '2024-03-01');
    assert.equal(r.elapsedDays, 1);
  });

  it('validation rejects future LMP', () => {
    const { errors, result } = evaluatePregnancyCountdown(
      { fromDate: '2099-01-01', toDate: '' },
      '2026-12-04'
    );
    assert.equal(result, null);
    assert.ok(errors.fromDate?.includes('future'));
  });

  it('validation rejects due before LMP', () => {
    const { errors, result } = evaluatePregnancyCountdown(
      { fromDate: '2024-06-01', toDate: '2024-05-01' },
      '2024-06-15'
    );
    assert.equal(result, null);
    assert.ok(errors.toDate);
  });

  it('validation empty both dates', () => {
    const blank = evaluatePregnancyCountdown(createBlankInput(), '2024-06-01');
    assert.equal(blank.result, null);
    assert.ok(blank.errors.form);
    const empty = evaluatePregnancyCountdown(createEmptyInput(), '2024-06-01');
    assert.equal(empty.result, null);
  });

  it('both From and To use To as EDD', () => {
    const r = calculatePregnancyCountdown(
      '2024-01-01',
      '2024-09-01',
      '2024-06-01'
    );
    assert.equal(r.mode, 'lmp-and-due');
    assert.equal(r.dueDateIso, '2024-09-01');
    assert.equal(r.eddComputedFromLmp, false);
  });

});

{
  const example = calculatePregnancyCountdown(
    WORKED_EXAMPLE.inputs.lmpIso,
    WORKED_EXAMPLE.inputs.dueIso,
    WORKED_EXAMPLE.inputs.asOfIso,
  );
  assert.equal(example.mode, WORKED_EXAMPLE.outputs.mode);
  assert.equal(example.dueDateIso, WORKED_EXAMPLE.outputs.dueDateIso);
  assert.equal(example.elapsedDays, WORKED_EXAMPLE.outputs.elapsedDays);
  assert.equal(example.completedWeeks, WORKED_EXAMPLE.outputs.completedWeeks);
  assert.equal(
    example.remainingDaysInWeek,
    WORKED_EXAMPLE.outputs.remainingDaysInWeek,
  );
  assert.equal(
    example.gestationalLabel,
    WORKED_EXAMPLE.outputs.gestationalLabel,
  );
  assert.equal(example.daysRemaining, WORKED_EXAMPLE.outputs.daysRemaining);
  assert.equal(example.status, WORKED_EXAMPLE.outputs.status);
  assert.equal(example.primaryLabel, WORKED_EXAMPLE.outputs.primaryLabel);
  assert.ok(
    Math.abs(example.progressPercent - WORKED_EXAMPLE.outputs.progressPercent) <
      1e-6,
  );
  assert.equal(
    example.eddComputedFromLmp,
    WORKED_EXAMPLE.outputs.eddComputedFromLmp,
  );
}
