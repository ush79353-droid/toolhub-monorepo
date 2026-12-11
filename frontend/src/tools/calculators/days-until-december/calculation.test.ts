import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateDaysUntilDecember,
  nextDecemberFirst,
} from './calculation';
import { evaluateDaysUntilDecember } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('days-until-december calculation', () => {
  it('table fixtures for 2026', () => {
    const cases: Array<[string, string, number]> = [
      ['2026-01-01', '2026-12-01', 334],
      ['2026-10-01', '2026-12-01', 61],
      ['2026-11-01', '2026-12-01', 30],
      ['2026-11-30', '2026-12-01', 1],
      ['2026-12-01', '2026-12-01', 0],
      ['2026-12-02', '2027-12-01', 364],
    ];
    for (const [from, target, days] of cases) {
      assert.equal(nextDecemberFirst(from), target);
      const r = calculateDaysUntilDecember(from);
      assert.equal(r.targetDateIso, target);
      assert.equal(r.totalDays, days);
    }
  });

  it('Oct 1 2023 → Dec 1 2023 = 61', () => {
    const r = calculateDaysUntilDecember('2023-10-01');
    assert.equal(r.totalDays, 61);
  });

  it('Aug 20 2026 → Dec 1 2026 = 103; Sep 1 → 91', () => {
    assert.equal(calculateDaysUntilDecember('2026-08-20').totalDays, 103);
    assert.equal(calculateDaysUntilDecember('2026-09-01').totalDays, 91);
  });

  it('plural/singular labels', () => {
    assert.match(
      calculateDaysUntilDecember('2026-11-30').primaryLabel,
      /Only 1 day until next December!/
    );
    assert.match(
      calculateDaysUntilDecember('2026-11-01').primaryLabel,
      /Only 30 days until next December!/
    );
    assert.match(
      calculateDaysUntilDecember('2026-12-01').primaryLabel,
      /0 days until December/
    );
  });

  it('leap year: Feb 29 2024 → Dec 1 2024 includes leap day', () => {
    const r = calculateDaysUntilDecember('2024-02-29');
    assert.equal(r.targetDateIso, '2024-12-01');
    assert.equal(r.totalDays, 276);
  });

  it('validation empty / ok', () => {
    const empty = evaluateDaysUntilDecember({ fromDate: '' });
    assert.ok(empty.errors.fromDate);
    const ok = evaluateDaysUntilDecember({ fromDate: '2026-11-01' });
    assert.equal(ok.result?.totalDays, 30);
  });

  it('worked example matches engine', () => {
    const worked = calculateDaysUntilDecember(WORKED_EXAMPLE.inputs.fromIso);
    assert.equal(worked.totalDays, WORKED_EXAMPLE.outputs.totalDays);
    assert.equal(worked.targetDateIso, WORKED_EXAMPLE.outputs.targetDateIso);
    assert.equal(worked.targetYear, WORKED_EXAMPLE.outputs.targetYear);
    assert.equal(worked.isToday, WORKED_EXAMPLE.outputs.isToday);
    assert.equal(worked.fromLabel, WORKED_EXAMPLE.outputs.fromLabel);
    assert.equal(worked.targetLabel, WORKED_EXAMPLE.outputs.targetLabel);
    assert.equal(worked.primaryLabel, WORKED_EXAMPLE.outputs.primaryLabel);
  });
});
