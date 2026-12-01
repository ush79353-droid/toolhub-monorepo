/** Historical event-risk illustration — attendance × local prevalence. */

export type LocationId =
  | ''
  | 'archival-2pct'
  | 'archival-1pct'
  | 'archival-05pct'
  | 'custom'
  | 'live-feed-retired';

export interface EventRiskCoronavirusInput {
  locationId: LocationId;
  eventSizeRaw: string;
  /** Used only when locationId === 'custom' (percent, e.g. "2" = 2%). */
  customPrevalencePercentRaw: string;
}

export interface EventRiskCoronavirusResult {
  /** Null when no location selected or dataset unavailable. */
  expectedInfected: number | null;
  prevalenceFraction: number | null;
  prevalencePercent: number | null;
  attendance: number | null;
  status: 'blank' | 'ok' | 'unavailable';
  locationLabel: string;
  assumptions: string;
  unavailableReason: string | null;
  disclaimer: string;
  sourceNote: string;
}

export type EventRiskCoronavirusFieldErrors = {
  eventSizeRaw?: string;
  customPrevalencePercentRaw?: string;
  locationId?: string;
};

export function createDefaultInput(): EventRiskCoronavirusInput {
  return {
    locationId: '',
    eventSizeRaw: '',
    customPrevalencePercentRaw: '',
  };
}

export function createEmptyInput(): EventRiskCoronavirusInput {
  return createDefaultInput();
}

export function inputsEqual(
  a: EventRiskCoronavirusInput,
  b: EventRiskCoronavirusInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
