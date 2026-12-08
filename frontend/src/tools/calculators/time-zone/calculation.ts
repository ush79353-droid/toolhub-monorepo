/**
 * Time Zone Calculator — IANA conversion via shared time-zones engine + Intl.
 */

import type { ZoneDef } from '../time-zones/types';
import {
  calendarDayDelta,
  formatLongDate,
  formatOffsetLabel,
  formatWallTime12,
  instantInZone,
  offsetMinutesInTimeZone,
  parseDateTime,
  pickInstant,
  zonedClockToInstant,
} from '../time-zones/calculation';
import { isIanaSupported as catalogIanaSupported } from '../time-zones/zones';
import {
  DISCLAIMER,
  MODEL_NOTE,
  type Disambiguation,
  type TimeZoneInput,
  type TimeZoneResult,
} from './types';
import { getTimeZoneLabel, isIanaSupported } from './zones';

export {
  calendarDayDelta,
  formatLongDate,
  formatOffsetLabel,
  parseDateTime,
  pickInstant,
  zonedClockToInstant,
};

export function ianaZoneDef(iana: string): ZoneDef {
  return { id: iana, city: iana, label: iana, kind: 'iana', iana };
}

export function isDaylightSaving(instant: Date, timeZone: string): boolean {
  if (!timeZone || timeZone === 'UTC' || timeZone === 'Etc/UTC') return false;
  try {
    const year = instant.getUTCFullYear();
    const jan = offsetMinutesInTimeZone(
      new Date(Date.UTC(year, 0, 1, 12)),
      timeZone,
    );
    const jul = offsetMinutesInTimeZone(
      new Date(Date.UTC(year, 6, 1, 12)),
      timeZone,
    );
    if (jan === jul) return false;
    return offsetMinutesInTimeZone(instant, timeZone) === Math.max(jan, jul);
  } catch {
    return false;
  }
}

export function formatDiffLabel(minutes: number): string {
  if (minutes === 0) return '0 hours (same offset at this instant)';
  const sign = minutes > 0 ? '+' : '−';
  const abs = Math.abs(minutes);
  const h = Math.floor(abs / 60);
  const m = abs % 60;
  const parts = [];
  if (h) parts.push(`${h} hour${h === 1 ? '' : 's'}`);
  if (m) parts.push(`${m} minute${m === 1 ? '' : 's'}`);
  return `${sign}${parts.join(' ')} (destination relative to source)`;
}

export function dayDeltaLabel(delta: number): string {
  if (delta === 0) return 'Same calendar day';
  if (delta === 1) return 'Next calendar day';
  if (delta === -1) return 'Previous calendar day';
  if (delta > 1) return `${delta} days later`;
  return `${Math.abs(delta)} days earlier`;
}

export function swapTimeZones(input: TimeZoneInput): TimeZoneInput {
  return {
    ...input,
    fromZone: input.toZone,
    toZone: input.fromZone,
    fromSearch: input.toSearch,
    toSearch: input.fromSearch,
  };
}

