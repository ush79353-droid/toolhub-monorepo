import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateExactAge, calculateHowOldWasI } from './calculation';
import { createEmptyInput } from './types';
import { evaluateHowOldWasI } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('how-old-was-i-calculator', () => {
  it('same day = 0/0/0', () => {
    const r = calculateHowOldWasI('2000-01-01', '2000-01-01', 'ymd');
    assert.equal(r.years, 0);
    assert.equal(r.months, 0);
    assert.equal(r.days, 0);
    assert.equal(r.totalDays, 0);
  });

  it('exact one year anniversary', () => {
    const r = calculateHowOldWasI('2000-01-15', '2001-01-15', 'ymd');
    assert.equal(r.years, 1);
    assert.equal(r.months, 0);
    assert.equal(r.days, 0);
  });

  it('one month later', () => {
    const r = calculateHowOldWasI('2000-01-15', '2000-02-15', 'ymd');
    assert.equal(r.years, 0);
    assert.equal(r.months, 1);
    assert.equal(r.days, 0);
  });

  it('five days later', () => {
    const r = calculateHowOldWasI('2000-01-15', '2000-01-20', 'ymd');
    assert.equal(r.years, 0);
    assert.equal(r.months, 0);
    assert.equal(r.days, 5);
  });

  it('1983-01-15 → 2010-01-20 = 27y 0m 5d', () => {
    const exact = calculateExactAge('1983-01-15', '2010-01-20');
    assert.equal(exact.years, 27);
    assert.equal(exact.months, 0);
    assert.equal(exact.days, 5);
    const r = calculateHowOldWasI('1983-01-15', '2010-01-20', 'ymd');
    assert.equal(r.primaryLabel, '27 years / 0 months / 5 days');
  });

  it('total months format', () => {
    const r = calculateHowOldWasI('2000-01-15', '2001-01-15', 'months');
    assert.equal(r.totalMonths, 12);
    assert.match(r.primaryLabel, /12 months/);
  });

  it('total weeks format', () => {
    const r = calculateHowOldWasI('2026-01-01', '2026-01-15', 'weeks');
    assert.equal(r.totalDays, 14);
    assert.equal(r.completeWeeks, 2);
  });

  it('total days format', () => {
    const r = calculateHowOldWasI('2020-01-01', '2021-01-01', 'days');
    assert.equal(r.totalDays, 366);
  });

  it('Jan 31 → Feb 28 = 0y 0m 28d', () => {
    const r = calculateHowOldWasI('2024-01-31', '2024-02-28', 'ymd');
    assert.equal(r.years, 0);
    assert.equal(r.months, 0);
    assert.equal(r.days, 28);
  });

  it('Feb 29 birthday → Mar 1 non-leap anniversary convention', () => {
    const r = calculateHowOldWasI('2016-02-29', '2017-03-01', 'ymd');
    assert.equal(r.years, 1);
    assert.equal(r.months, 0);
    assert.equal(r.days, 0);
  });

  it('validation rejects calculate-on before birth', () => {
    const { errors, result } = evaluateHowOldWasI({
      dateOfBirth: '2010-01-01',
      calculateOn: '2009-01-01',
      format: 'ymd',
    });
    assert.ok(errors.calculateOn);
    assert.equal(result, null);
  });

  it('empty birth errors', () => {
    const { errors, result } = evaluateHowOldWasI({
      ...createEmptyInput('2010-01-20'),
      dateOfBirth: '',
    });
    assert.ok(errors.dateOfBirth);
    assert.equal(result, null);
  });

  it('format switch via evaluate', () => {
    const base = {
      dateOfBirth: '1983-01-15',
      calculateOn: '2010-01-20',
      format: 'ymd' as const,
    };
    const ymd = evaluateHowOldWasI(base);
    assert.equal(ymd.result?.years, 27);
    const days = evaluateHowOldWasI({ ...base, format: 'days' });
    assert.ok((days.result?.totalDays ?? 0) > 9000);
  });
});

{
  const r = calculateHowOldWasI(
    WORKED_EXAMPLE.inputs.dateOfBirth,
    WORKED_EXAMPLE.inputs.calculateOn,
    WORKED_EXAMPLE.inputs.format,
  );
  assert.equal(r.years, WORKED_EXAMPLE.outputs.years);
  assert.equal(r.months, WORKED_EXAMPLE.outputs.months);
  assert.equal(r.days, WORKED_EXAMPLE.outputs.days);
  assert.equal(r.totalMonths, WORKED_EXAMPLE.outputs.totalMonths);
  assert.equal(r.totalDays, WORKED_EXAMPLE.outputs.totalDays);
  assert.equal(r.completeWeeks, WORKED_EXAMPLE.outputs.completeWeeks);
  assert.equal(r.remainingDays, WORKED_EXAMPLE.outputs.remainingDays);
  assert.equal(r.format, WORKED_EXAMPLE.outputs.format);
  assert.equal(r.primaryLabel, WORKED_EXAMPLE.outputs.primaryLabel);
  assert.equal(r.exactAgeLabel, WORKED_EXAMPLE.outputs.exactAgeLabel);
  assert.equal(r.birthDateLabel, WORKED_EXAMPLE.outputs.birthDateLabel);
  assert.equal(r.calculateOnLabel, WORKED_EXAMPLE.outputs.calculateOnLabel);
}
