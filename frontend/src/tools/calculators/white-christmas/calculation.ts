import { resolveStationCounts, stationById } from './catalog';
import {
  DEPTH_UNITS,
  DISCLAIMER,
  MODEL_NOTE,
  type Coverage,
  type DepthUnit,
  type HistoricalResult,
  type CustomResult,
  type QualifyStatus,
  type TempUnit,
  type WhiteChristmasResult,
} from './types';

export function depthToCm(value: number, unit: DepthUnit): number {
  const u = DEPTH_UNITS.find((x) => x.value === unit);
  if (!u) throw new Error(`Unknown depth unit: ${unit}`);
  return value * u.toCm;
}

export function cmToUnit(cm: number, unit: DepthUnit): number {
  const u = DEPTH_UNITS.find((x) => x.value === unit);
  if (!u) throw new Error(`Unknown depth unit: ${unit}`);
  return cm / u.toCm;
}

export function convertSnowDepth(
  value: number,
  from: DepthUnit,
  to: DepthUnit
): number {
  return cmToUnit(depthToCm(value, from), to);
}

export function convertTemperature(
  value: number,
  from: TempUnit,
  to: TempUnit
): number {
  if (from === to) return value;
  if (from === 'C' && to === 'F') return (value * 9) / 5 + 32;
  return ((value - 32) * 5) / 9;
}

export function normalizeSnowDepthToInches(
  value: number,
  unit: DepthUnit
): number {
  return convertSnowDepth(value, unit, 'in');
}

/**
 * White Christmas Probability = (Qualifying / Valid) × 100
 * Missing years are never treated as snow-free — only valid observations count.
 */
export function calculateWhiteChristmasProbability(
  qualifying: number,
  valid: number
): number | null {
  if (
    !Number.isFinite(qualifying) ||
    !Number.isFinite(valid) ||
    valid <= 0 ||
    qualifying < 0 ||
    qualifying > valid
  ) {
    return null;
  }
  return (qualifying / valid) * 100;
}

export function formatThresholdLabel(cm: number, unit: DepthUnit): string {
  const v = cmToUnit(cm, unit);
  const rounded = Math.abs(v - Math.round(v)) < 1e-6 ? String(Math.round(v)) : v.toFixed(2);
  return `≥ ${rounded} ${unit}`;
}

export function evaluateWhiteChristmasConditions(args: {
  snowDepthCm: number | null;
  coverage: Coverage;
  thresholdCm: number;
}): { status: QualifyStatus; statusText: string } {
  const { snowDepthCm, coverage, thresholdCm } = args;
  if (coverage === 'none') {
    return {
      status: 'does-not-qualify',
      statusText:
        'No snow cover selected — does not meet a White Christmas snow-cover definition.',
    };
  }
  if (coverage === 'unknown' && (snowDepthCm == null || snowDepthCm < 0)) {
    return {
      status: 'insufficient',
      statusText: 'Snow coverage unknown and depth not provided.',
    };
  }
  if (snowDepthCm == null || snowDepthCm < 0) {
    return {
      status: 'insufficient',
      statusText: 'Enter a non-negative snow depth on the ground.',
    };
  }
  if (snowDepthCm + 1e-9 >= thresholdCm) {
    return {
      status: 'qualifies',
      statusText: `Snow depth ${snowDepthCm.toFixed(2)} cm meets the ${thresholdCm.toFixed(2)} cm threshold.`,
    };
  }
  return {
    status: 'does-not-qualify',
    statusText: `Snow depth ${snowDepthCm.toFixed(2)} cm is below the ${thresholdCm.toFixed(2)} cm threshold.`,
  };
}

export function buildHistoricalResult(args: {
  locationLabel: string;
  periodLabel: string;
  thresholdCm: number;
  thresholdUnit: DepthUnit;
  qualifying: number;
  valid: number;
  source: string;
  sourceUrl: string;
  reconstructionNote: string | null;
  dataAvailable: boolean;
  unavailableReason: string | null;
}): HistoricalResult {
  const pct = calculateWhiteChristmasProbability(args.qualifying, args.valid);
  return {
    locationLabel: args.locationLabel,
    periodLabel: args.periodLabel,
    thresholdCm: args.thresholdCm,
    thresholdLabel: formatThresholdLabel(args.thresholdCm, args.thresholdUnit),
    qualifyingYears: args.qualifying,
    validYears: args.valid,
    probabilityPercent: pct ?? 0,
    dataAvailable: args.dataAvailable && pct != null,
    unavailableReason: args.unavailableReason,
    source: args.source,
    sourceUrl: args.sourceUrl,
    reconstructionNote: args.reconstructionNote,
  };
}

