import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
  calculateAnniversary,
  calculateNextAnniversary,
  calculateUpcomingMilestones,
  getAnniversaryDateForYear,
  getTraditionalAnniversaryGift,
  getModernAnniversaryGift,
} from './calculation';
import { createBlankInput, createEmptyInput } from './types';
import { evaluateAnniversary } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('anniversary', () => {
  it('one / five / ten year observances', () => {
    const one = calculateAnniversary('2020-06-15', '2021-06-15', 'wedding', true);
    assert.equal(one.yearsCompleted, 1);
    assert.equal(one.isTodayAnniversary, true);
    assert.equal(one.nextAnniversaryNumber, 1);

    const five = calculateAnniversary('2020-06-15', '2025-06-15', 'wedding', true);
    assert.equal(five.yearsCompleted, 5);

    const ten = calculateAnniversary('2015-01-10', '2025-01-10', 'other', false);
    assert.equal(ten.yearsCompleted, 10);
  });

  it('25 and 50 year numbers; mid-year next anniversary', () => {
    const silver = calculateAnniversary(
      '2000-06-15',
      '2025-06-15',
      'wedding',
      true
    );
    assert.equal(silver.yearsCompleted, 25);

    const gold = calculateAnniversary(
      '1975-06-15',
      '2025-06-15',
      'wedding',
      true
    );
    assert.equal(gold.yearsCompleted, 50);

    const mid = calculateAnniversary(
      '2018-09-20',
      '2026-06-15',
      'wedding',
      true
    );
    assert.equal(mid.yearsCompleted, 7);
    assert.equal(mid.nextAnniversaryIso, '2026-09-20');
    assert.equal(mid.nextAnniversaryNumber, 8);
    assert.ok(mid.daysUntilNextAnniversary > 0);
  });

  it('future start date countdown; no negative elapsed', () => {
    const future = calculateAnniversary(
      '2030-01-01',
      '2026-06-15',
      'other',
      false
    );
    assert.equal(future.isFutureStart, true);
    assert.equal(future.yearsCompleted, 0);
    assert.equal(future.totalDaysElapsed, null);
    assert.ok(future.daysUntilNextAnniversary > 0);
  });

  it('Feb 29 anniversary → Mar 1 in non-leap year', () => {
    assert.equal(getAnniversaryDateForYear('2020-02-29', 2025), '2025-03-01');
    assert.equal(getAnniversaryDateForYear('2020-02-29', 2024), '2024-02-29');
    const next = calculateNextAnniversary('2020-02-29', '2025-03-02');
    assert.equal(next.iso, '2026-03-01');
  });

  it('month-end duration borrow', () => {
    const r = calculateAnniversary('2024-01-31', '2024-03-01', 'other', false);
    assert.equal(r.yearsCompleted, 0);
    assert.equal(r.monthsCompleted, 0);
    assert.equal(r.daysCompleted, 30);
  });

  it('milestones mark past vs upcoming; gifts mapped', () => {
    const ms = calculateUpcomingMilestones('2020-06-15', '2026-06-15');
    const first = ms.find((m) => m.yearNumber === 1)!;
    const fifth = ms.find((m) => m.yearNumber === 5)!;
    const tenth = ms.find((m) => m.yearNumber === 10)!;
    assert.equal(first.completed, true);
    assert.equal(fifth.completed, true);
    assert.equal(tenth.completed, false);
    assert.ok(tenth.daysUntil != null && tenth.daysUntil > 0);
    assert.equal(getTraditionalAnniversaryGift(1), 'Paper');
    assert.equal(getModernAnniversaryGift(25), 'Silver');
    assert.equal(getTraditionalAnniversaryGift(50), 'Gold');
  });

  it('evaluate fixture and blank', () => {
    const ok = evaluateAnniversary(createEmptyInput(), '2026-11-27');
    assert.ok(ok.result);
    assert.equal(ok.result.yearsCompleted, 6);
    assert.equal(ok.result.nextAnniversaryIso, '2027-06-15');
    assert.equal(ok.result.nextAnniversaryNumber, 7);

    const blank = evaluateAnniversary(createBlankInput(), '2026-11-27');
    assert.equal(blank.result, null);
    assert.ok(blank.errors.anniversaryDate);
  });
});

{
  const worked = calculateAnniversary(
    WORKED_EXAMPLE.inputs.anniversaryIso,
    WORKED_EXAMPLE.inputs.asOfIso,
    WORKED_EXAMPLE.inputs.anniversaryType,
    WORKED_EXAMPLE.inputs.isWeddingDate,
  );
  assert.equal(worked.yearsCompleted, WORKED_EXAMPLE.outputs.yearsCompleted);
  assert.equal(worked.monthsCompleted, WORKED_EXAMPLE.outputs.monthsCompleted);
  assert.equal(worked.daysCompleted, WORKED_EXAMPLE.outputs.daysCompleted);
  assert.equal(
    worked.currentAnniversaryNumber,
    WORKED_EXAMPLE.outputs.currentAnniversaryNumber,
  );
  assert.equal(
    worked.isTodayAnniversary,
    WORKED_EXAMPLE.outputs.isTodayAnniversary,
  );
  assert.equal(
    worked.nextAnniversaryNumber,
    WORKED_EXAMPLE.outputs.nextAnniversaryNumber,
  );
  assert.equal(
    worked.daysUntilNextAnniversary,
    WORKED_EXAMPLE.outputs.daysUntilNextAnniversary,
  );
  assert.equal(worked.statusMessage, WORKED_EXAMPLE.outputs.statusMessage);
  assert.equal(
    worked.traditionalGiftNext,
    WORKED_EXAMPLE.outputs.traditionalGiftNext,
  );
  assert.equal(worked.modernGiftNext, WORKED_EXAMPLE.outputs.modernGiftNext);
}

console.log('anniversary/calculation.test.ts: ok');
