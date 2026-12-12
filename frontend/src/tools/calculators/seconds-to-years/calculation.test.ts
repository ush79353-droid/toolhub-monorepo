import assert from 'node:assert/strict';
import {
  SECONDS_PER_YEAR,
  calculateSecondsToYears,
  secondsToDays,
  secondsToHours,
  secondsToMinutes,
  secondsToMonths,
  secondsToWeeks,
  secondsToYears,
  shareResultText,
  yearsToSeconds,
} from './calculation';
import { parseOptionalNumber, validateSecondsToYears } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function assertClose(actual: number, expected: number, digits = 8): void {
  const eps = 10 ** -digits;
  assert.ok(
    Math.abs(actual - expected) <= eps * Math.max(1, Math.abs(expected)),
    `expected ${expected}, got ${actual}`,
  );
}

assert.equal(SECONDS_PER_YEAR, 31_556_952);

assert.equal(secondsToYears(31_556_952), 1);
assert.equal(secondsToYears(63_113_904), 2);
assert.equal(secondsToYears(0), 0);
assert.equal(secondsToYears(-31_556_952), -1);

assert.equal(yearsToSeconds(1), 31_556_952);
assert.equal(yearsToSeconds(2), 63_113_904);
assert.equal(yearsToSeconds(0), 0);
assert.equal(yearsToSeconds(0.5), 15_778_476);

assert.equal(secondsToMinutes(60), 1);
assert.equal(secondsToHours(3_600), 1);
assert.equal(secondsToDays(86_400), 1);
assert.equal(secondsToWeeks(604_800), 1);
assertClose(secondsToMonths(31_556_952), 12, 10);

assertClose(secondsToYears(60), 60 / 31_556_952, 10);
assertClose(secondsToYears(1_000_000), 1_000_000 / 31_556_952, 8);
assert.equal(yearsToSeconds(10), 315_569_520);
assert.equal(yearsToSeconds(100), 3_155_695_200);

{
  const result = calculateSecondsToYears({
    source: 'seconds',
    seconds: 31_556_952,
    years: null,
    months: null,
    weeks: null,
    days: null,
    hours: null,
    minutes: null,
    hmsHours: null,
    hmsMinutes: null,
    hmsSeconds: null,
  });
  assert.equal(result.years, 1);
  assertClose(result.months, 12, 10);
  assert.match(shareResultText(result), /Seconds to Years Conversion/);
}

{
  const result = calculateSecondsToYears({
    source: 'hms',
    seconds: null,
    years: null,
    months: null,
    weeks: null,
    days: null,
    hours: null,
    minutes: null,
    hmsHours: 2,
    hmsMinutes: 30,
    hmsSeconds: 0,
  });
  assert.equal(result.seconds, 9_000);
}

assert.throws(() => secondsToYears(Number.NaN));
assert.equal(parseOptionalNumber(''), null);
assert.ok(
  validateSecondsToYears({
    source: 'years',
    seconds: null,
    years: 1,
    months: null,
    weeks: null,
    days: null,
    hours: null,
    minutes: null,
    hmsHours: null,
    hmsMinutes: null,
    hmsSeconds: null,
  }).isValid,
);
assert.ok(
  validateSecondsToYears({
    source: 'seconds',
    seconds: -60,
    years: null,
    months: null,
    weeks: null,
    days: null,
    hours: null,
    minutes: null,
    hmsHours: null,
    hmsMinutes: null,
    hmsSeconds: null,
  }).isValid,
);

{
  const actual = calculateSecondsToYears(WORKED_EXAMPLE.inputs);
  assert.equal(actual.seconds, WORKED_EXAMPLE.outputs.seconds);
  assert.equal(actual.years, WORKED_EXAMPLE.outputs.years);
  assert.ok(Math.abs(actual.months - WORKED_EXAMPLE.outputs.months) < 1e-6);
  assert.ok(Math.abs(actual.weeks - WORKED_EXAMPLE.outputs.weeks) < 1e-6);
  assert.ok(Math.abs(actual.days - WORKED_EXAMPLE.outputs.days) < 1e-6);
  assert.ok(Math.abs(actual.hours - WORKED_EXAMPLE.outputs.hours) < 1e-6);
  assert.ok(Math.abs(actual.minutes - WORKED_EXAMPLE.outputs.minutes) < 1e-6);
  assert.equal(actual.combined.hours, WORKED_EXAMPLE.outputs.combined.hours);
  assert.equal(actual.combined.minutes, WORKED_EXAMPLE.outputs.combined.minutes);
  assert.equal(actual.combined.seconds, WORKED_EXAMPLE.outputs.combined.seconds);
  assert.equal(actual.combined.label, WORKED_EXAMPLE.outputs.combined.label);
  assert.equal(actual.explanation, WORKED_EXAMPLE.outputs.explanation);
}

console.log('seconds-to-years calculation.test.ts: ok');
