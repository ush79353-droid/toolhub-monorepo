import assert from 'node:assert/strict';
import { calculateSobriety, totalDaysBetween } from './calculation';
import { validateSobrietyInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(
  calculateSobriety({
    sobrietyDateIso: '2026-11-25',
    currentDateIso: '2026-11-25',
  })?.years,
  0,
);
assert.equal(
  calculateSobriety({
    sobrietyDateIso: '2026-11-25',
    currentDateIso: '2026-11-25',
  })?.months,
  0,
);
assert.equal(
  calculateSobriety({
    sobrietyDateIso: '2026-11-25',
    currentDateIso: '2026-11-25',
  })?.days,
  0,
);

// Leap-day anniversary with month-end clamp: Feb 29 → next Feb 28 = 1 year.
const leap = calculateSobriety({
  sobrietyDateIso: '2024-02-29',
  currentDateIso: '2025-02-28',
});
assert.ok(leap);
assert.equal(leap.years, 1);
assert.equal(leap.months, 0);
assert.equal(leap.days, 0);

const leapPartial = calculateSobriety({
  sobrietyDateIso: '2024-02-29',
  currentDateIso: '2025-02-27',
});
assert.ok(leapPartial);
assert.equal(leapPartial.years, 0);
assert.equal(leapPartial.months, 11);
assert.ok(leapPartial.days >= 28);

const monthEnd = calculateSobriety({
  sobrietyDateIso: '2024-01-31',
  currentDateIso: '2024-03-01',
});
assert.ok(monthEnd);
assert.equal(monthEnd.years, 0);
assert.equal(monthEnd.months, 1);
assert.equal(monthEnd.days, 1);

const year = calculateSobriety({
  sobrietyDateIso: '2020-11-25',
  currentDateIso: '2026-11-25',
});
assert.ok(year);
assert.equal(year.years, 6);
assert.equal(year.months, 0);
assert.equal(year.days, 0);

assert.equal(
  validateSobrietyInput({
    sobrietyDateIso: '2026-11-26',
    currentDateIso: '2026-11-25',
  }).result,
  null,
);

// DST: UTC date-only totals ignore local clock shifts
assert.equal(totalDaysBetween('2026-03-07', '2026-03-09'), 2);

{
  const r = calculateSobriety({ ...WORKED_EXAMPLE.inputs });
  assert.ok(r);
  assert.equal(r.years, WORKED_EXAMPLE.outputs.years);
  assert.equal(r.months, WORKED_EXAMPLE.outputs.months);
  assert.equal(r.days, WORKED_EXAMPLE.outputs.days);
  assert.equal(r.totalDays, WORKED_EXAMPLE.outputs.totalDays);
}

console.log('sobriety calculation.test.ts: ok');
