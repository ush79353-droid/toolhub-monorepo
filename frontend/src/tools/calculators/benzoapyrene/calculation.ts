import { findCity } from './cities';
import type { BenzoapyreneInput, BenzoapyreneResult } from './types';

/**
 * Omni Benzo[a]pyrene exposure:
 * indoors_conc = outdoors × (1 − modifier%/100)
 * bap_day = outdoors×(t_out/24)×V + indoors×((24−t_out)/24)×V
 * bap_year = bap_day × 365.25
 * mainstream_ng/cig = sidestream / 3.5 (defaults 52 / 3.5 ≈ 14.86)
 * cigarette_eq/yr = bap_year / mainstream
 * https://www.omnicalculator.com/ecology/benzoapyrene
 */

export const SIDESTREAM_NG = 52;
export const SIDESTREAM_MULTIPLIER = 3.5;
export const DAYS_PER_YEAR = 365.25;

function round(n: number, d = 4): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

function parsePos(raw: string, label: string): number {
  const t = raw.trim();
  if (!t) throw new Error(`Enter ${label}.`);
  const n = Number(t);
  if (!Number.isFinite(n) || n < 0) {
    throw new Error(`${label} must be ≥ 0.`);
  }
  return n;
}

export function calculateBenzoapyrene(
  input: BenzoapyreneInput,
): BenzoapyreneResult {
  const city = findCity(input.cityId);
  const outdoor = parsePos(input.outdoorBapNgM3, 'outdoor B[a]P concentration');
  const tOut = parsePos(input.timeOutdoorsHrs, 'time spent outside');
  if (tOut > 24) throw new Error('Time outdoors cannot exceed 24 hours.');
  const volume = parsePos(input.totalAirM3Day, 'total air inhaled');
  if (!(volume > 0)) throw new Error('Total air inhaled must be positive.');
  const modPct = parsePos(input.indoorsModifierPct, 'indoors B[a]P modifier');
  if (modPct > 100) throw new Error('Indoors modifier cannot exceed 100%.');

  const mod = modPct / 100;
  const indoors = outdoor * (1 - mod);
  const airOut = volume * (tOut / 24);
  const airIn = volume * ((24 - tOut) / 24);
  const bapDay = outdoor * airOut + indoors * airIn;
  const bapYear = bapDay * DAYS_PER_YEAR;
  const mainstream = SIDESTREAM_NG / SIDESTREAM_MULTIPLIER;
  const cigEq = bapYear / mainstream;

  return {
    bapInhaledNgYear: round(bapYear, 0),
    mainstreamNgPerCigarette: round(mainstream, 2),
    cigaretteEquivalencePerYear: round(cigEq, 0),
    indoorsBapNgM3: round(indoors, 4),
    belowEu1: outdoor < 1,
    belowWho012: outdoor < 0.12,
    no2UgM3: city?.no2 ?? 0,
    pm10UgM3: city?.pm10 ?? 0,
    pm25UgM3: city?.pm25 ?? 0,
    interpretation: `≈ ${round(bapYear, 0)} ng/yr B[a]P inhaled (~${round(cigEq, 0)} cigarette-equivalents/yr). Comparison only — not a safety claim.`,
    sourceNote:
      'Omni Benzo[a]pyrene: indoor=outdoor×(1−mod%); year=day×365.25; cig factor sidestream 52 ng / 3.5.',
    disclaimer:
      'Exposure comparison only — not medical advice or a claim that cigarette equivalence is safe.',
  };
}
