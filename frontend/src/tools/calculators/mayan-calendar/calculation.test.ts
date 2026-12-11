import assert from 'node:assert/strict';
import {
  calculateHaab,
  calculateTzolkin,
  convertToMayanCalendar,
  daysFromLongCount,
  generateMayanResult,
  gregorianToJulianDay,
  julianDayToGregorian,
  longCountFromDays,
  parseIsoDate,
} from './calculation';
import { GMT_CORRELATION } from './types';
import { evaluateMayanCalendar } from './validation';
import { createEmptyInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

{
  // Famous 13.0.0.0.0 baktun completion
  const jdn = gregorianToJulianDay(2012, 12, 21);
  assert.equal(jdn, 2_456_283);
  assert.equal(jdn - GMT_CORRELATION, 1_872_000);
  const r = convertToMayanCalendar(2012, 12, 21, GMT_CORRELATION);
  assert.equal(r.longCount.notation, '13.0.0.0.0');
  assert.equal(r.tzolkin.label, '4 Ajaw');
  assert.equal(r.haab.label, "3 K'ank'in");
  assert.equal(r.calendarRound, "4 Ajaw 3 K'ank'in");
}

{
  // Creation epoch under GMT: JDN 584283 → 0.0.0.0.0 4 Ajaw 8 Kumk'u
  // Proleptic Gregorian: 11 August 3114 BCE = astronomical year −3113
  const epoch = julianDayToGregorian(GMT_CORRELATION);
  assert.equal(epoch.year, -3113);
  assert.equal(epoch.month, 8);
  assert.equal(epoch.day, 11);
  const days = 0;
  const lc = longCountFromDays(days);
  assert.equal(lc.notation, '0.0.0.0.0');
  assert.equal(calculateTzolkin(days).label, '4 Ajaw');
  assert.equal(calculateHaab(days).label, "8 Kumk'u");
}

{
  // JDN round-trip
  for (const [y, m, d] of [
    [1, 1, 1],
    [1582, 10, 15],
    [2000, 2, 29],
    [2026, 12, 5],
    [9999, 12, 31],
  ] as const) {
    const j = gregorianToJulianDay(y, m, d);
    const back = julianDayToGregorian(j);
    assert.deepEqual(back, { year: y, month: m, day: d });
  }
  assert.equal(parseIsoDate('2024-02-30'), null);
  assert.ok(parseIsoDate('2024-02-29'));
}

{
  // Long Count reconstruct
  const total = 1_872_001;
  const parts = longCountFromDays(total);
  assert.equal(parts.notation, '13.0.0.0.1');
  assert.equal(daysFromLongCount(parts), total);
  assert.equal(1 * 1, 1);
  assert.equal(20, 20);
  assert.equal(18 * 20, 360);
  assert.equal(20 * 360, 7_200);
  assert.equal(20 * 7_200, 144_000);
}

{
  // Consecutive day advances
  const a = convertToMayanCalendar(2012, 12, 21);
  const b = convertToMayanCalendar(2012, 12, 22);
  assert.equal(b.longCountDays, a.longCountDays + 1);
  assert.equal(b.longCount.notation, '13.0.0.0.1');
  assert.equal(modNextTz(a.tzolkin.number), b.tzolkin.number);
}

function modNextTz(n: number): number {
  return n === 13 ? 1 : n + 1;
}

{
  // Calendar Round length
  assert.equal(18_980, 73 * 260);
  assert.equal(18_980, 52 * 365);
  const r0 = calculateTzolkin(0);
  const rCr = calculateTzolkin(18_980);
  assert.equal(r0.label, rCr.label);
  assert.equal(calculateHaab(0).label, calculateHaab(18_980).label);
}

{
  const evalOk = evaluateMayanCalendar(
    createEmptyInput('2012-12-21')
  );
  assert.equal(Object.keys(evalOk.errors).length, 0);
  assert.equal(evalOk.result!.longCount.notation, '13.0.0.0.0');

  const bad = evaluateMayanCalendar({
    gregorianDate: '2012-13-01',
    correlationId: 'gmt',
  });
  assert.ok(bad.errors.gregorianDate);
  assert.equal(bad.result, null);
}

{
  // Alternate correlation shifts by 2 days of Long Count
  const gmt = generateMayanResult('2012-12-21', 'gmt');
  const th = generateMayanResult('2012-12-21', 'thompson');
  assert.equal(th.longCountDays, gmt.longCountDays - 2);
}

{
  // Determinism
  const x = generateMayanResult('2000-01-01', 'gmt');
  const y = generateMayanResult('2000-01-01', 'gmt');
  assert.deepEqual(x, y);
}

{
  const example = convertToMayanCalendar(
    WORKED_EXAMPLE.inputs.year,
    WORKED_EXAMPLE.inputs.month,
    WORKED_EXAMPLE.inputs.day,
    WORKED_EXAMPLE.inputs.correlationConstant,
  );
  assert.equal(example.gregorianIso, WORKED_EXAMPLE.outputs.gregorianIso);
  assert.equal(example.gregorianLabel, WORKED_EXAMPLE.outputs.gregorianLabel);
  assert.equal(example.correlationId, WORKED_EXAMPLE.outputs.correlationId);
  assert.equal(example.correlationConstant, WORKED_EXAMPLE.outputs.correlationConstant);
  assert.equal(example.correlationLabel, WORKED_EXAMPLE.outputs.correlationLabel);
  assert.equal(example.julianDayNumber, WORKED_EXAMPLE.outputs.julianDayNumber);
  assert.equal(example.longCountDays, WORKED_EXAMPLE.outputs.longCountDays);
  assert.equal(example.longCount.notation, WORKED_EXAMPLE.outputs.longCountNotation);
  assert.equal(example.tzolkin.label, WORKED_EXAMPLE.outputs.tzolkinLabel);
  assert.equal(example.haab.label, WORKED_EXAMPLE.outputs.haabLabel);
  assert.equal(example.calendarRound, WORKED_EXAMPLE.outputs.calendarRound);
  assert.equal(example.calendarRoundPosition, WORKED_EXAMPLE.outputs.calendarRoundPosition);
}

console.log('mayan-calendar calculation.test.ts: ok');
