import {
  ACTIVITIES,
  C_NOT_FRACTION,
  INITIAL_K,
  ROOM_TYPES,
} from './presets';
import type {
  Co2BreathingEmissionInput,
  Co2BreathingEmissionResult,
} from './types';

/**
 * Omni CO₂ breathing emission (well-mixed room):
 * c = ((E·N)/(ACH·V))·(1−e^(−ACH·t)) + (cOut−cInit)·e^(−ACH·t) + cInit
 * cInit = k · same formula with E=min and cNot baseline
 * Outdoor UI is %, converted to volume fraction (/100).
 * https://www.omnicalculator.com/ecology/co2-breathing-emission
 */

export const SOURCE_NOTE =
  'Omni well-mixed room model with activity CO₂ emission rates (m³/h) and room-type air changes per hour.';

export const DISCLAIMER =
  'Educational indoor-air estimate only — not an occupational exposure assessment or medical advice. Ventilate occupied rooms; follow local indoor air guidance.';

const PEL_PPM = 5000;

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

function parsePos(raw: string, label: string): number {
  const t = raw.trim();
  if (!t) throw new Error(`Enter ${label}.`);
  const n = Number(t);
  if (!Number.isFinite(n) || !(n > 0)) {
    throw new Error(`${label} must be positive.`);
  }
  return n;
}

function parseNonNeg(raw: string, label: string): number {
  const t = raw.trim();
  if (!t) throw new Error(`Enter ${label}.`);
  const n = Number(t);
  if (!Number.isFinite(n) || n < 0) {
    throw new Error(`${label} must be zero or greater.`);
  }
  return n;
}

/** Well-mixed concentration (volume fraction). */
export function wellMixedConcentration(
  emissionM3h: number,
  people: number,
  ach: number,
  volumeM3: number,
  hours: number,
  outdoorFraction: number,
  initialFraction: number,
): number {
  if (!(volumeM3 > 0) || !(ach > 0) || !(hours >= 0)) {
    throw new Error('Room volume, ACH, and duration must allow a finite result.');
  }
  const decay = Math.exp(-ach * hours);
  return (
    ((emissionM3h * people) / (ach * volumeM3)) * (1 - decay) +
    (outdoorFraction - initialFraction) * decay +
    initialFraction
  );
}

function interpret(
  minPpm: number,
  maxPpm: number,
  crowded: boolean,
  maxPeople: number,
): string {
  const range = `${round(minPpm, 0)}–${round(maxPpm, 0)} ppm (${round((minPpm / 1e4), 4)}–${round(maxPpm / 1e4, 4)}%)`;
  if (maxPpm >= PEL_PPM) {
    return `Estimated CO₂ ≈ ${range} — already above the 5,000 ppm 8-hr permissible exposure limit with these settings.`;
  }
  const base = `Estimated CO₂ ≈ ${range}, under the 5,000 ppm 8-hr permissible exposure limit.`;
  if (crowded) {
    return `${base} Room looks crowded (max recommended ≈ ${maxPeople} people for this floor area).`;
  }
  return `${base} Fresh air breaks still help.`;
}

export function calculateCo2BreathingEmission(
  input: Co2BreathingEmissionInput,
): Co2BreathingEmissionResult {
  const room = ROOM_TYPES.find((r) => r.id === input.roomTypeId);
  if (!room) throw new Error('Select a room type.');

  const activity = ACTIVITIES.find((a) => a.id === input.activityId);
  if (!activity) throw new Error('Select an activity / stay type.');

  const people = parsePos(input.population, 'average room population');
  const hours = parseNonNeg(input.durationHours, 'usual stay duration');
  const outdoorPercent = parseNonNeg(
    input.outdoorPercent,
    'outdoor CO₂ concentration',
  );
  if (outdoorPercent > 5) {
    throw new Error('Outdoor CO₂ (%) looks too high — use percent, e.g. 0.04.');
  }

  const lengthM = parsePos(input.lengthM, 'room length');
  const widthM = parsePos(input.widthM, 'room width');
  const heightM = parsePos(input.heightM, 'ceiling height');

  let ach: number;
  if (room.ach == null) {
    ach = parsePos(input.customAch, 'air changes per hour');
  } else {
    ach = room.ach;
  }

  const floorAreaM2 = lengthM * widthM;
  const volumeM3 = floorAreaM2 * heightM;
  const outdoorFraction = outdoorPercent / 100;
  const k = INITIAL_K[input.initialState];

  const priorParen = wellMixedConcentration(
    activity.minCo2EmM3h,
    people,
    ach,
    volumeM3,
    hours,
    outdoorFraction,
    C_NOT_FRACTION,
  );
  const cInitial = k * priorParen;

  const cMin = wellMixedConcentration(
    activity.minCo2EmM3h,
    people,
    ach,
    volumeM3,
    hours,
    outdoorFraction,
    cInitial,
  );
  const cMax = wellMixedConcentration(
    activity.maxCo2EmM3h,
    people,
    ach,
    volumeM3,
    hours,
    outdoorFraction,
    cInitial,
  );

  const concentrationMinPpm = cMin * 1_000_000;
  const concentrationMaxPpm = cMax * 1_000_000;
  const maxRecommendedPeople = Math.floor(floorAreaM2 / 4);
  const crowded = people > maxRecommendedPeople && maxRecommendedPeople >= 0;
  const abovePel5000 = concentrationMaxPpm >= PEL_PPM;

  return {
    floorAreaM2: round(floorAreaM2, 2),
    volumeM3: round(volumeM3, 2),
    ach: round(ach, 8),
    maxRecommendedPeople,
    crowded,
    concentrationMinFraction: cMin,
    concentrationMaxFraction: cMax,
    concentrationMinPercent: round(cMin * 100, 4),
    concentrationMaxPercent: round(cMax * 100, 4),
    concentrationMinPpm: round(concentrationMinPpm, 0),
    concentrationMaxPpm: round(concentrationMaxPpm, 0),
    abovePel5000,
    interpretation: interpret(
      concentrationMinPpm,
      concentrationMaxPpm,
      crowded,
      maxRecommendedPeople,
    ),
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
