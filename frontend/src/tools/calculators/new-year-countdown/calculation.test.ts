import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateNewYearCountdown,
  getNextNewYearMs,
  localDatetime,
  parseLocalDateTime,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateNewYearCountdown } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('new-year-countdown', () => {
  it('Dec 4 2026 → Jan 1 2027', () => {
    const fromMs = parseLocalDateTime(localDatetime(2026, 12, 4, 12, 0, 0))!;
    const target = getNextNewYearMs(fromMs);
    const t = new Date(target);
    assert.equal(t.getFullYear(), 2027);
    assert.equal(t.getMonth(), 0);
    assert.equal(t.getDate(), 1);
    assert.equal(t.getHours(), 0);
    assert.equal(t.getMinutes(), 0);
    assert.equal(t.getSeconds(), 0);
  });

  it('exactly Jan 1 midnight advances to next year', () => {
    const fromMs = parseLocalDateTime(localDatetime(2027, 1, 1, 0, 0, 0))!;
    const target = getNextNewYearMs(fromMs);
    assert.equal(new Date(target).getFullYear(), 2028);
  });

  it('Jan 1 00:00:01 advances to next year', () => {
    const fromMs = parseLocalDateTime(localDatetime(2027, 1, 1, 0, 0, 1))!;
    assert.equal(new Date(getNextNewYearMs(fromMs)).getFullYear(), 2028);
  });

  it('Dec 4 2026 midnight → Jan 1 2027 = 28 days', () => {
    const fromMs = parseLocalDateTime(localDatetime(2026, 12, 4, 0, 0, 0))!;
    const r = calculateNewYearCountdown(fromMs);
    assert.equal(r.targetYear, 2027);
    assert.equal(r.days, 28);
    assert.equal(r.hours, 0);
    assert.equal(r.minutes, 0);
    assert.equal(r.seconds, 0);
    assert.equal(r.isCelebration, false);
  });

  it('never returns negative units', () => {
    const fromMs = parseLocalDateTime(localDatetime(2030, 6, 15, 8, 30, 0))!;
    const r = calculateNewYearCountdown(fromMs);
    assert.ok(r.days >= 0);
    assert.ok(r.hours >= 0);
    assert.ok(r.minutes >= 0);
    assert.ok(r.seconds >= 0);
    assert.ok(r.totalMilliseconds >= 0);
    assert.equal(r.targetYear, 2031);
  });

  it('evaluate works with empty-input defaults shape', () => {
    const ok = evaluateNewYearCountdown({
      ...createEmptyInput(new Date(2026, 11, 4, 12, 0, 0)),
      fromFollowsNow: false,
    });
    assert.ok(ok.result);
    assert.equal(ok.result!.targetYear, 2027);
  });

  it('rejects blank From', () => {
    const e = evaluateNewYearCountdown({
      fromIsoLocal: '',
      fromFollowsNow: false,
    });
    assert.equal(e.result, null);
    assert.ok(e.errors.fromIsoLocal);
  });

  it('last second floors to celebration zeros', () => {
    // 500 ms before Jan 1 2027 local
    const target = new Date(2027, 0, 1, 0, 0, 0, 0).getTime();
    const r = calculateNewYearCountdown(target - 500);
    assert.equal(r.days, 0);
    assert.equal(r.hours, 0);
    assert.equal(r.minutes, 0);
    assert.equal(r.seconds, 0);
    assert.equal(r.isCelebration, true);
  });
});

{
  const fromMs = parseLocalDateTime(WORKED_EXAMPLE.inputs.fromIsoLocal);
  assert.ok(fromMs !== null);
  const example = calculateNewYearCountdown(fromMs);
  assert.equal(example.targetYear, WORKED_EXAMPLE.outputs.targetYear);
  assert.equal(example.days, WORKED_EXAMPLE.outputs.days);
  assert.equal(example.hours, WORKED_EXAMPLE.outputs.hours);
  assert.equal(example.minutes, WORKED_EXAMPLE.outputs.minutes);
  assert.equal(example.seconds, WORKED_EXAMPLE.outputs.seconds);
  assert.equal(example.totalMilliseconds, WORKED_EXAMPLE.outputs.totalMilliseconds);
  assert.equal(example.formattedResult, WORKED_EXAMPLE.outputs.formattedResult);
  assert.equal(example.targetLabel, WORKED_EXAMPLE.outputs.targetLabel);
  assert.equal(example.isCelebration, WORKED_EXAMPLE.outputs.isCelebration);
}
