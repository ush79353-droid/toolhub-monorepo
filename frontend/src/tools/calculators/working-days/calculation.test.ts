import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateWorkingDays,
  calculateWorkingDaysBetween,
} from './calculation';
import { createBlankInput, createEmptyInput, MAX_HOLIDAYS } from './types';
import { evaluateWorkingDays } from './validation';

describe('working-days', () => {
  it('Aug 2022 exclude weekends inclusive = 23', () => {
    const r = calculateWorkingDays(
      '2022-08-01',
      '2022-08-31',
      true,
      'exclude-weekends',
      []
    );
    assert.equal(r.totalCalendarDays, 31);
    assert.equal(r.weekendDays, 8);
    assert.equal(r.businessDays, 23);
  });

  it('Aug 1–7 2022: all / weekends / Sundays-only', () => {
    assert.equal(
      calculateWorkingDaysBetween(
        '2022-08-01',
        '2022-08-07',
        true,
        'all-days',
        []
      ).businessDays,
      7
    );
    assert.equal(
      calculateWorkingDays(
        '2022-08-01',
        '2022-08-07',
        true,
        'exclude-weekends',
        []
      ).businessDays,
      5
    );
    assert.equal(
      calculateWorkingDays(
        '2022-08-01',
        '2022-08-07',
        true,
        'exclude-sundays',
        []
      ).businessDays,
      6
    );
  });

  it('exclude end date Mon–Fri Aug 1–5 → 4', () => {
    assert.equal(
      calculateWorkingDays(
        '2022-08-01',
        '2022-08-05',
        false,
        'exclude-weekends',
        []
      ).businessDays,
      4
    );
  });

  it('holiday Wed Aug 3 subtracts once; Sat holiday does not double-count', () => {
    assert.equal(
      calculateWorkingDays(
        '2022-08-01',
        '2022-08-05',
        true,
        'exclude-weekends',
        ['2022-08-03']
      ).businessDays,
      4
    );
    const sat = calculateWorkingDays(
      '2022-08-01',
      '2022-08-07',
      true,
      'exclude-weekends',
      ['2022-08-06']
    );
    assert.equal(sat.businessDays, 5);
    assert.equal(sat.holidayCount, 0);
  });

  it('December 2022 Mon–Fri = 22 working days', () => {
    const r = calculateWorkingDays(
      '2022-12-01',
      '2022-12-31',
      true,
      'exclude-weekends',
      []
    );
    assert.equal(r.totalCalendarDays, 31);
    assert.equal(r.weekendDays, 9);
    assert.equal(r.businessDays, 22);
  });

  it('evaluate defaults and validation', () => {
    assert.equal(evaluateWorkingDays(createBlankInput()).result, null);
    const empty = evaluateWorkingDays(createEmptyInput('2022-08-01'));
    assert.ok(empty.errors.endDate);
    assert.equal(empty.result, null);

    const ok = evaluateWorkingDays({
      ...createEmptyInput('2022-08-01'),
      endDate: '2022-08-31',
      includeEndDate: true,
      mode: 'exclude-weekends',
      holidays: ['', '', '', '', ''],
    });
    assert.equal(ok.result?.businessDays, 23);
    assert.equal(MAX_HOLIDAYS, 50);
  });
});
