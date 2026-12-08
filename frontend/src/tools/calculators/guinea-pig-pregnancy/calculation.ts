/**
 * Omni Guinea Pig Pregnancy.
 * due_date = breeding_date + 65
 * earliest = breeding + 59; latest = breeding + 72
 * pregnancyDay = today − breeding; difference = due − today
 * https://www.omnicalculator.com/biology/guinea-pig-pregnancy
 */

import { addDaysToIsoDate } from '@/tools/calculators/loan/calculation';
import type { GuineaPigPregnancyResult } from './types';

export const GESTATION_DAYS = 65;
export const EARLIEST_DAYS = 59;
export const LATEST_DAYS = 72;

export const SOURCE_NOTE =
  'Omni: due = breeding + 65 days; typical window breeding +59 to +72 days.';

export const DISCLAIMER =
  'Calendar estimate only — guinea pig gestation varies; confirm with an exotic-pet veterinarian.';

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

export function isValidIsoDate(iso: string): boolean {
  if (!ISO_DATE.test(iso)) return false;
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return (
    dt.getUTCFullYear() === y &&
    dt.getUTCMonth() === m - 1 &&
    dt.getUTCDate() === d
  );
}

export function formatUsDate(iso: string): string {
  const [y, m, d] = iso.split('-');
  return `${m}/${d}/${y}`;
}

function parseUtc(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

export function daysBetweenUtc(fromIso: string, toIso: string): number {
  const ms = parseUtc(toIso).getTime() - parseUtc(fromIso).getTime();
  return Math.round(ms / 86_400_000);
}

export function todayUtcIso(now = new Date()): string {
  return `${now.getUTCFullYear()}-${String(now.getUTCMonth() + 1).padStart(2, '0')}-${String(now.getUTCDate()).padStart(2, '0')}`;
}

export function calculateGuineaPigPregnancy(input: {
  breedingDate: string;
  dueDate: string;
  lastEdited: 'breedingDate' | 'dueDate';
  todayIso?: string;
}): GuineaPigPregnancyResult {
  let breedingDateIso = input.breedingDate.trim();
  let dueDateIso = input.dueDate.trim();

  if (input.lastEdited === 'breedingDate') {
    if (!isValidIsoDate(breedingDateIso)) {
      throw new Error('Enter a valid breeding date.');
    }
    dueDateIso = addDaysToIsoDate(breedingDateIso, GESTATION_DAYS);
  } else {
    if (!isValidIsoDate(dueDateIso)) {
      throw new Error('Enter a valid due date.');
    }
    breedingDateIso = addDaysToIsoDate(dueDateIso, -GESTATION_DAYS);
  }

  if (!isValidIsoDate(breedingDateIso) || !isValidIsoDate(dueDateIso)) {
    throw new Error('Could not resolve breeding and due dates.');
  }

  const earliestIso = addDaysToIsoDate(breedingDateIso, EARLIEST_DAYS);
  const latestIso = addDaysToIsoDate(breedingDateIso, LATEST_DAYS);
  const todayIso = input.todayIso ?? todayUtcIso();
  const daysUntilDue = daysBetweenUtc(todayIso, dueDateIso);
  const pregnancyDay = daysBetweenUtc(breedingDateIso, todayIso);

  return {
    breedingDateIso,
    dueDateIso,
    earliestIso,
    latestIso,
    breedingDateLabel: formatUsDate(breedingDateIso),
    dueDateLabel: formatUsDate(dueDateIso),
    earliestLabel: formatUsDate(earliestIso),
    latestLabel: formatUsDate(latestIso),
    daysUntilDue,
    pregnancyDay,
    interpretation: `Breeding ${formatUsDate(breedingDateIso)} → due ${formatUsDate(dueDateIso)} (+${GESTATION_DAYS}d). Window ${formatUsDate(earliestIso)}–${formatUsDate(latestIso)}. Day ${pregnancyDay}; ${daysUntilDue >= 0 ? `${daysUntilDue}d until due` : `${Math.abs(daysUntilDue)}d past due`}.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
