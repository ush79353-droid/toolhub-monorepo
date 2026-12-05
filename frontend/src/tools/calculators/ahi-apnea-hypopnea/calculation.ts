/**
 * Apnea-Hypopnea Index (AHI), pure ADR-018.
 *
 * AHI (events/hour) = (apneas + hypopneas) / sleep_hours
 * sleep_hours = hours + minutes/60
 *
 * Adult OSA educational bands (AASM / clinical references):
 * - Normal: &lt; 5
 * - Mild: 5 to &lt; 15
 * - Moderate: 15 to &lt; 30
 * - Severe: ≥ 30
 *
 * Sources:
 * - NCBI Bookshelf NBK563147 (Obstructive Sleep Apnea)
 * - AASM adult OSA severity thresholds commonly cited for PSG AHI
 *
 * Educational sleep-study metric only — not a diagnosis.
 */

import type { AhiResult, AhiSeverity } from './types';

export function sleepDurationHours(hours: number, minutes: number): number {
  return hours + minutes / 60;
}

export function calculateAhi(input: {
  apneas: number;
  hypopneas: number;
  sleepHours: number;
  sleepMinutes: number;
}): AhiResult {
  const totalEvents = input.apneas + input.hypopneas;
  const sleepHoursExact = sleepDurationHours(input.sleepHours, input.sleepMinutes);
  const ahi = totalEvents / sleepHoursExact;
  const { severity, label } = categorizeAhi(ahi);

  return {
    ahi,
    totalEvents,
    sleepHoursExact,
    severity,
    severityLabel: label,
    formattedAhi: formatAhi(ahi),
    disclaimer:
      'AHI is a sleep-study metric (events per hour of sleep). Bands shown here are adult educational reference ranges and do not diagnose obstructive sleep apnea or replace clinical evaluation.',
  };
}

export function categorizeAhi(ahi: number): {
  severity: AhiSeverity;
  label: string;
} {
  if (!Number.isFinite(ahi) || ahi < 0) {
    return { severity: 'unknown', label: '—' };
  }
  if (ahi < 5) return { severity: 'normal', label: 'Normal range' };
  if (ahi < 15) return { severity: 'mild', label: 'Mild sleep apnea' };
  if (ahi < 30) return { severity: 'moderate', label: 'Moderate sleep apnea' };
  return { severity: 'severe', label: 'Severe sleep apnea' };
}

export function formatAhi(ahi: number): string {
  if (!Number.isFinite(ahi)) return '—';
  const rounded = Math.round(ahi * 10) / 10;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
}

export function roundAhi(ahi: number): number {
  return Math.round(ahi * 10) / 10;
}
