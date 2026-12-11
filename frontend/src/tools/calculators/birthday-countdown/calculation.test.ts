import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateRemainingTime,
  getNextBirthday,
  parseLocalDateTime,
} from './calculation';
import { createEmptyInput, toDatetimeLocalValue } from './types';
import { evaluateBirthdayCountdown } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('birthday-countdown', () => {
  it('seven days exact', () => {
    const from = parseLocalDateTime('2026-12-03T17:00:00')!;
    const to = parseLocalDateTime('2026-12-10T17:00:00')!;
    const r = calculateRemainingTime(from, to);
    assert.equal(r.days, 7);
    assert.equal(r.hours, 0);
    assert.equal(r.minutes, 0);
    assert.equal(r.seconds, 0);
    assert.equal(r.isExpired, false);
  });

  it('one hour / one minute / one second', () => {
    const base = parseLocalDateTime('2026-06-01T12:00:00')!;
    assert.equal(
      calculateRemainingTime(base, base + 3600_000).hours,
      1
    );
    assert.equal(
      calculateRemainingTime(base, base + 60_000).minutes,
      1
    );
    assert.equal(
      calculateRemainingTime(base, base + 1000).seconds,
      1
    );
  });

  it('same timestamp → expired Happy Birthday', () => {
    const t = parseLocalDateTime('2026-06-01T12:00:00')!;
    const r = calculateRemainingTime(t, t);
    assert.equal(r.isExpired, true);
    assert.equal(r.days, 0);
    assert.equal(r.formattedCountdown, 'Happy Birthday!');
  });

  it('past target → expired non-negative', () => {
    const from = parseLocalDateTime('2026-06-02T12:00:00')!;
    const to = parseLocalDateTime('2026-06-01T12:00:00')!;
    const r = calculateRemainingTime(from, to);
    assert.equal(r.isExpired, true);
    assert.equal(r.totalMilliseconds, 0);
  });

  it('year transition Dec 31 → Jan 1', () => {
    const from = parseLocalDateTime('2026-12-31T12:00:00')!;
    const to = parseLocalDateTime('2027-01-01T12:00:00')!;
    const r = calculateRemainingTime(from, to);
    assert.equal(r.days, 1);
  });

  it('getNextBirthday later this year', () => {
    const from = new Date(2026, 0, 10, 9, 0, 0); // Jan 10
    const next = getNextBirthday(6, 15, from); // Jun 15
    assert.equal(next.getFullYear(), 2026);
    assert.equal(next.getMonth(), 5);
    assert.equal(next.getDate(), 15);
  });

  it('getNextBirthday already passed → next year', () => {
    const from = new Date(2026, 7, 1, 9, 0, 0); // Aug 1
    const next = getNextBirthday(6, 15, from);
    assert.equal(next.getFullYear(), 2027);
  });

  it('Feb 29 in non-leap → Feb 28', () => {
    const from = new Date(2025, 0, 1, 0, 0, 0);
    const next = getNextBirthday(2, 29, from);
    assert.equal(next.getFullYear(), 2025);
    assert.equal(next.getMonth(), 1);
    assert.equal(next.getDate(), 28);
  });

  it('Feb 29 in leap year keeps 29', () => {
    const from = new Date(2024, 0, 1, 0, 0, 0);
    const next = getNextBirthday(2, 29, from);
    assert.equal(next.getFullYear(), 2024);
    assert.equal(next.getDate(), 29);
  });

  it('birthday today still ahead keeps this year', () => {
    const from = new Date(2026, 5, 15, 9, 0, 0);
    const next = getNextBirthday(6, 15, from, {
      hour: 18,
      minute: 0,
      second: 0,
    });
    assert.equal(next.getFullYear(), 2026);
    assert.equal(next.getHours(), 18);
  });

  it('parse rejects invalid calendar date', () => {
    assert.equal(parseLocalDateTime('2026-02-30T12:00'), null);
  });

  it('evaluate empty', () => {
    const { result, errors } = evaluateBirthdayCountdown(createEmptyInput());
    assert.equal(result, null);
    assert.ok(errors.fromIsoLocal);
    assert.ok(errors.toIsoLocal);
  });

  it('evaluate valid custom countdown', () => {
    const from = new Date(2026, 5, 1, 12, 0, 0);
    const to = new Date(2026, 5, 8, 12, 0, 0);
    const { result, errors } = evaluateBirthdayCountdown({
      fromIsoLocal: toDatetimeLocalValue(from),
      toIsoLocal: toDatetimeLocalValue(to),
      fromFollowsNow: false,
    });
    assert.deepEqual(errors, {});
    assert.ok(result);
    assert.equal(result!.days, 7);
    assert.equal(result!.isExpired, false);
  });

  it('worked example matches engine', () => {
    const fromMs = parseLocalDateTime(WORKED_EXAMPLE.inputs.fromIsoLocal)!;
    const toMs = parseLocalDateTime(WORKED_EXAMPLE.inputs.toIsoLocal)!;
    const example = calculateRemainingTime(fromMs, toMs);
    assert.equal(example.totalMilliseconds, WORKED_EXAMPLE.outputs.totalMilliseconds);
    assert.equal(example.totalSeconds, WORKED_EXAMPLE.outputs.totalSeconds);
    assert.ok(Math.abs(example.totalDays - WORKED_EXAMPLE.outputs.totalDays) < 1e-6);
    assert.equal(example.days, WORKED_EXAMPLE.outputs.days);
    assert.equal(example.hours, WORKED_EXAMPLE.outputs.hours);
    assert.equal(example.minutes, WORKED_EXAMPLE.outputs.minutes);
    assert.equal(example.seconds, WORKED_EXAMPLE.outputs.seconds);
    assert.equal(example.isExpired, WORKED_EXAMPLE.outputs.isExpired);
    assert.equal(example.isValid, WORKED_EXAMPLE.outputs.isValid);
    assert.equal(example.formattedCountdown, WORKED_EXAMPLE.outputs.formattedCountdown);
    assert.equal(example.statusMessage, WORKED_EXAMPLE.outputs.statusMessage);
  });
});
