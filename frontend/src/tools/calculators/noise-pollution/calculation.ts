/**
 * NIOSH recommended exposure limit (REL) duration for continuous noise.
 *
 * T(hours) = 8 × 2^((85 − L) / 3)
 * where L is A-weighted sound level in dBA, criterion level 85 dBA for 8 h,
 * and exchange rate 3 dB (halving time per +3 dB).
 *
 * Source: NIOSH Criteria for a Recommended Standard: Occupational Noise
 * Exposure (DHHS/NIOSH Publication 98-126) and subsequent REL statements.
 * https://www.cdc.gov/niosh/docs/98-126/
 *
 * Educational occupational estimate only — not a guarantee of no hearing
 * injury and not a substitute for a full industrial-hygiene assessment.
 *
 * Screenshot note: a reference capture showing 95 dB → 2 h does **not** match
 * NIOSH 3 dB (95 dBA → ≈0.794 h). NIOSH yields 2 h at 91 dBA. This module
 * implements the NIOSH formula from the build brief.
 */

import type { NoisePollutionInput, NoisePollutionResult } from './types';

export const NIOSH_CRITERION_DBA = 85;
export const NIOSH_EXCHANGE_DB = 3;
export const NIOSH_REFERENCE_HOURS = 8;

/** Practical UI domain for continuous occupational levels. */
export const LEVEL_MIN_DBA = 40;
export const LEVEL_MAX_DBA = 140;

export function allowableExposureHours(levelDba: number): number {
  return (
    NIOSH_REFERENCE_HOURS *
    2 ** ((NIOSH_CRITERION_DBA - levelDba) / NIOSH_EXCHANGE_DB)
  );
}

/**
 * Split duration into h/m/s without inventing sub-second precision for display.
 * Hours may exceed 24 when L is below the criterion.
 */
export function splitDuration(hours: number): {
  hoursPart: number;
  minutesPart: number;
  secondsPart: number;
} {
  if (!Number.isFinite(hours) || hours < 0) {
    return { hoursPart: 0, minutesPart: 0, secondsPart: 0 };
  }
  const totalSeconds = Math.round(hours * 3600);
  const hoursPart = Math.floor(totalSeconds / 3600);
  const rem = totalSeconds % 3600;
  const minutesPart = Math.floor(rem / 60);
  const secondsPart = rem % 60;
  return { hoursPart, minutesPart, secondsPart };
}

export function formatDuration(
  hoursPart: number,
  minutesPart: number,
  secondsPart: number,
): string {
  const parts: string[] = [];
  if (hoursPart > 0) {
    parts.push(`${hoursPart} ${hoursPart === 1 ? 'hour' : 'hours'}`);
  }
  if (minutesPart > 0 || (hoursPart > 0 && secondsPart > 0)) {
    parts.push(`${minutesPart} ${minutesPart === 1 ? 'minute' : 'minutes'}`);
  }
  if (secondsPart > 0 || parts.length === 0) {
    parts.push(`${secondsPart} ${secondsPart === 1 ? 'second' : 'seconds'}`);
  }
  return parts.join(' ');
}

export function calculateNoisePollution(
  input: NoisePollutionInput,
): NoisePollutionResult | null {
  const raw = input.levelDba.trim();
  if (!raw) return null;
  const levelDba = Number(raw);
  if (!Number.isFinite(levelDba)) return null;
  if (levelDba < LEVEL_MIN_DBA || levelDba > LEVEL_MAX_DBA) return null;

  const hours = allowableExposureHours(levelDba);
  const { hoursPart, minutesPart, secondsPart } = splitDuration(hours);

  return {
    levelDba,
    hours,
    hoursPart,
    minutesPart,
    secondsPart,
    formattedDuration: formatDuration(hoursPart, minutesPart, secondsPart),
    formulaNote: `NIOSH REL: T = ${NIOSH_REFERENCE_HOURS} × 2^((${NIOSH_CRITERION_DBA} − L) / ${NIOSH_EXCHANGE_DB}) hours with L in dBA.`,
    disclaimer:
      'Occupational estimate using the NIOSH 85 dBA / 3 dB exchange recommendation. It does not guarantee absence of hearing injury, certify regulatory compliance (OSHA uses different rules), or replace workplace noise monitoring.',
  };
}
