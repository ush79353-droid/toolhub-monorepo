import assert from 'node:assert/strict';
import {
  convertTimeZone,
  dayDeltaLabel,
  formatDiffLabel,
  isDaylightSaving,
  swapTimeZones,
} from './calculation';
import {
  DEFAULT_ZONE,
  createBlankInput,
  createDefaultInput,
  type TimeZoneInput,
} from './types';
import {
  clearTimeZoneCalculator,
  evaluateTimeZone,
  resetTimeZoneCalculator,
} from './validation';
import {
  filterTimeZones,
  getSupportedTimeZones,
  getTimeZoneLabel,
  isIanaSupported,
} from './zones';
import { WORKED_EXAMPLE } from './worked-example';

function base(partial: Partial<TimeZoneInput>): TimeZoneInput {
  return {
    date: '2026-01-15',
    time: '12:00',
    hourCycle: 'h12',
    fromZone: 'Asia/Karachi',
    toZone: 'Asia/Karachi',
    disambiguation: 'earlier',
    fromSearch: '',
    toSearch: '',
    ...partial,
  };
}

// TEST 1 — same zone
{
  const r = convertTimeZone(base({}));
  assert.equal(r.status, 'unique');
  assert.equal(r.convertedDate, '2026-01-15');
  assert.equal(r.convertedTime, '12:00');
  assert.equal(r.dayDelta, 0);
  assert.equal(r.offsetDiffMinutes, 0);
}

// TEST 2 — Karachi → London (winter)
{
  const r = convertTimeZone(
    base({ fromZone: 'Asia/Karachi', toZone: 'Europe/London' }),
  );
  assert.equal(r.status, 'unique');
  assert.equal(r.sourceOffset, 'UTC+05:00');
  assert.equal(r.convertedOffset, 'UTC+00:00');
  assert.equal(r.convertedTime, '07:00');
  assert.equal(r.dayDelta, 0);
}

// TEST 3 — New York → London (winter)
{
  const r = convertTimeZone(
    base({
      fromZone: 'America/New_York',
      toZone: 'Europe/London',
      time: '09:00',
    }),
  );
  assert.equal(r.status, 'unique');
  assert.equal(r.sourceOffset, 'UTC−05:00');
  assert.equal(r.convertedOffset, 'UTC+00:00');
  assert.equal(r.convertedTime, '14:00');
}

// TEST 4 — NY → London when DST seasons differ (US already DST, UK not yet)
{
  const r = convertTimeZone(
    base({
      date: '2026-03-15',
      time: '12:00',
      fromZone: 'America/New_York',
      toZone: 'Europe/London',
    }),
  );
  assert.equal(r.status, 'unique');
  assert.equal(r.sourceOffset, 'UTC−04:00'); // US DST
  assert.equal(r.convertedOffset, 'UTC+00:00'); // UK still GMT
  assert.equal(r.convertedTime, '16:00');
}

// TEST 5 — date change
{
  const r = convertTimeZone(
    base({
      date: '2026-01-15',
      time: '22:00',
      fromZone: 'America/Los_Angeles',
      toZone: 'Asia/Tokyo',
    }),
  );
  assert.equal(r.dayDelta, 1);
  assert.equal(r.convertedDate, '2026-01-16');
  assert.equal(dayDeltaLabel(r.dayDelta), 'Next calendar day');
}

// TEST 6 — fractional offsets
{
  const kolkata = convertTimeZone(
    base({ fromZone: 'UTC', toZone: 'Asia/Kolkata', time: '00:00' }),
  );
  assert.equal(kolkata.convertedOffset, 'UTC+05:30');
  assert.equal(kolkata.convertedTime, '05:30');

  const kathmandu = convertTimeZone(
    base({ fromZone: 'UTC', toZone: 'Asia/Kathmandu', time: '00:00' }),
  );
  assert.equal(kathmandu.convertedOffset, 'UTC+05:45');
  assert.equal(kathmandu.convertedTime, '05:45');
}

// TEST 7 — negative offsets
{
  const la = convertTimeZone(
    base({ fromZone: 'UTC', toZone: 'America/Los_Angeles', time: '12:00' }),
  );
  assert.equal(la.convertedOffset, 'UTC−08:00');
  assert.equal(la.convertedTime, '04:00');

  const hnl = convertTimeZone(
    base({ fromZone: 'UTC', toZone: 'Pacific/Honolulu', time: '12:00' }),
  );
  assert.equal(hnl.convertedOffset, 'UTC−10:00');
  assert.equal(hnl.convertedTime, '02:00');
}

