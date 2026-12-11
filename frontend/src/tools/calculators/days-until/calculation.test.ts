import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateDaysUntil, isValidDate } from './calculation';
import { evaluateDaysUntil } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('days-until calculation', () => {
  it('Jan 1 → Jan 2 2024 = 1 day', () => {
    const r = calculateDaysUntil('2024-01-01', '2024-01-02');
    assert.equal(r.signedDays, 1);
    assert.equal(r.totalDays, 1);
    assert.equal(r.direction, 'future');
    assert.equal(r.primaryLabel, '1 day');
  });

  it('Sep 2 → Sep 30 2024 = 28 days', () => {
    const r = calculateDaysUntil('2024-09-02', '2024-09-30');
    assert.equal(r.signedDays, 28);
    assert.equal(r.primaryLabel, '28 days');
  });

  it('Jan 2 → May 2 2024 = 121 days', () => {
    assert.equal(
      calculateDaysUntil('2024-01-02', '2024-05-02').signedDays,
      121
    );
  });

  it('exam FAQ Sep 3 2023 → May 20 2024 = 260', () => {
    assert.equal(
      calculateDaysUntil('2023-09-03', '2024-05-20').signedDays,
      260
    );
  });

  it('Sep 9 FAQ Aug 15 → Sep 9 2023 = 25', () => {
    assert.equal(
      calculateDaysUntil('2023-08-15', '2023-09-09').signedDays,
      25
    );
  });

  it('same day → 0; past keeps signed negative', () => {
    assert.equal(
      calculateDaysUntil('2024-09-02', '2024-09-02').signedDays,
      0
    );
    const past = calculateDaysUntil('2024-09-30', '2024-09-02');
    assert.equal(past.signedDays, -28);
    assert.equal(past.isPastDate, true);
    assert.equal(past.direction, 'past');
  });

  it('leap day included', () => {
    assert.equal(
      calculateDaysUntil('2024-02-28', '2024-03-01').signedDays,
      2
    );
    assert.equal(isValidDate('2024-02-29'), true);
  });

  it('validation empty / ok', () => {
    const empty = evaluateDaysUntil({ fromDate: '', toDate: '' });
    assert.ok(empty.errors.fromDate);
    assert.ok(empty.errors.toDate);
    const ok = evaluateDaysUntil({
      fromDate: '2024-09-02',
      toDate: '2024-09-30',
    });
    assert.equal(ok.result?.totalDays, 28);
  });

  it('worked example matches engine', () => {
    const worked = calculateDaysUntil(
      WORKED_EXAMPLE.inputs.fromIso,
      WORKED_EXAMPLE.inputs.toIso,
    );
    assert.equal(worked.signedDays, WORKED_EXAMPLE.outputs.signedDays);
    assert.equal(worked.totalDays, WORKED_EXAMPLE.outputs.totalDays);
    assert.equal(worked.isPastDate, WORKED_EXAMPLE.outputs.isPastDate);
    assert.equal(worked.direction, WORKED_EXAMPLE.outputs.direction);
    assert.equal(worked.fromLabel, WORKED_EXAMPLE.outputs.fromLabel);
    assert.equal(worked.toLabel, WORKED_EXAMPLE.outputs.toLabel);
    assert.equal(worked.primaryLabel, WORKED_EXAMPLE.outputs.primaryLabel);
    assert.equal(worked.directionLabel, WORKED_EXAMPLE.outputs.directionLabel);
  });
});
