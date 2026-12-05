/**
 * Age on Other Planets Calculator — convert Earth age to planetary years
 * via orbital periods (Earth years). Not rotation periods.
 */

export type InputMode = 'earth-age' | 'date-of-birth';

export type PlanetId =
  | 'mercury'
  | 'venus'
  | 'earth'
  | 'mars'
  | 'jupiter'
  | 'saturn'
  | 'uranus'
  | 'neptune';

export interface PlanetDefinition {
  id: PlanetId;
  name: string;
  /** Sidereal orbital period in Earth years (NASA / IAU-style constants). */
  orbitalPeriodEarthYears: number;
  /** Approximate CSS fill for educational diagram (not to scale). */
  color: string;
}

/** Centralized orbital periods — do not scatter these constants. */
export const PLANETS: readonly PlanetDefinition[] = [
  {
    id: 'mercury',
    name: 'Mercury',
    orbitalPeriodEarthYears: 0.2408467,
    color: '#A8A8A8',
  },
  {
    id: 'venus',
    name: 'Venus',
    orbitalPeriodEarthYears: 0.61519726,
    color: '#E8CDA0',
  },
  {
    id: 'earth',
    name: 'Earth',
    orbitalPeriodEarthYears: 1,
    color: '#4B8BBE',
  },
  {
    id: 'mars',
    name: 'Mars',
    orbitalPeriodEarthYears: 1.8808476,
    color: '#C1440E',
  },
  {
    id: 'jupiter',
    name: 'Jupiter',
    orbitalPeriodEarthYears: 11.862615,
    color: '#C88B3A',
  },
  {
    id: 'saturn',
    name: 'Saturn',
    orbitalPeriodEarthYears: 29.447498,
    color: '#E4D191',
  },
  {
    id: 'uranus',
    name: 'Uranus',
    orbitalPeriodEarthYears: 84.016846,
    color: '#7EC8C8',
  },
  {
    id: 'neptune',
    name: 'Neptune',
    orbitalPeriodEarthYears: 164.79132,
    color: '#3E54A3',
  },
] as const;

/** Mean Gregorian year length in days (DOB → decimal Earth years). */
export const MEAN_GREGORIAN_YEAR_DAYS = 365.2425;

export const MODEL_NOTE =
  'Planetary age = Earth age ÷ orbital period in Earth years. Orbital period is one revolution around the Sun—not a planet’s day (rotation). Manual Earth age uses your entered years; date-of-birth mode uses exclusive elapsed calendar days ÷ 365.2425 for decimal Earth years.';

export const DISCLAIMER =
  'Educational astronomy helper only—approximate orbital periods. Not for legal age verification or scientific ephemerides.';

export const GUIDANCE_NOTE =
  'Your age on other planets is calculated using each planet’s orbital period around the Sun. Since every planet takes a different amount of time to complete one orbit, your age varies from planet to planet.';

export interface AgeOnOtherPlanetsInput {
  mode: InputMode;
  /** Manual Earth age in years (string draft). */
  earthAgeYears: string;
  dateOfBirth: string;
  /** Reference “as of” date for DOB mode (defaults to today). */
  referenceDate: string;
}

export interface PlanetAgeRow {
  id: PlanetId;
  name: string;
  orbitalPeriodEarthYears: number;
  ageYears: number;
  ageYearsLabel: string;
  orbitalPeriodLabel: string;
}

export interface AgeOnOtherPlanetsResult {
  mode: InputMode;
  earthAgeYears: number;
  earthAgeLabel: string;
  earthDaysApproximate: number | null;
  earthDaysExact: number | null;
  birthDateLabel: string | null;
  referenceDateLabel: string | null;
  planets: PlanetAgeRow[];
  modelNote: string;
  disclaimer: string;
}

export type AgeOnOtherPlanetsFieldErrors = {
  form?: string;
  earthAgeYears?: string;
  dateOfBirth?: string;
  referenceDate?: string;
};

export function localTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createEmptyInput(
  referenceDate = localTodayIso()
): AgeOnOtherPlanetsInput {
  return {
    mode: 'earth-age',
    earthAgeYears: '30',
    dateOfBirth: '',
    referenceDate,
  };
}

export function createBlankInput(
  referenceDate = localTodayIso()
): AgeOnOtherPlanetsInput {
  return {
    mode: 'earth-age',
    earthAgeYears: '',
    dateOfBirth: '',
    referenceDate,
  };
}