// TEST 8 — DST spring gap (nonexistent)
{
  const gap = convertTimeZone(
    base({
      date: '2026-03-08',
      time: '02:30',
      fromZone: 'America/New_York',
      toZone: 'UTC',
    }),
  );
  assert.equal(gap.status, 'nonexistent');
  const evaled = evaluateTimeZone(
    base({
      date: '2026-03-08',
      time: '02:30',
      fromZone: 'America/New_York',
      toZone: 'UTC',
    }),
  );
  assert.ok(evaled.errors.nonexistent);
}

// TEST 9 — DST fall fold (ambiguous)
{
  const earlier = convertTimeZone(
    base({
      date: '2026-11-01',
      time: '01:30',
      fromZone: 'America/New_York',
      toZone: 'UTC',
      disambiguation: 'earlier',
    }),
  );
  assert.equal(earlier.status, 'ambiguous');
  assert.ok(earlier.ambiguousNote);

  const later = convertTimeZone(
    base({
      date: '2026-11-01',
      time: '01:30',
      fromZone: 'America/New_York',
      toZone: 'UTC',
      disambiguation: 'later',
    }),
  );
  assert.equal(later.status, 'ambiguous');
  assert.notEqual(earlier.convertedTime, later.convertedTime);
}

// TEST 10 — search
{
  const zones = getSupportedTimeZones();
  assert.ok(zones.length >= 24);
  assert.ok(isIanaSupported('Asia/Karachi'));
  assert.ok(getTimeZoneLabel('Europe/London').includes('London'));

  const byCity = filterTimeZones('Karachi', null);
  assert.ok(byCity.some((z) => z.iana === 'Asia/Karachi'));

  const byIana = filterTimeZones('America/New_York', null);
  assert.ok(byIana.some((z) => z.iana === 'America/New_York'));

  const instant = new Date(Date.UTC(2026, 0, 15, 12));
  const byOffset = filterTimeZones('UTC+05:00', instant);
  assert.ok(byOffset.some((z) => z.iana === 'Asia/Karachi'));
}

// TEST 11 — swap
{
  const swapped = swapTimeZones(
    base({ fromZone: 'Asia/Tokyo', toZone: 'Europe/Paris', fromSearch: 'tok', toSearch: 'par' }),
  );
  assert.equal(swapped.fromZone, 'Europe/Paris');
  assert.equal(swapped.toZone, 'Asia/Tokyo');
  assert.equal(swapped.fromSearch, 'par');
  assert.equal(swapped.toSearch, 'tok');
}

// TEST 12 — clear / reset
{
  assert.equal(clearTimeZoneCalculator().date, '');
  assert.equal(createBlankInput().fromZone, DEFAULT_ZONE);
  const reset = resetTimeZoneCalculator();
  assert.ok(reset.date);
  assert.equal(reset.fromZone, createDefaultInput().fromZone);
}

// Helpers / DST flag
{
  const winter = new Date(Date.UTC(2026, 0, 15, 17));
  const summer = new Date(Date.UTC(2026, 6, 15, 16));
  assert.equal(isDaylightSaving(winter, 'America/New_York'), false);
  assert.equal(isDaylightSaving(summer, 'America/New_York'), true);
  assert.ok(formatDiffLabel(330).includes('5 hour'));
  assert.equal(formatDiffLabel(0).includes('same offset'), true);
}

{
  const worked = convertTimeZone({ ...WORKED_EXAMPLE.inputs });
  assert.equal(worked.status, WORKED_EXAMPLE.outputs.status);
  assert.equal(worked.sourceOffset, WORKED_EXAMPLE.outputs.sourceOffset);
  assert.equal(worked.convertedOffset, WORKED_EXAMPLE.outputs.convertedOffset);
  assert.equal(worked.convertedDate, WORKED_EXAMPLE.outputs.convertedDate);
  assert.equal(worked.convertedTime, WORKED_EXAMPLE.outputs.convertedTime);
  assert.equal(worked.convertedTime12, WORKED_EXAMPLE.outputs.convertedTime12);
  assert.equal(worked.dayDelta, WORKED_EXAMPLE.outputs.dayDelta);
  assert.equal(worked.offsetDiffMinutes, WORKED_EXAMPLE.outputs.offsetDiffMinutes);
  assert.equal(worked.primaryValue, WORKED_EXAMPLE.outputs.primaryValue);
}

console.log('time-zone calculation.test.ts: ok');
