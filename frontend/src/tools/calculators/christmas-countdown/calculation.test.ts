import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateDaysUntilChristmas,
  christmasWeekdayName,
  getChristmasDate,
  getNextChristmas,
} from './calculation';
import { evaluateChristmasCountdown } from './validation';

describe('christmas-countdown-calculator', () => {
  it('table fixtures', () => {
    const cases: Array<[string, string, number]> = [
      ['2026-12-04', '2026-12-25', 21],
      ['2026-12-24', '2026-12-25', 1],
      ['2026-12-25', '2026-12-25', 0],
      ['2026-12-26', '2027-12-25', 364],
      ['2026-12-31', '2027-12-25', 359],
      ['2027-01-01', '2027-12-25', 358],
      ['2026-01-01', '2026-12-25', 358],
      ['2026-02-28', '2026-12-25', 300],
      ['2024-02-29', '2024-12-25', 300],
      ['2024-03-01', '2024-12-25', 299],
      ['2023-12-26', '2024-12-25', 365],
    ];
    for (const [from, target, days] of cases) {
      assert.equal(getNextChristmas(from), target);
      const r = calculateDaysUntilChristmas(from);
      assert.equal(r.targetDateIso, target);
      assert.equal(r.totalDays, days);
    }
  });

  it('getChristmasDate and weekday are dynamic', () => {
    assert.equal(getChristmasDate(2026), '2026-12-25');
    assert.equal(christmasWeekdayName('2026-12-25'), 'Friday');
    assert.equal(christmasWeekdayName('2025-12-25'), 'Thursday');
  });

  it('labels: today, singular, plural, next year', () => {
    assert.equal(
      calculateDaysUntilChristmas('2026-12-25').primaryLabel,
      'Christmas is today! 🎄🎁'
    );
    assert.match(
      calculateDaysUntilChristmas('2026-12-24').primaryLabel,
      /Only 1 day until Christmas!/
    );
    assert.match(
      calculateDaysUntilChristmas('2026-12-04').primaryLabel,
      /Only 21 days until Christmas!/
    );
    assert.match(
      calculateDaysUntilChristmas('2026-12-26').primaryLabel,
      /Only 364 days until Christmas 2027!/
    );
  });

  it('validation empty / ok', () => {
    const empty = evaluateChristmasCountdown({ fromDate: '' });
    assert.ok(empty.errors.fromDate);
    assert.equal(empty.result, null);
    const ok = evaluateChristmasCountdown({ fromDate: '2026-12-04' });
    assert.equal(ok.result?.totalDays, 21);
  });
});

import { WORKED_EXAMPLE } from './worked-example';

{
  const r = calculateDaysUntilChristmas(WORKED_EXAMPLE.inputs.fromDate);
  assert.equal(r.totalDays, WORKED_EXAMPLE.outputs.totalDays);
  assert.equal(r.targetDateIso, WORKED_EXAMPLE.outputs.targetDateIso);
  assert.equal(r.targetYear, WORKED_EXAMPLE.outputs.targetYear);
  assert.equal(r.fromLabel, WORKED_EXAMPLE.outputs.fromLabel);
  assert.equal(r.targetLabel, WORKED_EXAMPLE.outputs.targetLabel);
  assert.equal(r.weekdayLabel, WORKED_EXAMPLE.outputs.weekdayLabel);
  assert.equal(r.primaryLabel, WORKED_EXAMPLE.outputs.primaryLabel);
}