export function buildCustomResult(args: {
  snowDepthCm: number | null;
  freshSnowfallCm: number | null;
  coverage: Coverage;
  temperatureC: number | null;
  observationDate: string;
  thresholdCm: number;
  thresholdUnit: DepthUnit;
}): CustomResult {
  const evaled = evaluateWhiteChristmasConditions({
    snowDepthCm: args.snowDepthCm,
    coverage: args.coverage,
    thresholdCm: args.thresholdCm,
  });
  return {
    snowDepthCm: args.snowDepthCm,
    freshSnowfallCm: args.freshSnowfallCm,
    coverage: args.coverage,
    temperatureC: args.temperatureC,
    observationDate: args.observationDate,
    thresholdCm: args.thresholdCm,
    thresholdLabel: formatThresholdLabel(args.thresholdCm, args.thresholdUnit),
    status: evaled.status,
    statusText: evaled.statusText,
  };
}

export function generateWhiteChristmasResult(args: {
  mode: 'historical' | 'custom';
  stationId: string;
  useCustomCounts: boolean;
  customLocationLabel: string;
  customQualifying: number;
  customValid: number;
  customPeriodLabel: string;
  thresholdCm: number;
  thresholdUnit: DepthUnit;
  snowDepthCm: number | null;
  freshSnowfallCm: number | null;
  coverage: Coverage;
  temperatureC: number | null;
  observationDate: string;
}): WhiteChristmasResult {
  if (args.mode === 'custom') {
    const custom = buildCustomResult({
      snowDepthCm: args.snowDepthCm,
      freshSnowfallCm: args.freshSnowfallCm,
      coverage: args.coverage,
      temperatureC: args.temperatureC,
      observationDate: args.observationDate,
      thresholdCm: args.thresholdCm,
      thresholdUnit: args.thresholdUnit,
    });
    const summary =
      custom.status === 'qualifies'
        ? `Qualifies as a White Christmas (${custom.thresholdLabel}).`
        : custom.status === 'does-not-qualify'
          ? `Does not qualify (${custom.thresholdLabel}).`
          : `Insufficient information (${custom.thresholdLabel}).`;
    return {
      mode: 'custom',
      historical: null,
      custom,
      summaryText: summary,
      modelNote: MODEL_NOTE,
      disclaimer: DISCLAIMER,
    };
  }

  let locationLabel = '';
  let periodLabel = '';
  let qualifying = 0;
  let valid = 0;
  let source = '';
  let sourceUrl = '';
  let reconstructionNote: string | null = null;
  let dataAvailable = false;
  let unavailableReason: string | null = null;

  if (args.useCustomCounts || args.stationId === 'custom') {
    locationLabel = args.customLocationLabel.trim() || 'Custom / user counts';
    periodLabel = args.customPeriodLabel.trim() || 'User-entered observations';
    qualifying = args.customQualifying;
    valid = args.customValid;
    source = 'User-entered observation counts';
    sourceUrl = '';
    if (valid <= 0) {
      unavailableReason =
        'Enter the number of valid Christmas observations (years with usable snow-depth records). Missing years must not be counted as snow-free.';
    } else if (qualifying < 0 || qualifying > valid) {
      unavailableReason =
        'Qualifying years must be between 0 and the number of valid observed years.';
    } else {
      dataAvailable = true;
    }
  } else {
    const station = stationById(args.stationId);
    if (!station) {
      unavailableReason =
        'Select a catalog station or enter manual observation counts.';
    } else {
      locationLabel = station.label;
      periodLabel = station.periodLabel;
      source = station.source;
      sourceUrl = station.sourceUrl;
      const resolved = resolveStationCounts(station);
      if (!resolved) {
        unavailableReason =
          'Historical snow-depth counts are unavailable for this station. Enter manual counts if you have a published series, or switch to Custom snow conditions.';
      } else {
        qualifying = resolved.qualifying;
        valid = resolved.valid;
        reconstructionNote = resolved.reconstructionNote;
        dataAvailable = true;
        const catalogThresholdCm = depthToCm(station.thresholdInches, 'in');
        if (Math.abs(args.thresholdCm - catalogThresholdCm) > 0.15) {
          reconstructionNote = [
            reconstructionNote,
            `Catalog counts use ≥${station.thresholdInches} in on the ground. Your selected threshold (${formatThresholdLabel(args.thresholdCm, args.thresholdUnit)}) differs — reinterpret carefully.`,
          ]
            .filter(Boolean)
            .join(' ');
        }
      }
    }
  }

  const historical = buildHistoricalResult({
    locationLabel: locationLabel || '—',
    periodLabel,
    thresholdCm: args.thresholdCm,
    thresholdUnit: args.thresholdUnit,
    qualifying,
    valid,
    source,
    sourceUrl,
    reconstructionNote,
    dataAvailable,
    unavailableReason,
  });

  const summary = historical.dataAvailable
    ? `${historical.locationLabel}: ${historical.probabilityPercent.toFixed(1)}% White Christmas frequency (${historical.qualifyingYears}/${historical.validYears} valid Dec 25 mornings; ${historical.thresholdLabel}). Historical frequency — not a forecast.`
    : historical.unavailableReason ??
      'Historical probability unavailable for the selected inputs.';

  return {
    mode: 'historical',
    historical,
    custom: null,
    summaryText: summary,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: WhiteChristmasResult,
  pageUrl: string
): string {
  return `${result.summaryText}\n${pageUrl}`;
}
