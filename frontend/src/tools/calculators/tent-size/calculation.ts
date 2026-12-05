import {
  DEFAULT_AREA_PER_GUEST_SQFT,
  DISCLAIMER,
  EXAMPLE_TENT_CATALOG,
  MODEL_NOTE,
  M_PER_FT,
  SQFT_PER_SQM,
  SQM_PER_SQFT,
  type AreaUnit,
  type LengthUnit,
  type SeatingArrangement,
  type TentCatalogEntry,
  type TentRecommendation,
  type TentSizeResult,
} from './types';

export function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

export function round4(n: number): number {
  return Math.round(n * 10000) / 10000;
}

export function convertSquareFeetToMeters(sqft: number): number {
  return sqft * SQM_PER_SQFT;
}

export function convertSquareMetersToFeet(sqm: number): number {
  return sqm * SQFT_PER_SQM;
}

export function lengthToFeet(value: number, unit: LengthUnit): number {
  return unit === 'm' ? value / M_PER_FT : value;
}

export function areaToSqFt(value: number, unit: AreaUnit): number {
  return unit === 'sqm' ? convertSquareMetersToFeet(value) : value;
}

export function formatArea(sqft: number, unit: AreaUnit): string {
  if (unit === 'sqm') {
    return `${round2(convertSquareFeetToMeters(sqft))} m²`;
  }
  return `${round2(sqft)} sq ft`;
}

export function defaultAreaPerGuestSqFt(
  seating: SeatingArrangement,
  customSqFt: number
): number {
  if (seating === 'custom') return customSqFt;
  return DEFAULT_AREA_PER_GUEST_SQFT[seating];
}

export function calculateGuestArea(
  guests: number,
  areaPerGuestSqFt: number
): number {
  if (
    !Number.isFinite(guests) ||
    guests < 0 ||
    !Number.isFinite(areaPerGuestSqFt) ||
    areaPerGuestSqFt < 0
  ) {
    throw new Error('Invalid guest area inputs');
  }
  return guests * areaPerGuestSqFt;
}

export function calculateBarArea(bars: number, areaPerBarSqFt: number): number {
  if (
    !Number.isFinite(bars) ||
    bars < 0 ||
    !Number.isFinite(areaPerBarSqFt) ||
    areaPerBarSqFt < 0
  ) {
    throw new Error('Invalid bar inputs');
  }
  return bars * areaPerBarSqFt;
}

export function calculateBuffetArea(
  stations: number,
  areaPerStationSqFt: number
): number {
  if (
    !Number.isFinite(stations) ||
    stations < 0 ||
    !Number.isFinite(areaPerStationSqFt) ||
    areaPerStationSqFt < 0
  ) {
    throw new Error('Invalid buffet inputs');
  }
  return stations * areaPerStationSqFt;
}

export function calculateWaiterStationArea(
  stations: number,
  areaPerStationSqFt: number
): number {
  if (
    !Number.isFinite(stations) ||
    stations < 0 ||
    !Number.isFinite(areaPerStationSqFt) ||
    areaPerStationSqFt < 0
  ) {
    throw new Error('Invalid waiter station inputs');
  }
  return stations * areaPerStationSqFt;
}

export function calculateDanceFloorAreaFromDancers(
  dancers: number,
  areaPerDancerSqFt: number
): number {
  if (
    !Number.isFinite(dancers) ||
    dancers < 0 ||
    !Number.isFinite(areaPerDancerSqFt) ||
    areaPerDancerSqFt < 0
  ) {
    throw new Error('Invalid dance floor inputs');
  }
  return dancers * areaPerDancerSqFt;
}

export function calculateRectAreaSqFt(
  length: number,
  width: number,
  unit: LengthUnit
): number {
  if (
    !Number.isFinite(length) ||
    length < 0 ||
    !Number.isFinite(width) ||
    width < 0
  ) {
    throw new Error('Invalid rectangle dimensions');
  }
  const lFt = lengthToFeet(length, unit);
  const wFt = lengthToFeet(width, unit);
  return lFt * wFt;
}

