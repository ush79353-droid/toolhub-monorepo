import type { CatalogStation } from './types';

/**
 * Curated stations. Prefer explicit qualifying counts when the source states them.
 * Otherwise qualifying is reconstructed as round(validYears × publishedPct/100)
 * and the UI discloses that reconstruction.
 *
 * Primary source for Minnesota sites: Minnesota DNR / State Climatology Office
 * “Historical Chances of a White Christmas” (≥1 inch snow on ground Dec 25 morning).
 * Twin Cities narrative: 37 brown Christmases in 124 years (1899–2024) → 87 qualifying.
 */
export const CATALOG_STATIONS: readonly CatalogStation[] = [
  {
    id: 'minneapolis-st-paul',
    label: 'Minneapolis / St. Paul, MN, USA',
    city: 'Minneapolis / St. Paul',
    region: 'Minnesota',
    country: 'USA',
    validYears: 124,
    publishedPct1Inch: 71,
    qualifyingExplicit: 87,
    periodLabel: '1899–2024 (Twin Cities snow depth)',
    thresholdInches: 1,
    source: 'Minnesota DNR / State Climatology Office (NWS compilation)',
    sourceUrl:
      'https://www.dnr.state.mn.us/climate/summaries_and_publications/white_christmas.html',
    notes:
      'Brown Christmases (0 or trace) = 37 of 124 → qualifying = 87. Table also lists 71% over 108 years for MSP.',
  },
  {
    id: 'duluth-airport',
    label: 'Duluth Airport, MN, USA',
    city: 'Duluth',
    region: 'Minnesota',
    country: 'USA',
    validYears: 54,
    publishedPct1Inch: 98,
    qualifyingExplicit: null,
    periodLabel: 'MN DNR station table (years of record as published)',
    thresholdInches: 1,
    source: 'Minnesota DNR White Christmas probabilities table',
    sourceUrl:
      'https://www.dnr.state.mn.us/climate/summaries_and_publications/white_christmas.html',
  },
  {
    id: 'international-falls',
    label: 'International Falls, MN, USA',
    city: 'International Falls',
    region: 'Minnesota',
    country: 'USA',
    validYears: 63,
    publishedPct1Inch: 97,
    qualifyingExplicit: null,
    periodLabel: 'MN DNR station table (years of record as published)',
    thresholdInches: 1,
    source: 'Minnesota DNR White Christmas probabilities table',
    sourceUrl:
      'https://www.dnr.state.mn.us/climate/summaries_and_publications/white_christmas.html',
  },
  {
    id: 'rochester-mn',
    label: 'Rochester, MN, USA',
    city: 'Rochester',
    region: 'Minnesota',
    country: 'USA',
    validYears: 63,
    publishedPct1Inch: 74,
    qualifyingExplicit: null,
    periodLabel: 'MN DNR station table (years of record as published)',
    thresholdInches: 1,
    source: 'Minnesota DNR White Christmas probabilities table',
    sourceUrl:
      'https://www.dnr.state.mn.us/climate/summaries_and_publications/white_christmas.html',
  },
  {
    id: 'st-cloud',
    label: 'St. Cloud, MN, USA',
    city: 'St. Cloud',
    region: 'Minnesota',
    country: 'USA',
    validYears: 64,
    publishedPct1Inch: 84,
    qualifyingExplicit: null,
    periodLabel: 'MN DNR station table (years of record as published)',
    thresholdInches: 1,
    source: 'Minnesota DNR White Christmas probabilities table',
    sourceUrl:
      'https://www.dnr.state.mn.us/climate/summaries_and_publications/white_christmas.html',
  },
  {
    id: 'bemidji',
    label: 'Bemidji Airport, MN, USA',
    city: 'Bemidji',
    region: 'Minnesota',
    country: 'USA',
    validYears: 65,
    publishedPct1Inch: 92,
    qualifyingExplicit: null,
    periodLabel: 'MN DNR station table (years of record as published)',
    thresholdInches: 1,
    source: 'Minnesota DNR White Christmas probabilities table',
    sourceUrl:
      'https://www.dnr.state.mn.us/climate/summaries_and_publications/white_christmas.html',
  },
  {
    id: 'custom',
    label: 'Custom / other location (enter your own counts)',
    city: 'Custom',
    region: '',
    country: '',
    validYears: 0,
    publishedPct1Inch: null,
    qualifyingExplicit: null,
    periodLabel: 'User-supplied observation counts',
    thresholdInches: 1,
    source: 'User-entered',
    sourceUrl: '',
  },
];

export function stationById(id: string): CatalogStation | undefined {
  return CATALOG_STATIONS.find((s) => s.id === id);
}

/** Resolve qualifying/valid for a catalog station. */
export function resolveStationCounts(station: CatalogStation): {
  qualifying: number;
  valid: number;
  reconstructionNote: string | null;
} | null {
  if (station.id === 'custom' || station.validYears <= 0) return null;
  if (station.qualifyingExplicit != null) {
    return {
      qualifying: station.qualifyingExplicit,
      valid: station.validYears,
      reconstructionNote: null,
    };
  }
  if (station.publishedPct1Inch == null) return null;
  const qualifying = Math.round(
    (station.validYears * station.publishedPct1Inch) / 100
  );
  return {
    qualifying,
    valid: station.validYears,
    reconstructionNote: `Qualifying years reconstructed as round(${station.validYears} × ${station.publishedPct1Inch}% / 100) from the published probability table.`,
  };
}
