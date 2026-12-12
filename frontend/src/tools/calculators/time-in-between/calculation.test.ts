import assert from 'node:assert/strict';
import {
  calculateClockDuration,
  calculateElapsedDuration,
  convert12HourTo24Hour,
  convertInputFormat,
  formatHms,
} from './calculation';
import {
  createBlankClockInput,
  createBlankDurationInput,
  createDefaultClockInput,
  createDefaultDurationInput,
} from './types';
import {
  clearClock,
  clearElapsed,
  evaluateClock,
  evaluateElapsed,
  resetClock,
  resetElapsed,
} from './validation';
import { WORKED_EXAMPLE } from './worked-example';

// TEST 1
{
  const r = calculateElapsedDuration(
    { hours: 8, minutes: 0, seconds: 0 },
    { hours: 17, minutes: 0, seconds: 0 },
  );
  assert.equal(r.formatted, '09:00:00');
  assert.equal(r.hours, 9);
}

// TEST 2
{
  const r = calculateElapsedDuration(
    { hours: 2, minutes: 16, seconds: 0 },
    { hours: 20, minutes: 10, seconds: 0 },
  );
  assert.equal(r.formatted, '17:54:00');
}

// TEST 3
{
  const r = calculateElapsedDuration(
    { hours: 8, minutes: 30, seconds: 15 },
    { hours: 10, minutes: 45, seconds: 45 },
  );
  assert.equal(r.formatted, '02:15:30');
}

// TEST 4 — beyond 24h
{
  const r = calculateElapsedDuration(
    { hours: 10, minutes: 0, seconds: 0 },
    { hours: 36, minutes: 0, seconds: 0 },
  );
  assert.equal(r.formatted, '26:00:00');
}

// TEST 5 — invalid minutes/seconds
{
  assert.throws(() =>
    calculateElapsedDuration(
      { hours: 1, minutes: 60, seconds: 0 },
      { hours: 2, minutes: 0, seconds: 0 },
    ),
  );
  const bad = evaluateElapsed({
    ...createDefaultDurationInput(),
    startMinutes: '61',
  });
  assert.equal(bad.result, null);
  assert.ok(bad.errors.form);
}

// TEST 6 — 9 AM → 5:30 PM
{
  const r = calculateClockDuration(
    { hours: 9, minutes: 0, seconds: 0, period: 'AM' },
    { hours: 5, minutes: 30, seconds: 0, period: 'PM' },
    '12-hour',
  );
  assert.equal(r.formatted, '08:30:00');
  assert.equal(r.overnight, false);
}

// TEST 7 — overnight
{
  const r = calculateClockDuration(
    { hours: 10, minutes: 0, seconds: 0, period: 'PM' },
    { hours: 6, minutes: 0, seconds: 0, period: 'AM' },
    '12-hour',
  );
  assert.equal(r.formatted, '08:00:00');
  assert.equal(r.overnight, true);
}

// TEST 8 — 24-hour
{
  const r = calculateClockDuration(
    { hours: 14, minutes: 30, seconds: 15 },
    { hours: 18, minutes: 45, seconds: 45 },
    '24-hour',
  );
  assert.equal(r.formatted, '04:15:30');
}

// TEST 9 — overnight with seconds
{
  const r = calculateClockDuration(
    { hours: 23, minutes: 30, seconds: 30 },
    { hours: 1, minutes: 15, seconds: 45 },
    '24-hour',
  );
  assert.equal(r.formatted, '01:45:15');
  assert.equal(r.overnight, true);
}

// TEST 10 — 12→24 conversion
{
  assert.equal(convert12HourTo24Hour(9, 'AM'), 9);
  assert.equal(convert12HourTo24Hour(5, 'PM'), 17);
  assert.equal(convert12HourTo24Hour(12, 'AM'), 0);
  assert.equal(convert12HourTo24Hour(12, 'PM'), 12);
}

// TEST 11 — AM/PM switching via format convert
{
  const twelve = createDefaultClockInput();
  const twentyFour = convertInputFormat(twelve, '24-hour');
  assert.equal(twentyFour.format, '24-hour');
  assert.equal(twentyFour.startHour, '9');
  assert.equal(twentyFour.endHour, '17');
  const back = convertInputFormat(twentyFour, '12-hour');
  assert.equal(back.startPeriod, 'AM');
  assert.equal(back.endPeriod, 'PM');
}

// TEST 12 — midnight crossing already covered in TEST 7/9

// TEST 13 — 24-hour mode has no AM/PM needed (engine ignores period)
{
  const r = evaluateClock({
    format: '24-hour',
    startHour: '14',
    startMinute: '30',
    startSecond: '15',
    startPeriod: 'AM',
    endHour: '18',
    endMinute: '45',
    endSecond: '45',
    endPeriod: 'PM',
  });
  assert.equal(r.result?.formatted, '04:15:30');
}

// TEST 15 — independent defaults
{
  assert.equal(createDefaultDurationInput().endHours, '17');
  assert.equal(createDefaultClockInput().format, '12-hour');
  assert.notEqual(
    JSON.stringify(createDefaultDurationInput()),
    JSON.stringify(createBlankDurationInput()),
  );
}

// TEST 16 — clear / reload
{
  assert.equal(clearElapsed().startHours, '');
  assert.equal(resetElapsed().startHours, '8');
  assert.equal(clearClock().startHour, '');
  assert.equal(resetClock().startHour, '9');
}

// Copy text presence
{
  const r = calculateElapsedDuration(
    { hours: 0, minutes: 0, seconds: 0 },
    { hours: 1, minutes: 0, seconds: 0 },
  );
  assert.ok(r.copyText.includes('1 hour'));
  assert.equal(formatHms({ hours: 8, minutes: 30, seconds: 0 }), '08:30:00');
}

// Negative elapsed rejected
{
  const bad = evaluateElapsed({
    startHours: '10',
    startMinutes: '0',
    startSeconds: '0',
    endHours: '5',
    endMinutes: '0',
    endSeconds: '0',
  });
  assert.equal(bad.result, null);
}

{
  const worked = calculateElapsedDuration(
    WORKED_EXAMPLE.inputs.start,
    WORKED_EXAMPLE.inputs.end,
  );
  assert.equal(worked.totalSeconds, WORKED_EXAMPLE.outputs.totalSeconds);
  assert.equal(worked.hours, WORKED_EXAMPLE.outputs.hours);
  assert.equal(worked.minutes, WORKED_EXAMPLE.outputs.minutes);
  assert.equal(worked.seconds, WORKED_EXAMPLE.outputs.seconds);
  assert.equal(worked.primaryLabel, WORKED_EXAMPLE.outputs.primaryLabel);
  assert.equal(worked.formatted, WORKED_EXAMPLE.outputs.formatted);
  assert.equal(worked.copyText, WORKED_EXAMPLE.outputs.copyText);
}

console.log('time-in-between calculation.test.ts: ok');
