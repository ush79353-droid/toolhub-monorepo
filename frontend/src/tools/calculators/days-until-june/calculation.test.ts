import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateDaysUntilJune, nextJuneFirst } from './calculation';
import { evaluateDaysUntilJune } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('days-until-june calculation', () => {
  it('table fixtures', () => {
    const cases: Array<[string, string, number]> = [
      ['2026-01-01', '2026-06-01', 151],
      ['2023-03-01', '2023-06-01', 92],
      ['2026-05-01', '2026-06-01', 31],
      ['2026-05-31', '2026-06-01', 1],
      ['2026-06-01', '2026-06-01', 0],
      ['2026-06-02', '2027-06-01', 364],
      ['2026-12-31', '2027-06-01', 152],
      ['2026-07-14', '2027-06-01', 322],
    ];
    for (const [from, target, days] of cases) {
      assert.equal(nextJuneFirst(from), target);
      const r = calculateDaysUntilJune(from);
      assert.equal(r.targetDateIso, target);
      assert.equal(r.totalDays, days);
    }
  });

  it('same-year label omits next; next-year includes next', () => {
    assert.match(
      calculateDaysUntilJune('2026-05-01').primaryLabel,
      /Only 31 days until June!/
    );
    assert.equal(calculateDaysUntilJune('2026-05-01').usesNextYear, false);
    assert.match(
      calculateDaysUntilJune('2026-06-02').primaryLabel,
      /Only 364 days until next June!/
    );
    assert.equal(calculateDaysUntilJune('2026-06-02').usesNextYear, true);
    assert.match(
      calculateDaysUntilJune('2026-05-31').primaryLabel,
      /Only 1 day until June!/
    );
  });

  it('leap day before June is included', () => {
    const r = calculateDaysUntilJune('2024-02-29');
    assert.equal(r.targetDateIso, '2024-06-01');
    assert.equal(r.totalDays, 93);
  });

  it('validation empty / ok', () => {
    const empty = evaluateDaysUntilJune({ fromDate: '' });
    assert.ok(empty.errors.fromDate);
    const ok = evaluateDaysUntilJune({ fromDate: '2023-03-01' });
    assert.equal(ok.result?.totalDays, 92);
  });

  it('worked example matches engine', () => {
    const worked = calculateDaysUntilJune(WORKED_EXAMPLE.inputs.fromIso);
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
