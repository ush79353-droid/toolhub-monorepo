/**
 * Self-check for lead-time formulas.
 * Run: npx tsx --test src/tools/calculators/lead-time/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  addBusinessLeadDays,
  addCalendarLeadDays,
  calculateManufacturingLeadTime,
  convertTime,
  countBusinessDaysBetween,
  fromSeconds,
  subtractCalendarLeadDays,
  toSeconds,
} from './calculation';
import { createEmptyInput, DEFAULT_WEEKEND } from './types';
import { evaluateLeadTime, validateLeadTimeInputs } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function nearly(a: number, b: number, eps = 1e-9): void {
  assert.ok(Math.abs(a - b) <= eps, `${a} ≉ ${b}`);
}

// Test 1 — 3+8+2 days
nearly(
  calculateManufacturingLeadTime(
    toSeconds(3, 'days'),
    toSeconds(8, 'days'),
    toSeconds(2, 'days')
  ),
  toSeconds(13, 'days')
);

// Test 2 — 2+5+1
nearly(
  calculateManufacturingLeadTime(
    toSeconds(2, 'days'),
    toSeconds(5, 'days'),
    toSeconds(1, 'days')
  ),
  toSeconds(8, 'days')
);

// Test 3 — mixed units → 66 hours
{
  const total = calculateManufacturingLeadTime(
    toSeconds(12, 'hours'),
    toSeconds(2, 'days'),
    toSeconds(6, 'hours')
  );
  nearly(fromSeconds(total, 'hours'), 66);
  nearly(fromSeconds(total, 'days'), 2.75);
}

// Test 4 — supply chain 19 days
{
  const input = createEmptyInput();
  input.mode = 'supply';
  input.supplier.value = '2';
  input.procurement.value = '3';
  input.manufacturing.value = '7';
  input.shipping.value = '4';
  input.customs.value = '2';
  input.receiving.value = '1';
  input.includeCustoms = true;
  input.includeReceiving = true;
  const { result } = evaluateLeadTime(input);
  assert.ok(result);
  nearly(result!.totalInResultUnit, 19);
}

// Test 5 — reduction 25%
{
  const input = createEmptyInput();
  input.showCompare = true;
  input.originalLead = '20';
  input.newLead = '15';
  const { result } = evaluateLeadTime(input);
  assert.ok(result?.compare);
  nearly(result!.compare!.reductionPercent!, 25);
  nearly(fromSeconds(result!.compare!.savedSeconds, 'days'), 5);
}

// Test 6 — completion Dec 1 + 10 = Dec 11
assert.equal(addCalendarLeadDays('2026-12-01', 10), '2026-12-11');

// Test 7 — reverse Dec 20 − 10 = Dec 10
assert.equal(subtractCalendarLeadDays('2026-12-20', 10), '2026-12-10');

// Test 8 — zero
nearly(calculateManufacturingLeadTime(0, 0, 0), 0);

// Test 9 — negative
{
  const input = createEmptyInput();
  input.preProduction.value = '-3';
  assert.equal(validateLeadTimeInputs(input).ok, false);
}

// Test 10 — invalid text
{
  const input = createEmptyInput();
  input.production.value = 'abc';
  assert.equal(validateLeadTimeInputs(input).ok, false);
}

// Test 11 — invalid date
{
  const input = createEmptyInput();
  input.mode = 'order';
  input.orderDate = 'not-a-date';
  assert.equal(validateLeadTimeInputs(input).ok, false);
}

// Test 12 — end before start
{
  const input = createEmptyInput();
  input.mode = 'order';
  input.orderDate = '2026-12-11';
  input.receiptDate = '2026-12-01';
  assert.equal(validateLeadTimeInputs(input).ok, false);
}

// Test 13 — leap year
assert.equal(addCalendarLeadDays('2024-02-28', 1), '2024-02-29');

// Test 14 — year boundary
assert.equal(addCalendarLeadDays('2026-12-28', 5), '2027-01-02');

// Test 15 — business days (Sat/Sun weekend)
{
  const weekends = new Set(DEFAULT_WEEKEND);
  const holidays = new Set<string>();
  // 2026-12-01 is Tuesday; +5 business days → 2026-12-08
  assert.equal(
    addBusinessLeadDays('2026-12-01', 5, weekends, holidays),
    '2026-12-08'
  );
  // Dec 1 → Dec 11 calendar includes weekend; business count in (from,to]
  const biz = countBusinessDaysBetween(
    '2026-12-01',
    '2026-12-11',
    weekends,
    holidays
  );
  assert.ok(biz < 10);
  assert.ok(biz > 0);
}

// Test 16 — holidays excluded
{
  const weekends = new Set(DEFAULT_WEEKEND);
  const holidays = new Set(['2026-12-03']); // Thursday
  // Without holiday: Tue+2 biz → Thu Dec 3; with holiday → Fri Dec 4
  assert.equal(
    addBusinessLeadDays('2026-12-01', 2, weekends, holidays),
    '2026-12-04'
  );
}

// Test 17 — unit conversion
nearly(convertTime(1, 'days', 'hours'), 24);
nearly(convertTime(1, 'weeks', 'days'), 7);
nearly(convertTime(60, 'minutes', 'hours'), 1);

// Test 18 — reset defaults
{
  const d = createEmptyInput(new Date('2026-11-30T12:00:00'));
  assert.equal(d.preProduction.value, '3');
  assert.equal(d.mode, 'manufacturing');
}

// Order lead time fixture
{
  const input = createEmptyInput();
  input.mode = 'order';
  input.orderDate = '2026-12-01';
  input.receiptDate = '2026-12-11';
  input.orderDayMode = 'calendar';
  const { result } = evaluateLeadTime(input);
  assert.ok(result);
  assert.equal(result!.orderCalendarDays, 10);
  nearly(result!.totalInResultUnit, 10);
}

// Manufacturing evaluate
{
  const { result, errors } = evaluateLeadTime(createEmptyInput());
  assert.equal(Object.keys(errors).length, 0);
  assert.ok(result);
  nearly(result!.totalInResultUnit, 13);
}

{
  const example = calculateManufacturingLeadTime(
    WORKED_EXAMPLE.inputs.preProductionSeconds,
    WORKED_EXAMPLE.inputs.productionSeconds,
    WORKED_EXAMPLE.inputs.postProductionSeconds,
  );
  assert.equal(example, WORKED_EXAMPLE.outputs.totalSeconds);
  assert.ok(
    Math.abs(fromSeconds(example, 'days') - WORKED_EXAMPLE.outputs.days) < 1e-6,
  );
}

console.log('lead-time calculation.test.ts: ok');
