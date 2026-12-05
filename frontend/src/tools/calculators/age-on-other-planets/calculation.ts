import {
  calculateTotalDays,
  compareCalendarDates,
  formatLongDate,
  isValidDate,
} from '@/tools/calculators/age/calculation';
import {
  DISCLAIMER,
  MEAN_GREGORIAN_YEAR_DAYS,
  MODEL_NOTE,
  PLANETS,
  type AgeOnOtherPlanetsInput,
  type AgeOnOtherPlanetsResult,
  type PlanetAgeRow,
  type PlanetDefinition,
  type PlanetId,
} from './types';

export {
  isValidDate,
  compareCalendarDates,
  formatLongDate,
  calculateTotalDays,
  MEAN_GREGORIAN_YEAR_DAYS,
  PLANETS,
};

/** Planetary age = Earth age ÷ orbital period (Earth years). */
export function planetaryAgeYears(
  earthAgeYears: number,
  orbitalPeriodEarthYears: number
): number {
  if (!Number.isFinite(earthAgeYears) || earthAgeYears < 0) {
    throw new Error('Invalid Earth age');
  }
  if (
    !Number.isFinite(orbitalPeriodEarthYears) ||
    orbitalPeriodEarthYears <= 0
  ) {
    throw new Error('Invalid orbital period');
  }
  return earthAgeYears / orbitalPeriodEarthYears;
}

export function formatAgeYears(value: number): string {
  if (!Number.isFinite(value)) return '—';
  const rounded = Math.round(value * 100) / 100;
  return rounded.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function formatOrbitalPeriod(years: number): string {
  if (years === 1) return '1 Earth year';
  const rounded = Math.round(years * 100) / 100;
  return `${rounded.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} Earth years`;
}

export function buildPlanetRows(earthAgeYears: number): PlanetAgeRow[] {
  return PLANETS.map((planet: PlanetDefinition) => {
    const ageYears = planetaryAgeYears(
      earthAgeYears,
      planet.orbitalPeriodEarthYears
    );
    return {
      id: planet.id,
      name: planet.name,
      orbitalPeriodEarthYears: planet.orbitalPeriodEarthYears,
      ageYears,
      ageYearsLabel: formatAgeYears(ageYears),
      orbitalPeriodLabel: formatOrbitalPeriod(planet.orbitalPeriodEarthYears),
    };
  });
}

export function getPlanetAge(
  earthAgeYears: number,
  planetId: PlanetId
): number {
  const planet = PLANETS.find((p) => p.id === planetId);
  if (!planet) throw new Error(`Unknown planet: ${planetId}`);
  return planetaryAgeYears(earthAgeYears, planet.orbitalPeriodEarthYears);
}

/** Manual Earth age → approximate Earth days via mean Gregorian year. */
export function approximateEarthDaysFromYears(earthAgeYears: number): number {
  return earthAgeYears * MEAN_GREGORIAN_YEAR_DAYS;
}

/** DOB path: exclusive elapsed days → decimal Earth years. */
export function earthAgeFromDates(
  dateOfBirth: string,
  referenceDate: string
): { earthAgeYears: number; earthDaysExact: number } {
  if (!isValidDate(dateOfBirth) || !isValidDate(referenceDate)) {
    throw new Error('Invalid date');
  }
  if (compareCalendarDates(referenceDate, dateOfBirth) < 0) {
    throw new Error('Reference date before birth');
  }
  const earthDaysExact = calculateTotalDays(dateOfBirth, referenceDate, false);
  return {
    earthDaysExact,
    earthAgeYears: earthDaysExact / MEAN_GREGORIAN_YEAR_DAYS,
  };
}

export function calculateAgeOnOtherPlanets(
  input: AgeOnOtherPlanetsInput
): AgeOnOtherPlanetsResult {
  if (input.mode === 'earth-age') {
    const earthAgeYears = Number(String(input.earthAgeYears).trim());
    if (!Number.isFinite(earthAgeYears) || earthAgeYears < 0) {
      throw new Error('Invalid Earth age');
    }
    const planets = buildPlanetRows(earthAgeYears);
    return {
      mode: 'earth-age',
      earthAgeYears,
      earthAgeLabel: formatAgeYears(earthAgeYears),
      earthDaysApproximate: approximateEarthDaysFromYears(earthAgeYears),
      earthDaysExact: null,
      birthDateLabel: null,
      referenceDateLabel: null,
      planets,
      modelNote: MODEL_NOTE,
      disclaimer: DISCLAIMER,
    };
  }

  const dob = input.dateOfBirth.trim();
  const ref = input.referenceDate.trim();
  const { earthAgeYears, earthDaysExact } = earthAgeFromDates(dob, ref);
  const planets = buildPlanetRows(earthAgeYears);
  return {
    mode: 'date-of-birth',
    earthAgeYears,
    earthAgeLabel: formatAgeYears(earthAgeYears),
    earthDaysApproximate: null,
    earthDaysExact,
    birthDateLabel: formatLongDate(dob),
    referenceDateLabel: formatLongDate(ref),
    planets,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: AgeOnOtherPlanetsResult,
  pageUrl: string
): string {
  const lines = [
    'Age on Other Planets Calculator',
    `Earth age: ${result.earthAgeLabel} years`,
    ...result.planets.map(
      (p) => `${p.name}: ${p.ageYearsLabel} planetary years`
    ),
    pageUrl,
  ];
  return lines.join('\n');
}