export function convertTimeZone(
  input: TimeZoneInput,
): TimeZoneResult {
  const clock = parseDateTime(input.date, input.time);
  if (!clock) {
    throw new Error('Please enter a valid date and time.');
  }
  if (!isIanaSupported(input.fromZone) && !catalogIanaSupported(input.fromZone)) {
    throw new Error('Please select a supported source time zone.');
  }
  if (!isIanaSupported(input.toZone) && !catalogIanaSupported(input.toZone)) {
    throw new Error('Please select a supported destination time zone.');
  }

  const fromDef = ianaZoneDef(input.fromZone);
  const toDef = ianaZoneDef(input.toZone);
  const convert = zonedClockToInstant(clock, fromDef);

  if (convert.status === 'nonexistent') {
    return {
      status: 'nonexistent',
      fromZone: input.fromZone,
      toZone: input.toZone,
      fromLabel: getTimeZoneLabel(input.fromZone),
      toLabel: getTimeZoneLabel(input.toZone),
      sourceDate: input.date,
      sourceTime: input.time,
      sourceTime12: formatWallTime12(clock),
      sourceOffset: '',
      sourceDst: false,
      convertedDate: '',
      convertedTime: '',
      convertedTime12: '',
      convertedOffset: '',
      convertedDst: false,
      convertedLongDate: '',
      dayDelta: 0,
      dayDeltaLabel: '',
      offsetDiffMinutes: 0,
      offsetDiffLabel: '',
      ambiguousNote: null,
      primaryLabel: 'Local time does not exist',
      primaryValue: 'Spring-forward gap',
      breakdown:
        'This local time is skipped when clocks spring forward. Choose a different time.',
      summaryText: 'Nonexistent local time (DST spring-forward).',
    };
  }

  if (convert.status === 'invalid' || convert.instants.length === 0) {
    throw new Error('Unable to convert the selected local date and time.');
  }

  const disambiguation: Disambiguation = input.disambiguation;
  const instant = pickInstant(convert, disambiguation);
  if (!instant) {
    throw new Error('Unable to convert the selected local date and time.');
  }

  const sourceView = instantInZone(instant, fromDef);
  const destView = instantInZone(instant, toDef);
  const dayDelta = calendarDayDelta(input.date, destView.date);
  const offsetDiff = destView.offsetMinutes - sourceView.offsetMinutes;
  const ambiguousNote =
    convert.status === 'ambiguous'
      ? `Ambiguous local time (DST fall-back). Using the ${disambiguation} occurrence.`
      : null;

  const displayTime =
    input.hourCycle === 'h12' ? destView.time12 : destView.time;
  const longDate = formatLongDate(destView.date);

  const breakdown = [
    `From: ${getTimeZoneLabel(input.fromZone)} (${sourceView.offsetLabel}${isDaylightSaving(instant, input.fromZone) ? ', DST' : ''})`,
    `To: ${getTimeZoneLabel(input.toZone)} (${destView.offsetLabel}${isDaylightSaving(instant, input.toZone) ? ', DST' : ''})`,
    `Source: ${formatLongDate(input.date)} ${input.hourCycle === 'h12' ? formatWallTime12(clock) : input.time}`,
    `Converted: ${longDate} ${displayTime}`,
    `Date change: ${dayDeltaLabel(dayDelta)}`,
    `Offset difference: ${formatDiffLabel(offsetDiff)}`,
    ambiguousNote ?? '',
  ]
    .filter(Boolean)
    .join('\n');

  return {
    status: convert.status,
    fromZone: input.fromZone,
    toZone: input.toZone,
    fromLabel: getTimeZoneLabel(input.fromZone),
    toLabel: getTimeZoneLabel(input.toZone),
    sourceDate: input.date,
    sourceTime: sourceView.time,
    sourceTime12: sourceView.time12,
    sourceOffset: sourceView.offsetLabel,
    sourceDst: isDaylightSaving(instant, input.fromZone),
    convertedDate: destView.date,
    convertedTime: destView.time,
    convertedTime12: destView.time12,
    convertedOffset: destView.offsetLabel,
    convertedDst: isDaylightSaving(instant, input.toZone),
    convertedLongDate: longDate,
    dayDelta,
    dayDeltaLabel: dayDeltaLabel(dayDelta),
    offsetDiffMinutes: offsetDiff,
    offsetDiffLabel: formatDiffLabel(offsetDiff),
    ambiguousNote,
    primaryLabel: 'Converted local time',
    primaryValue: `${longDate} · ${displayTime}`,
    breakdown,
    summaryText: [
      'Time Zone Calculator — Omega Calculators',
      '',
      breakdown,
      '',
      MODEL_NOTE,
      DISCLAIMER,
    ].join('\n'),
  };
}
