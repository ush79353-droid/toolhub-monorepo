import type {
  MoonPhaseName,
  MoonPhaseResult,
  PhaseEventFocus,
} from './types';
import { DISCLAIMER, MODEL_NOTE, SYNODIC_MONTH } from './types';

const ISO = /^(\d{4})-(\d{2})-(\d{2})$/;

/** Julian Day at 00:00 UTC for a calendar date (Meeus). */
export function dateToJulianDay(iso: string): number {
  const m = ISO.exec(iso.trim());
  if (!m) throw new Error('Invalid date');
  let y = Number(m[1]);
  let mo = Number(m[2]);
  const d = Number(m[3]);
  if (mo <= 2) {
    y -= 1;
    mo += 12;
  }
  const A = Math.floor(y / 100);
  const B = 2 - A + Math.floor(A / 4);
  return (
    Math.floor(365.25 * (y + 4716)) +
    Math.floor(30.6001 * (mo + 1)) +
    d +
    B -
    1524.5
  );
}

export function julianDayToIso(jd: number): string {
  // Meeus inverse at 00:00-ish; round to nearest civil day for display
  const J = jd + 0.5;
  const Z = Math.floor(J);
  const F = J - Z;
  let A = Z;
  if (Z >= 2299161) {
    const alpha = Math.floor((Z - 1867216.25) / 36524.25);
    A = Z + 1 + alpha - Math.floor(alpha / 4);
  }
  const B = A + 1524;
  const C = Math.floor((B - 122.1) / 365.25);
  const D = Math.floor(365.25 * C);
  const E = Math.floor((B - D) / 30.6001);
  const day = B - D - Math.floor(30.6001 * E) + F;
  const dayInt = Math.floor(day + 1e-9);
  const month = E < 14 ? E - 1 : E - 13;
  const year = month > 2 ? C - 4716 : C - 4715;
  return `${String(year).padStart(4, '0')}-${String(month).padStart(2, '0')}-${String(dayInt).padStart(2, '0')}`;
}

/**
 * Mean New Moon Julian Day for lunation index k (Meeus ch.49, mean only).
 * k=0 ≈ 2000-01-06 New Moon.
 */
export function meanNewMoonJd(k: number): number {
  const T = k / 1236.85;
  return (
    2451550.09765 +
    SYNODIC_MONTH * k +
    0.0001337 * T * T -
    0.00000015 * T * T * T +
    0.00000000073 * T * T * T * T
  );
}

/** Approximate lunation index near a Julian day. */
export function lunationIndexNear(jd: number): number {
  return (jd - 2451550.09765) / SYNODIC_MONTH;
}

export function findPreviousNewMoonJd(jd: number): number {
  let k = Math.floor(lunationIndexNear(jd));
  let nm = meanNewMoonJd(k);
  while (nm > jd) {
    k -= 1;
    nm = meanNewMoonJd(k);
  }
  while (meanNewMoonJd(k + 1) <= jd) {
    k += 1;
    nm = meanNewMoonJd(k);
  }
  return nm;
}

export function findNextNewMoonJd(jd: number): number {
  let k = Math.ceil(lunationIndexNear(jd));
  let nm = meanNewMoonJd(k);
  // Strictly after jd (exclude exact instant as "next")
  while (nm <= jd) {
    k += 1;
    nm = meanNewMoonJd(k);
  }
  return nm;
}

export function findPreviousFullMoonJd(jd: number): number {
  // Full ≈ New + half synodic
  let k = Math.floor(lunationIndexNear(jd) - 0.5);
  let fm = meanNewMoonJd(k) + SYNODIC_MONTH / 2;
  while (fm > jd) {
    k -= 1;
    fm = meanNewMoonJd(k) + SYNODIC_MONTH / 2;
  }
  while (meanNewMoonJd(k + 1) + SYNODIC_MONTH / 2 <= jd) {
    k += 1;
    fm = meanNewMoonJd(k) + SYNODIC_MONTH / 2;
  }
  return fm;
}

export function findNextFullMoonJd(jd: number): number {
  let k = Math.ceil(lunationIndexNear(jd) - 0.5);
  let fm = meanNewMoonJd(k) + SYNODIC_MONTH / 2;
  while (fm <= jd) {
    k += 1;
    fm = meanNewMoonJd(k) + SYNODIC_MONTH / 2;
  }
  return fm;
}

export function calculateMoonAge(jd: number): number {
  const prev = findPreviousNewMoonJd(jd);
  let age = jd - prev;
  if (age < 0) age = 0;
  if (age >= SYNODIC_MONTH) age %= SYNODIC_MONTH;
  return age;
}

export function calculateMoonPhaseAngle(ageInDays: number): number {
  return (360 * ageInDays) / SYNODIC_MONTH;
}

