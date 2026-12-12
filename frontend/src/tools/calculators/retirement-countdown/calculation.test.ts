import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateFullMonths,
  calculateFullYears,
  calculateRemainingDays,
  calculateRemainingHours,
  calculateRetirementCountdown,
  formatCountdownResult,
  getRetirementCountdownMessage,
  parseLocalDateTime,
  validateRetirementDates,
} from './calculation';
import { createBlankInput, createEmptyInput } from './types';
import { evaluateRetirementCountdown } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function ms(iso: string): number {
  const v = parseLocalDateTime(iso);
  assert.ok(v != null, iso);
  return v!;
}

describe('retirement-countdown', () => {
  it('10 calendar years / 1 year / 6 months / 1 month / 7 days / 1 hour', () => {
    const ten = calculateRetirementCountdown(
      ms('2026-01-01T00:00:00'),
      ms('2036-01-01T00:00:00')
    );
    assert.equal(ten.years, 10);
    assert.equal(ten.months, 0);
    assert.equal(ten.calendarDays, 0);
    assert.equal(ten.isPast, false);

    assert.equal(
      calculateFullYears(ms('2026-01-01T00:00:00'), ms('2027-01-01T00:00:00')),
      1
    );
    assert.equal(
      calculateFullMonths(ms('2026-01-01T00:00:00'), ms('2026-07-01T00:00:00')),
      6
    );
    assert.equal(
      calculateFullMonths(ms('2026-01-01T00:00:00'), ms('2026-02-01T00:00:00')),
      1
    );
    assert.equal(
      calculateRemainingDays(
        ms('2026-01-01T00:00:00'),
        ms('2026-01-08T00:00:00')
      ),
      7
    );
    assert.equal(
      calculateRemainingHours(
        ms('2026-01-01T10:00:00'),
        ms('2026-01-01T11:00:00')
      ),
      1
    );
  });

  it('Aug 31 2026 → Oct 31 2035 calendar', () => {
    const r = calculateRetirementCountdown(
      ms('2026-08-31T00:00:00'),
      ms('2035-10-31T00:00:00')
    );
    assert.equal(r.years, 9);
    assert.equal(r.months, 2);
    assert.equal(r.calendarDays, 0);
  });

  it('leap year spans', () => {
    const normal = calculateRetirementCountdown(
      ms('2025-02-28T00:00:00'),
      ms('2025-03-01T00:00:00')
    );
    assert.equal(normal.days, 1);

    const toLeap = calculateRetirementCountdown(
      ms('2024-02-28T00:00:00'),
      ms('2024-02-29T00:00:00')
    );
    assert.equal(toLeap.days, 1);

    const fromLeap = calculateRetirementCountdown(
      ms('2024-02-29T00:00:00'),
      ms('2024-03-01T00:00:00')
    );
    assert.equal(fromLeap.days, 1);

    const decade = calculateRetirementCountdown(
      ms('2024-01-01T00:00:00'),
      ms('2034-01-01T00:00:00')
    );
    assert.equal(decade.years, 10);
    // 2024, 2028, 2032 leap days → 3652 days + 3 = 3653? 10*365=3650 + 3 leap = 3653
    assert.equal(decade.days, 3653);
  });

  it('past retirement shows arrived message (no future countdown wording)', () => {
    const r = calculateRetirementCountdown(
      ms('2030-01-01T12:00:00'),
      ms('2025-01-01T12:00:00')
    );
    assert.equal(r.isPast, true);
    assert.equal(r.formattedResult, 'Your retirement date has arrived.');
    assert.equal(
      getRetirementCountdownMessage(r),
      'Your retirement date has arrived.'
    );
    assert.match(formatCountdownResult(r), /arrived/i);
  });

  it('identical → zero', () => {
    const r = calculateRetirementCountdown(
      ms('2026-06-15T08:00:00'),
      ms('2026-06-15T08:00:00')
    );
    assert.equal(r.isZero, true);
    assert.equal(r.totalSeconds, 0);
  });

  it('boundaries: one day / one hour ahead / year / Dec→Jan', () => {
    const day = calculateRetirementCountdown(
      ms('2026-01-01T00:00:00'),
      ms('2026-01-02T00:00:00')
    );
    assert.equal(day.days, 1);

    const hour = calculateRetirementCountdown(
      ms('2026-01-01T00:00:00'),
      ms('2026-01-01T01:00:00')
    );
    assert.equal(hour.hours, 1);

    const year = calculateRetirementCountdown(
      ms('2026-03-15T09:00:00'),
      ms('2027-03-15T09:00:00')
    );
    assert.equal(year.years, 1);
    assert.equal(year.months, 0);

    const nye = calculateRetirementCountdown(
      ms('2026-12-31T23:00:00'),
      ms('2027-01-01T01:00:00')
    );
    assert.equal(nye.hours, 2);
  });

  it('end-of-month calendar month', () => {
    const r = calculateRetirementCountdown(
      ms('2026-01-31T12:00:00'),
      ms('2026-02-28T12:00:00')
    );
    assert.equal(r.years, 0);
    assert.equal(r.months, 0);
    assert.equal(r.calendarDays, 28);
  });

  it('validateRetirementDates + evaluate', () => {
    assert.equal(validateRetirementDates('', '').ok, false);
    assert.equal(validateRetirementDates('2026-01-01T00:00', '').ok, false);
    const bad = validateRetirementDates('not-a-date', '2026-01-02T00:00');
    assert.equal(bad.ok, false);

    const ok = validateRetirementDates(
      '2026-01-01T00:00:00',
      '2036-01-01T00:00:00'
    );
    assert.equal(ok.ok, true);

    assert.equal(evaluateRetirementCountdown(createBlankInput()).result, null);
    const empty = evaluateRetirementCountdown(
      createEmptyInput(new Date(2026, 0, 1))
    );
    assert.ok(empty.errors.toIsoLocal);
    assert.equal(empty.result, null);

    const full = evaluateRetirementCountdown({
      fromIsoLocal: '2026-01-01T00:00:00',
      toIsoLocal: '2027-01-01T00:00:00',
      fromFollowsNow: false,
    });
    assert.equal(full.result?.years, 1);
  });

  it('rejects invalid calendar dates', () => {
    assert.equal(parseLocalDateTime('2026-02-30T00:00:00'), null);
    assert.ok(parseLocalDateTime('2024-02-29T00:00:00') != null);
  });
});

