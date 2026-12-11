import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateDayCountdown, isValidDate } from './calculation';
import { evaluateDayCountdown } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('day-countdown calculation', () => {
  it('Sep 1 → Sep 20 2026 = 19 days remaining', () => {
    const r = calculateDayCountdown('2026-09-01', '2026-09-20');
    assert.equal(r.signedDays, 19);
    assert.equal(r.absoluteDays, 19);
    assert.equal(r.direction, 'future');
    assert.match(r.primaryLabel, /19 days remaining/);
  });

  it('same day → 0', () => {
    const r = calculateDayCountdown('2026-09-01', '2026-09-01');
    assert.equal(r.signedDays, 0);
    assert.equal(r.direction, 'same-day');
    assert.equal(r.primaryLabel, '0 days');
  });

  it('one-day and seven-day spans', () => {
    assert.equal(
      calculateDayCountdown('2026-01-01', '2026-01-02').signedDays,
      1
    );
    assert.equal(
      calculateDayCountdown('2026-01-01', '2026-01-08').signedDays,
      7
    );
  });

  it('Halloween → New Year Eve = 61 days', () => {
    const r = calculateDayCountdown('2026-10-31', '2026-12-31');
    assert.equal(r.signedDays, 61);
    assert.equal(r.direction, 'future');
  });

  it('past To keeps signed negative (not silently positive)', () => {
    const r = calculateDayCountdown('2026-09-20', '2026-09-01');
    assert.equal(r.signedDays, -19);
    assert.equal(r.absoluteDays, 19);
    assert.equal(r.direction, 'past');
    assert.match(r.primaryLabel, /19 days elapsed/);
  });

  it('leap day between dates is included', () => {
    const r = calculateDayCountdown('2024-02-28', '2024-03-01');
    assert.equal(r.signedDays, 2);
    assert.equal(isValidDate('2024-02-29'), true);
    assert.equal(isValidDate('2025-02-29'), false);
  });

  it('year boundary Dec 31 → Jan 1', () => {
    const r = calculateDayCountdown('2025-12-31', '2026-01-01');
    assert.equal(r.signedDays, 1);
  });

  it('month-end Jan 31 → Mar 1 non-leap', () => {
    const r = calculateDayCountdown('2025-01-31', '2025-03-01');
    assert.equal(r.signedDays, 29);
  });

  it('validation: empty / invalid / happy path', () => {
    const empty = evaluateDayCountdown({ fromDate: '', toDate: '' });
    assert.ok(empty.errors.fromDate);
    assert.ok(empty.errors.toDate);
    assert.equal(empty.result, null);

    const bad = evaluateDayCountdown({
      fromDate: '2025-02-29',
      toDate: '2026-01-01',
    });
    assert.ok(bad.errors.fromDate);

    const ok = evaluateDayCountdown({
      fromDate: '2026-09-01',
      toDate: '2026-09-20',
    });
    assert.equal(ok.result?.absoluteDays, 19);
  });

  it('worked example matches engine', () => {
    const worked = calculateDayCountdown(
      WORKED_EXAMPLE.inputs.fromIso,
      WORKED_EXAMPLE.inputs.toIso
    );
    assert.equal(worked.signedDays, WORKED_EXAMPLE.outputs.signedDays);
    assert.equal(worked.absoluteDays, WORKED_EXAMPLE.outputs.absoluteDays);
    assert.equal(worked.direction, WORKED_EXAMPLE.outputs.direction);
    assert.equal(worked.fromLabel, WORKED_EXAMPLE.outputs.fromLabel);
    assert.equal(worked.toLabel, WORKED_EXAMPLE.outputs.toLabel);
    assert.equal(worked.primaryLabel, WORKED_EXAMPLE.outputs.primaryLabel);
    assert.equal(worked.directionLabel, WORKED_EXAMPLE.outputs.directionLabel);
  });
});