/** Illuminated fraction 0–1 from phase angle (spherical approx). */
export function calculateMoonIllumination(phaseAngleDeg: number): number {
  const rad = (phaseAngleDeg * Math.PI) / 180;
  return (1 - Math.cos(rad)) / 2;
}

export function getMoonPhaseName(phaseAngleDeg: number): MoonPhaseName {
  const a = ((phaseAngleDeg % 360) + 360) % 360;
  if (a < 22.5 || a >= 337.5) return 'New Moon';
  if (a < 67.5) return 'Waxing Crescent';
  if (a < 112.5) return 'First Quarter';
  if (a < 157.5) return 'Waxing Gibbous';
  if (a < 202.5) return 'Full Moon';
  if (a < 247.5) return 'Waning Gibbous';
  if (a < 292.5) return 'Last Quarter';
  return 'Waning Crescent';
}

export function isWaxingPhase(phaseAngleDeg: number): boolean {
  const a = ((phaseAngleDeg % 360) + 360) % 360;
  return a > 0 && a < 180;
}

export function getNextMoonPhase(
  jd: number,
  phase: PhaseEventFocus
): number {
  return phase === 'new' ? findNextNewMoonJd(jd) : findNextFullMoonJd(jd);
}

function formatDisplayDate(iso: string): string {
  const m = ISO.exec(iso);
  if (!m) return iso;
  const dt = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(dt);
}

export function calculateMoonPhase(dateIso: string): MoonPhaseResult {
  const jd = dateToJulianDay(dateIso);
  const ageInDays = calculateMoonAge(jd);
  const phaseAngle = calculateMoonPhaseAngle(ageInDays);
  const illumination = calculateMoonIllumination(phaseAngle);
  const phaseName = getMoonPhaseName(phaseAngle);
  const waxing = isWaxingPhase(phaseAngle);

  const previousNewMoonIso = julianDayToIso(findPreviousNewMoonJd(jd));
  const nextNewMoonIso = julianDayToIso(findNextNewMoonJd(jd));
  const previousFullMoonIso = julianDayToIso(findPreviousFullMoonJd(jd));
  const nextFullMoonIso = julianDayToIso(findNextFullMoonJd(jd));

  return {
    phaseName,
    illumination,
    ageInDays,
    phaseAngle,
    isWaxing: waxing,
    previousNewMoonIso,
    nextNewMoonIso,
    previousFullMoonIso,
    nextFullMoonIso,
    focusedEventIso: nextFullMoonIso,
    focusedEventLabel: 'Next Full Moon',
    selectedDate: dateIso,
    selectedDateLabel: formatDisplayDate(dateIso),
    primaryLabel: phaseName,
    secondaryLines: [
      `Date: ${formatDisplayDate(dateIso)} (UTC calendar day)`,
      `Illumination: ${(illumination * 100).toFixed(1)}%`,
      `Moon age: ${ageInDays.toFixed(2)} days`,
      `Phase angle: ${phaseAngle.toFixed(1)}°`,
      `Trend: ${
        phaseName === 'New Moon' || phaseName === 'Full Moon'
          ? 'Transition'
          : waxing
            ? 'Waxing'
            : 'Waning'
      }`,
    ],
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function withEventFocus(
  result: MoonPhaseResult,
  focus: PhaseEventFocus
): MoonPhaseResult {
  const focusedEventIso =
    focus === 'new' ? result.nextNewMoonIso : result.nextFullMoonIso;
  const focusedEventLabel =
    focus === 'new' ? 'Next New Moon' : 'Next Full Moon';
  return {
    ...result,
    focusedEventIso,
    focusedEventLabel,
    secondaryLines: [
      ...result.secondaryLines.filter(
        (l) => !l.startsWith('Next New') && !l.startsWith('Next Full')
      ),
      `${focusedEventLabel}: ${formatDisplayDate(focusedEventIso)}`,
    ],
  };
}

export function formatResultSummary(
  result: MoonPhaseResult,
  pageUrl: string,
  more: boolean
): string {
  const lines = [
    'Moon Phase Calculator — Omega Calculators',
    '',
    `Date: ${result.selectedDateLabel}`,
    `Phase: ${result.phaseName}`,
    `Illumination: ${(result.illumination * 100).toFixed(1)}%`,
    `Moon age: ${result.ageInDays.toFixed(2)} days`,
  ];
  if (more) {
    lines.push(
      `Phase angle: ${result.phaseAngle.toFixed(1)}°`,
      `Previous New Moon: ${result.previousNewMoonIso}`,
      `Next New Moon: ${result.nextNewMoonIso}`,
      `Previous Full Moon: ${result.previousFullMoonIso}`,
      `Next Full Moon: ${result.nextFullMoonIso}`
    );
  } else {
    lines.push(`${result.focusedEventLabel}: ${result.focusedEventIso}`);
  }
  lines.push('', result.modelNote, result.disclaimer, '', pageUrl);
  return lines.join('\n');
}
