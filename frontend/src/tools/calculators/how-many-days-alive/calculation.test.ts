import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateDaysAlive, calculateTotalDays } from './calculation';
import { createEmptyInput } from './types';
import { evaluateDaysAlive } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('how-many-days-alive-calculator', () => {
  it('adjacent days = 1', () => {
    assert.equal(calculateTotalDays('2026-01-01', '2026-01-02', false), 1);
  });

  it('same day = 0', () => {
    assert.equal(calculateTotalDays('2026-01-01', '2026-01-01', false), 0);
  });

  it('leap Feb 28→Mar 1 2024 = 2', () => {
    assert.equal(calculateTotalDays('2024-02-28', '2024-03-01', false), 2);
  });

  it('non-leap Feb 28→Mar 1 2023 = 1', () => {
    assert.equal(calculateTotalDays('2023-02-28', '2023-03-01', false), 1);
  });

  it('2000 leap year span = 366', () => {
    assert.equal(calculateTotalDays('2000-01-01', '2001-01-01', false), 366);
  });

  it('2020 leap year span = 366', () => {
    assert.equal(calculateTotalDays('2020-01-01', '2021-01-01', false), 366);
  });

  it('2025 non-leap span = 365', () => {
    assert.equal(calculateTotalDays('2025-01-01', '2026-01-01', false), 365);
  });

  it('Feb 28 2000 → Jul 21 2026 verified programmatically', () => {
    const days = calculateTotalDays('2000-02-28', '2026-07-21', false);
    const r = calculateDaysAlive('2000-02-28', '2026-07-21');
    assert.equal(r.totalDays, days);
    assert.ok(days > 9000 && days < 10000);
    // Locked expected from production engine (exclusive UTC days).
    // Brief claimed 9,631 — verified count is 9,640.
    assert.equal(days, 9640);
  });

  it('weeks breakdown', () => {
    const r = calculateDaysAlive('2026-01-01', '2026-01-15');
    assert.equal(r.totalDays, 14);
    assert.equal(r.completeWeeks, 2);
    assert.equal(r.remainingDays, 0);
  });

  it('validation rejects calculate-on before birth', () => {
    const { errors, result } = evaluateDaysAlive({
      dateOfBirth: '2020-01-01',
      calculateOn: '2019-01-01',
    });
    assert.ok(errors.calculateOn);
    assert.equal(result, null);
  });

  it('validation rejects empty birth', () => {
    const { errors, result } = evaluateDaysAlive({
      ...createEmptyInput('2026-07-21'),
      dateOfBirth: '',
    });
    assert.ok(errors.dateOfBirth);
    assert.equal(result, null);
  });

  it('valid evaluate', () => {
    const { result, errors } = evaluateDaysAlive({
      dateOfBirth: '2020-01-01',
      calculateOn: '2021-01-01',
    });
    assert.deepEqual(errors, {});
    assert.equal(result?.totalDays, 366);
  });
});

{
  const r = calculateDaysAlive(
    WORKED_EXAMPLE.inputs.dateOfBirth,
    WORKED_EXAMPLE.inputs.calculateOn,
  );
  assert.equal(r.totalDays, WORKED_EXAMPLE.outputs.totalDays);
  assert.equal(r.completeWeeks, WORKED_EXAMPLE.outputs.completeWeeks);
  assert.equal(r.remainingDays, WORKED_EXAMPLE.outputs.remainingDays);
  assert.equal(r.calendarYears, WORKED_EXAMPLE.outputs.calendarYears);
  assert.equal(r.calendarMonths, WORKED_EXAMPLE.outputs.calendarMonths);
  assert.equal(
    r.calendarDaysRemainder,
    WORKED_EXAMPLE.outputs.calendarDaysRemainder,
  );
  assert.equal(r.totalMonths, WORKED_EXAMPLE.outputs.totalMonths);
  assert.equal(r.primaryLabel, WORKED_EXAMPLE.outputs.primaryLabel);
  assert.equal(r.exactAgeLabel, WORKED_EXAMPLE.outputs.exactAgeLabel);
  assert.equal(r.birthDateLabel, WORKED_EXAMPLE.outputs.birthDateLabel);
  assert.equal(r.calculateOnLabel, WORKED_EXAMPLE.outputs.calculateOnLabel);
}