export function calculateAdditionalArea(parts: number[]): number {
  return parts.reduce((s, n) => {
    if (!Number.isFinite(n) || n < 0) throw new Error('Invalid additional area');
    return s + n;
  }, 0);
}

export function calculateContingencyArea(
  subtotalSqFt: number,
  contingencyPercent: number
): number {
  if (
    !Number.isFinite(subtotalSqFt) ||
    subtotalSqFt < 0 ||
    !Number.isFinite(contingencyPercent) ||
    contingencyPercent < 0 ||
    contingencyPercent > 100
  ) {
    throw new Error('Invalid contingency inputs');
  }
  return (subtotalSqFt * contingencyPercent) / 100;
}

export function calculateTotalTentArea(
  guestAreaSqFt: number,
  serviceAreaSqFt: number,
  additionalAreaSqFt: number,
  contingencyPercent: number
): {
  subtotalSqFt: number;
  contingencyAreaSqFt: number;
  totalRequiredSqFt: number;
} {
  const subtotalSqFt =
    guestAreaSqFt + serviceAreaSqFt + additionalAreaSqFt;
  const contingencyAreaSqFt = calculateContingencyArea(
    subtotalSqFt,
    contingencyPercent
  );
  return {
    subtotalSqFt,
    contingencyAreaSqFt,
    totalRequiredSqFt: subtotalSqFt + contingencyAreaSqFt,
  };
}

export function findRecommendedTentSize(
  requiredSqFt: number,
  catalog: readonly TentCatalogEntry[] = EXAMPLE_TENT_CATALOG
): {
  recommended: TentRecommendation | null;
  alternatives: TentRecommendation[];
  customSuggestionLabel: string | null;
} {
  if (!Number.isFinite(requiredSqFt) || requiredSqFt < 0) {
    throw new Error('Invalid required area');
  }

  const fits = catalog
    .filter((t) => t.areaSqFt + 1e-9 >= requiredSqFt)
    .slice()
    .sort((a, b) => a.areaSqFt - b.areaSqFt || a.widthFt - b.widthFt);

  if (fits.length === 0) {
    const side = Math.ceil(Math.sqrt(requiredSqFt));
    return {
      recommended: null,
      alternatives: [],
      customSuggestionLabel: `No listed example tent is large enough. Illustrative custom footprint ≈ ${side} × ${side} ft (${side * side} sq ft) — verify with a rental provider.`,
    };
  }

  const toRec = (t: TentCatalogEntry): TentRecommendation => ({
    widthFt: t.widthFt,
    lengthFt: t.lengthFt,
    areaSqFt: t.areaSqFt,
    label: t.label,
    unusedSqFt: round2(t.areaSqFt - requiredSqFt),
  });

  const recommended = toRec(fits[0]!);
  const alternatives = fits.slice(1, 4).map(toRec);
  return { recommended, alternatives, customSuggestionLabel: null };
}

export interface EngineInput {
  guests: number;
  seating: SeatingArrangement;
  areaPerGuestSqFt: number;
  bars: number;
  areaPerBarSqFt: number;
  buffets: number;
  areaPerBuffetSqFt: number;
  waiterStations: number;
  areaPerWaiterSqFt: number;
  danceFloorSqFt: number;
  stageSqFt: number;
  djBoothSqFt: number;
  photoBoothSqFt: number;
  entranceSqFt: number;
  equipmentSqFt: number;
  customAreaSqFt: number;
  contingencyPercent: number;
  displayUnit: AreaUnit;
}

