/**
 * Omni Llama Calculator (gestation due date).
 * due = mating + 342 days; earliest +332; latest +352.
 * https://www.omnicalculator.com/biology/llama
 */

import { addDaysToIsoDate } from '@/tools/calculators/loan/calculation';
import type { LlamaResult } from './types';

export const GESTATION_DAYS = 342;
export const EARLIEST_DAYS = 332;
export const LATEST_DAYS = 352;

export const SOURCE_NOTE =
  'Omni: due date = mating + 342 days; typical window mating +332 to +352.';

export const DISCLAIMER =
  'Calendar estimate only — llama/alpaca gestation varies; confirm with a veterinarian.';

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

export function calculateLlama(input: {
  matingDate: string;
  dueDate: string;
  lastEdited: 'matingDate' | 'dueDate';
  todayIso?: string;
}): LlamaResult {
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

  const earliestIso = addDaysToIsoDate(matingDateIso, EARLIEST_DAYS);
  const latestIso = addDaysToIsoDate(matingDateIso, LATEST_DAYS);
  const todayIso = input.todayIso ?? todayUtcIso();
  const daysUntilDue = daysBetweenUtc(todayIso, dueDateIso);
  const pregnancyDay = daysBetweenUtc(matingDateIso, todayIso);

  return {
    matingDateIso,
    dueDateIso,
    earliestIso,
    latestIso,
    matingDateLabel: formatUsDate(matingDateIso),
    dueDateLabel: formatUsDate(dueDateIso),
    earliestLabel: formatUsDate(earliestIso),
    latestLabel: formatUsDate(latestIso),
    daysUntilDue,
    pregnancyDay,
    interpretation: `Mating ${formatUsDate(matingDateIso)} → due ${formatUsDate(dueDateIso)} (+${GESTATION_DAYS}d). Window ${formatUsDate(earliestIso)}–${formatUsDate(latestIso)}. Day ${pregnancyDay}; ${daysUntilDue >= 0 ? `${daysUntilDue}d until due` : `${Math.abs(daysUntilDue)}d past due`}.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
