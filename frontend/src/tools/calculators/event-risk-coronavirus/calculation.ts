/**
 * Event Risk Calculator — Coronavirus (historical aggregate illustration).
 *
 * expectedInfected = attendance × estimated local prevalence.
 * Fractional expectation is kept distinct from an observed count.
 * No transmission / secondary-attack forecast.
 *
 * Live county/state COVID prevalence feeds used by early-pandemic event-risk
 * tools are retired. This module ships archival example prevalences plus a
 * custom-percent path, and an explicit unavailable state for the retired feed.
 */

import type {
  EventRiskCoronavirusInput,
  EventRiskCoronavirusResult,
  LocationId,
} from './types';

export const SOURCE_NOTE =
  'Historical aggregate illustration: expected infected attendees ≈ attendance × estimated local prevalence. Live regional COVID prevalence datasets are retired; archival examples and custom prevalence are for education only.';

export const DISCLAIMER =
  'Educational historical illustration only. Not a transmission forecast, clinical risk score, or current public-health guidance. Case ascertainment, date, and geography assumptions must be stated; prevalence is not a certainty of infection at the event.';

export interface LocationOption {
  id: LocationId;
  label: string;
  /** Null when Select, custom (user-supplied), or unavailable. */
  prevalenceFraction: number | null;
  kind: 'select' | 'archival' | 'custom' | 'unavailable';
  asOf: string;
}

export const LOCATION_OPTIONS: readonly LocationOption[] = [
  {
    id: '',
    label: 'Select',
    prevalenceFraction: null,
    kind: 'select',
    asOf: '',
  },
  {
    id: 'archival-2pct',
    label: 'Archival example — 2% prevalence',
    prevalenceFraction: 0.02,
    kind: 'archival',
    asOf: 'Illustrative fixture (not a live jurisdiction feed)',
  },
  {
    id: 'archival-1pct',
    label: 'Archival example — 1% prevalence',
    prevalenceFraction: 0.01,
    kind: 'archival',
    asOf: 'Illustrative fixture (not a live jurisdiction feed)',
  },
  {
    id: 'archival-05pct',
    label: 'Archival example — 0.5% prevalence',
    prevalenceFraction: 0.005,
    kind: 'archival',
    asOf: 'Illustrative fixture (not a live jurisdiction feed)',
  },
  {
    id: 'custom',
    label: 'Custom prevalence…',
    prevalenceFraction: null,
    kind: 'custom',
    asOf: 'User-supplied illustrative prevalence',
  },
  {
    id: 'live-feed-retired',
    label: 'Live regional COVID feed (retired)',
    prevalenceFraction: null,
    kind: 'unavailable',
    asOf: 'Former live county/state feeds are no longer maintained here',
  },
];

export function getLocationOption(id: LocationId): LocationOption {
  return (
    LOCATION_OPTIONS.find((o) => o.id === id) ?? LOCATION_OPTIONS[0]!
  );
}

function blankResult(
  locationLabel: string,
  assumptions: string,
): EventRiskCoronavirusResult {
  return {
    expectedInfected: null,
    prevalenceFraction: null,
    prevalencePercent: null,
    attendance: null,
    status: 'blank',
    locationLabel,
    assumptions,
    unavailableReason: null,
    disclaimer: DISCLAIMER,
    sourceNote: SOURCE_NOTE,
  };
}

export function calculateEventRiskCoronavirus(
  input: EventRiskCoronavirusInput,
  parsed: { attendance: number; customPrevalenceFraction: number | null },
): EventRiskCoronavirusResult {
  const loc = getLocationOption(input.locationId);

  if (loc.kind === 'select') {
    return blankResult('Select', 'Choose a location (or custom prevalence).');
  }

  if (loc.kind === 'unavailable') {
    return {
      expectedInfected: null,
      prevalenceFraction: null,
      prevalencePercent: null,
      attendance: parsed.attendance,
      status: 'unavailable',
      locationLabel: loc.label,
      assumptions: loc.asOf,
      unavailableReason:
        'Live regional COVID prevalence dataset is unavailable (retired). Use an archival example or enter a custom prevalence for illustration.',
      disclaimer: DISCLAIMER,
      sourceNote: SOURCE_NOTE,
    };
  }

  let prevalenceFraction: number | null = null;
  if (loc.kind === 'archival') {
    prevalenceFraction = loc.prevalenceFraction;
  } else if (loc.kind === 'custom') {
    prevalenceFraction = parsed.customPrevalenceFraction;
  }

  if (prevalenceFraction === null || !Number.isFinite(prevalenceFraction)) {
    return blankResult(loc.label, loc.asOf);
  }

  const expectedInfected = parsed.attendance * prevalenceFraction;
  const assumptions = [
    `Geography/selection: ${loc.label}.`,
    `Prevalence fraction: ${(prevalenceFraction * 100).toFixed(4).replace(/\.?0+$/, '')}% (${prevalenceFraction}).`,
    `Date / source: ${loc.asOf}.`,
    'Case ascertainment: illustrative; not adjusted for under-reporting or testing policy.',
    'Model: expected count = attendance × prevalence (no secondary transmission).',
  ].join(' ');

  return {
    expectedInfected,
    prevalenceFraction,
    prevalencePercent: prevalenceFraction * 100,
    attendance: parsed.attendance,
    status: 'ok',
    locationLabel: loc.label,
    assumptions,
    unavailableReason: null,
    disclaimer: DISCLAIMER,
    sourceNote: SOURCE_NOTE,
  };
}