export function calculateTentSize(input: EngineInput): TentSizeResult {
  const guestAreaSqFt = calculateGuestArea(
    input.guests,
    input.areaPerGuestSqFt
  );
  const barAreaSqFt = calculateBarArea(input.bars, input.areaPerBarSqFt);
  const buffetAreaSqFt = calculateBuffetArea(
    input.buffets,
    input.areaPerBuffetSqFt
  );
  const waiterAreaSqFt = calculateWaiterStationArea(
    input.waiterStations,
    input.areaPerWaiterSqFt
  );
  const serviceAreaSqFt = barAreaSqFt + buffetAreaSqFt + waiterAreaSqFt;

  const additionalAreaSqFt = calculateAdditionalArea([
    input.danceFloorSqFt,
    input.stageSqFt,
    input.djBoothSqFt,
    input.photoBoothSqFt,
    input.entranceSqFt,
    input.equipmentSqFt,
    input.customAreaSqFt,
  ]);

  const totals = calculateTotalTentArea(
    guestAreaSqFt,
    serviceAreaSqFt,
    additionalAreaSqFt,
    input.contingencyPercent
  );

  const rec = findRecommendedTentSize(totals.totalRequiredSqFt);

  return {
    guests: input.guests,
    seating: input.seating,
    areaPerGuestSqFt: round2(input.areaPerGuestSqFt),
    guestAreaSqFt: round2(guestAreaSqFt),
    barAreaSqFt: round2(barAreaSqFt),
    buffetAreaSqFt: round2(buffetAreaSqFt),
    waiterAreaSqFt: round2(waiterAreaSqFt),
    serviceAreaSqFt: round2(serviceAreaSqFt),
    danceFloorSqFt: round2(input.danceFloorSqFt),
    stageSqFt: round2(input.stageSqFt),
    djBoothSqFt: round2(input.djBoothSqFt),
    photoBoothSqFt: round2(input.photoBoothSqFt),
    entranceSqFt: round2(input.entranceSqFt),
    equipmentSqFt: round2(input.equipmentSqFt),
    customAreaSqFt: round2(input.customAreaSqFt),
    additionalAreaSqFt: round2(additionalAreaSqFt),
    subtotalSqFt: round2(totals.subtotalSqFt),
    contingencyPercent: round2(input.contingencyPercent),
    contingencyAreaSqFt: round2(totals.contingencyAreaSqFt),
    totalRequiredSqFt: round2(totals.totalRequiredSqFt),
    totalRequiredSqM: round2(
      convertSquareFeetToMeters(totals.totalRequiredSqFt)
    ),
    recommended: rec.recommended,
    alternatives: rec.alternatives,
    customSuggestionLabel: rec.customSuggestionLabel,
    displayUnit: input.displayUnit,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: TentSizeResult,
  url: string
): string {
  const unit = result.displayUnit;
  const lines = [
    'Tent Size Calculator — Omega Calculators',
    `Guests: ${result.guests} · seating: ${result.seating}`,
    `Area per guest: ${formatArea(result.areaPerGuestSqFt, unit)}`,
    `Guest area: ${formatArea(result.guestAreaSqFt, unit)}`,
    `Service area: ${formatArea(result.serviceAreaSqFt, unit)}`,
    `Additional area: ${formatArea(result.additionalAreaSqFt, unit)}`,
    `Contingency (${result.contingencyPercent}%): ${formatArea(result.contingencyAreaSqFt, unit)}`,
    `Total required: ${formatArea(result.totalRequiredSqFt, unit)} (${result.totalRequiredSqM} m²)`,
  ];
  if (result.recommended) {
    lines.push(
      `Recommended example tent: ${result.recommended.label} (${formatArea(result.recommended.areaSqFt, unit)})`,
      `Unused vs requirement: ${formatArea(result.recommended.unusedSqFt, unit)}`
    );
  } else if (result.customSuggestionLabel) {
    lines.push(result.customSuggestionLabel);
  }
  if (result.alternatives.length) {
    lines.push(
      `Alternatives: ${result.alternatives.map((a) => a.label).join(', ')}`
    );
  }
  lines.push(result.modelNote, result.disclaimer, url);
  return lines.join('\n');
}
