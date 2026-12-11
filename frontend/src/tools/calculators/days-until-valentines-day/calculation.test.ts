import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateDaysUntilValentinesDay,
  nextValentinesDay,
} from './calculation';
import { evaluateDaysUntilValentinesDay } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('days-until-valentines-day calculation', () => {
  it('table fixtures', () => {
    const cases: Array<[string, string, number]> = [
      ['2027-01-06', '2027-02-14', 39],
      ['2026-01-01', '2026-02-14', 44],
      ['2026-02-13', '2026-02-14', 1],
      ['2026-02-14', '2026-02-14', 0],
      ['2026-02-15', '2027-02-14', 364],
      ['2024-02-15', '2025-02-14', 365],
      ['2026-12-25', '2027-02-14', 51],
      ['2023-12-25', '2024-02-14', 51],
      ['2026-12-31', '2027-02-14', 45],
    ];
    for (const [from, target, days] of cases) {
      assert.equal(nextValentinesDay(from), target);
      const r = calculateDaysUntilValentinesDay(from);
      assert.equal(r.targetDateIso, target);
      assert.equal(r.totalDays, days);
    }
  });

  it('labels distinguish same-year vs next-year', () => {
    assert.match(
      calculateDaysUntilValentinesDay('2027-01-06').primaryLabel,
      /Only 39 days until Valentine's Day!/
    );
    assert.equal(
      calculateDaysUntilValentinesDay('2027-01-06').usesNextYear,
      false
    );
    assert.match(
      calculateDaysUntilValentinesDay('2026-02-15').primaryLabel,
      /Only 364 days until next Valentine's Day!/
    );
    assert.equal(
      calculateDaysUntilValentinesDay('2026-02-15').usesNextYear,
      true
    );
  });

  it('leap day after From and before next target is included', () => {
    // 2024-02-15 → 2025-02-14 includes Feb 29 2024 → 365
    assert.equal(
      calculateDaysUntilValentinesDay('2024-02-15').totalDays,
      365
    );
    // 2023-02-15 → 2024-02-14 ends before Feb 29 2024 → 364
    assert.equal(
      calculateDaysUntilValentinesDay('2023-02-15').totalDays,
      364
    );
    // Same-year Jan 1 → Feb 14 never includes Feb 29
    assert.equal(
      calculateDaysUntilValentinesDay('2024-01-01').totalDays,
      44
    );
    assert.equal(
      calculateDaysUntilValentinesDay('2024-03-01').totalDays,
      350
    );
  });

  it('validation empty / ok', () => {
    const empty = evaluateDaysUntilValentinesDay({ fromDate: '' });
    assert.ok(empty.errors.fromDate);
    const ok = evaluateDaysUntilValentinesDay({ fromDate: '2027-01-06' });
    assert.equal(ok.result?.totalDays, 39);
  });

  it('worked example matches engine', () => {
    const worked = calculateDaysUntilValentinesDay(
      WORKED_EXAMPLE.inputs.fromIso,
    );
    assert.equal(worked.totalDays, WORKED_EXAMPLE.outputs.totalDays);
    assert.equal(worked.targetDateIso, WORKED_EXAMPLE.outputs.targetDateIso);
    assert.equal(worked.targetYear, WORKED_EXAMPLE.outputs.targetYear);
    assert.equal(worked.isToday, WORKED_EXAMPLE.outputs.isToday);
    assert.equal(worked.usesNextYear, WORKED_EXAMPLE.outputs.usesNextYear);
    assert.equal(worked.fromLabel, WORKED_EXAMPLE.outputs.fromLabel);
    assert.equal(worked.targetLabel, WORKED_EXAMPLE.outputs.targetLabel);
    assert.equal(worked.primaryLabel, WORKED_EXAMPLE.outputs.primaryLabel);
  });
});