{
  const example = calculateRetirementCountdown(
    ms(WORKED_EXAMPLE.inputs.fromIso),
    ms(WORKED_EXAMPLE.inputs.toIso),
  );
  assert.equal(example.isValid, WORKED_EXAMPLE.outputs.isValid);
  assert.equal(example.isPast, WORKED_EXAMPLE.outputs.isPast);
  assert.equal(example.isZero, WORKED_EXAMPLE.outputs.isZero);
  assert.equal(
    example.totalMilliseconds,
    WORKED_EXAMPLE.outputs.totalMilliseconds,
  );
  assert.equal(example.totalDays, WORKED_EXAMPLE.outputs.totalDays);
  assert.equal(example.days, WORKED_EXAMPLE.outputs.days);
  assert.equal(example.years, WORKED_EXAMPLE.outputs.years);
  assert.equal(example.months, WORKED_EXAMPLE.outputs.months);
  assert.equal(example.calendarDays, WORKED_EXAMPLE.outputs.calendarDays);
  assert.equal(example.hours, WORKED_EXAMPLE.outputs.hours);
  assert.equal(example.minutes, WORKED_EXAMPLE.outputs.minutes);
  assert.equal(example.seconds, WORKED_EXAMPLE.outputs.seconds);
  assert.equal(example.weeks, WORKED_EXAMPLE.outputs.weeks);
  assert.equal(
    example.remainingDaysAfterWeeks,
    WORKED_EXAMPLE.outputs.remainingDaysAfterWeeks,
  );
  assert.equal(
    example.formattedResult,
    WORKED_EXAMPLE.outputs.formattedResult,
  );
}

console.log('retirement-countdown calculation.test.ts: ok');
