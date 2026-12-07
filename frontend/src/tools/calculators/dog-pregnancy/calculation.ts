/**
 * Omni Dog Pregnancy: dueDate = matingDate + 63 days (bidirectional).
 * https://www.omnicalculator.com/biology/dog-pregnancy
 */

import { addDaysToIsoDate } from '@/tools/calculators/loan/calculation';
import type { DogPregnancyResult } from './types';

export const GESTATION_DAYS = 63;

export const SOURCE_NOTE =
  'Omni: due date = mating date + 63 days (and mating = due − 63). Estimate only.';

export const DISCLAIMER =
  'Educational calendar estimate only. Gestation varies by breed and individual; confirm with a veterinarian.';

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

export function calculateDogPregnancy(input: {
  matingDate: string;
  dueDate: string;
  lastEdited: 'matingDate' | 'dueDate';
  todayIso?: string;
}): DogPregnancyResult {
  let matingDateIso = input.matingDate.trim();
  let dueDateIso = input.dueDate.trim();

  if (input.lastEdited === 'matingDate') {
    if (!isValidIsoDate(matingDateIso)) {
      throw new Error('Enter a valid mating date.');
    }
    dueDateIso = addDaysToIsoDate(matingDateIso, GESTATION_DAYS);
  } else {
    if (!isValidIsoDate(dueDateIso)) {
      throw new Error('Enter a valid due date.');
    }
    matingDateIso = addDaysToIsoDate(dueDateIso, -GESTATION_DAYS);
  }

  if (!isValidIsoDate(matingDateIso) || !isValidIsoDate(dueDateIso)) {
    throw new Error('Could not resolve mating and due dates.');
  }

  const todayIso = input.todayIso ?? todayUtcIso();
  const daysUntilDue = daysBetweenUtc(todayIso, dueDateIso);

  return {
    matingDateIso,
    dueDateIso,
    matingDateLabel: formatUsDate(matingDateIso),
    dueDateLabel: formatUsDate(dueDateIso),
    daysUntilDue,
    interpretation: `Mating ${formatUsDate(matingDateIso)} → due ${formatUsDate(dueDateIso)} (+${GESTATION_DAYS} days). ${daysUntilDue >= 0 ? `${daysUntilDue} day(s) until due` : `${Math.abs(daysUntilDue)} day(s) past due`} (UTC calendar).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
