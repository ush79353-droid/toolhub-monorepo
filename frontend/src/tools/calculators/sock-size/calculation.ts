/**
 * Sock size lookup — shoe/foot → sock range. mm base for length.
 * Shoe regional sync uses the Omega shoe chart (same monorepo module).
 */

import { convertShoeSize as convertRegionalShoe } from '../shoe-size-conversion/calculation';
import {
  CHART_SOURCE,
  getChildSockChart,
  getMenSockChart,
  getWomenSockChart,
} from './chart-data';
import type {
  AdultGender,
  SockCategory,
  SockRangeEntry,
  SockShoeSystem,
  SockSizeResult,
} from './types';
import {
  CATEGORY_LABELS,
  GENDER_LABELS,
  SHOE_SYSTEM_LABELS,
} from './types';

export const MM_PER_CM = 10;
export const MM_PER_INCH = 25.4;

export function convertLengthToMm(
  value: number,
  unit: 'mm' | 'cm' | 'in',
): number {
  if (unit === 'mm') return value;
  if (unit === 'cm') return value * MM_PER_CM;
  return value * MM_PER_INCH;
}

export function convertMmToLength(
  mm: number,
  unit: 'mm' | 'cm' | 'in',
): number {
  if (unit === 'mm') return mm;
  if (unit === 'cm') return mm / MM_PER_CM;
  return mm / MM_PER_INCH;
}

export function fmt(n: number, digits = 2): string {
  if (!Number.isFinite(n)) return '—';
  const rounded = Number(n.toFixed(digits));
  if (Object.is(rounded, -0) || rounded === 0) return '0';
  return String(rounded);
}

export function formatShoeSize(n: number): string {
  if (!Number.isFinite(n)) return '—';
  if (Math.abs(n - Math.round(n)) < 1e-9) return String(Math.round(n));
  return fmt(n, 1);
}

export function formatRange(min: number, max: number): string {
  return `${formatShoeSize(min)}–${formatShoeSize(max)}`;
}

function inRange(value: number, min: number, max: number): boolean {
  return value + 1e-9 >= min && value - 1e-9 <= max;
}

function chartFor(
  category: SockCategory,
  gender: AdultGender,
): readonly SockRangeEntry[] {
  if (category === 'child') return getChildSockChart();
  return gender === 'woman' ? getWomenSockChart() : getMenSockChart();
}

/** Prefer tighter shoe window when overlapping (e.g. 8–10 vs 9–11). */
function pickBestByShoe(
  chart: readonly SockRangeEntry[],
  system: 'us' | 'uk' | 'eu',
  value: number,
): SockRangeEntry | null {
  const matches = chart.filter((row) => {
    if (system === 'us') return inRange(value, row.usShoeMin, row.usShoeMax);
    if (system === 'uk') return inRange(value, row.ukMin, row.ukMax);
    return inRange(value, row.euMin, row.euMax);
  });
  if (matches.length === 0) return null;
  const mid = (r: SockRangeEntry) => {
    if (system === 'us') return (r.usShoeMin + r.usShoeMax) / 2;
    if (system === 'uk') return (r.ukMin + r.ukMax) / 2;
    return (r.euMin + r.euMax) / 2;
  };
  const span = (r: SockRangeEntry) => {
    if (system === 'us') return r.usShoeMax - r.usShoeMin;
    if (system === 'uk') return r.ukMax - r.ukMin;
    return r.euMax - r.euMin;
  };
  // Prefer closer midpoint; on a shared boundary prefer the larger range
  // (size-up), then tighter span.
  matches.sort((a, b) => {
    const da = Math.abs(value - mid(a));
    const db = Math.abs(value - mid(b));
    if (Math.abs(da - db) > 1e-9) return da - db;
    if (Math.abs(mid(a) - mid(b)) > 1e-9) return mid(b) - mid(a);
    return span(a) - span(b);
  });
  return matches[0]!;
}

function pickBestByFoot(
  chart: readonly SockRangeEntry[],
  footMm: number,
): { entry: SockRangeEntry; between: boolean } | null {
  if (chart.length === 0) return null;
  const first = chart[0]!;
  const last = chart[chart.length - 1]!;
  if (footMm < first.footMinMm - 5 || footMm > last.footMaxMm + 5) {
    return null;
  }

  const containing = chart.filter((r) =>
    inRange(footMm, r.footMinMm, r.footMaxMm),
  );
  if (containing.length > 0) {
    containing.sort(
      (a, b) =>
        a.footMaxMm - a.footMinMm - (b.footMaxMm - b.footMinMm),
    );
    return { entry: containing[0]!, between: false };
  }

  let best = first;
  let bestDist = Infinity;
  for (const row of chart) {
    const mid = (row.footMinMm + row.footMaxMm) / 2;
    const d = Math.abs(footMm - mid);
    if (d < bestDist) {
      best = row;
      bestDist = d;
    }
  }
  return { entry: best, between: true };
}

function resolveFootAndShoes(args: {
  category: SockCategory;
  adultGender: AdultGender;
  sourceSystem: SockShoeSystem;
  sourceValue: number;
}): {
  footMm: number;
  us: number | null;
  uk: number | null;
  eu: number | null;
} | null {
  const { category, adultGender, sourceSystem, sourceValue } = args;

  if (sourceSystem === 'foot-mm') {
    return { footMm: sourceValue, us: null, uk: null, eu: null };
  }
  if (sourceSystem === 'foot-cm') {
    return {
      footMm: convertLengthToMm(sourceValue, 'cm'),
      us: null,
      uk: null,
      eu: null,
    };
  }
  if (sourceSystem === 'foot-in') {
    return {
      footMm: convertLengthToMm(sourceValue, 'in'),
      us: null,
      uk: null,
      eu: null,
    };
  }

  if (category === 'adult') {
    const shoeSystem =
      sourceSystem === 'us'
        ? adultGender === 'woman'
          ? 'us-women'
          : 'us-men'
        : sourceSystem === 'uk'
          ? 'uk'
          : 'eu';
    const shoe = convertRegionalShoe({
      category: 'adult',
      sourceSystem: shoeSystem,
      sourceValue,
    });
    if (!shoe?.adult) return null;
    return {
      footMm: shoe.footLengthMm,
      us:
        adultGender === 'woman' ? shoe.adult.usWomen : shoe.adult.usMen,
      uk: shoe.adult.uk,
      eu: shoe.adult.eu,
    };
  }

  // Child: map US/UK/EU via child shoe chart
  const childSystem =
    sourceSystem === 'us'
      ? 'us-child'
      : sourceSystem === 'uk'
        ? 'uk-child'
        : 'eu-child';
  const shoe = convertRegionalShoe({
    category: 'child',
    sourceSystem: childSystem,
    sourceValue,
  });
  if (!shoe?.child) return null;
  return {
    footMm: shoe.footLengthMm,
    us: shoe.child.usChild,
    uk: shoe.child.ukChild,
    eu: shoe.child.euChild,
  };
}

export function calculateSockSize(args: {
  category: SockCategory;
  adultGender: AdultGender;
  sourceSystem: SockShoeSystem;
  sourceValue: number;
}): SockSizeResult | null {
  const { category, adultGender, sourceSystem, sourceValue } = args;
  const chart = chartFor(category, adultGender);
  const resolved = resolveFootAndShoes(args);
  if (!resolved) return null;

  let entry: SockRangeEntry | null = null;
  let between = false;

  if (sourceSystem === 'us' || sourceSystem === 'uk' || sourceSystem === 'eu') {
    entry = pickBestByShoe(chart, sourceSystem, sourceValue);
  }

  if (!entry) {
    const byFoot = pickBestByFoot(chart, resolved.footMm);
    if (!byFoot) return null;
    entry = byFoot.entry;
    between = byFoot.between;
  } else {
    // Also flag if foot from shoe chart is outside sock foot window
    if (!inRange(resolved.footMm, entry.footMinMm, entry.footMaxMm)) {
      between = true;
    }
  }

  const warnings: string[] = [
    'Recommended sizing is approximate. Always check the sock manufacturer’s size chart for the best fit.',
    'Sock size labels (like 9–11) are not the same as shoe size 9–11.',
  ];
  if (between) {
    warnings.push(
      'Your measurement falls near a boundary between sock ranges — try both neighboring sizes if possible.',
    );
  }
  if (category === 'adult') {
    warnings.push(
      'Compression socks may need calf/ankle measurements beyond shoe size.',
    );
  }

  const genderLabel =
    category === 'adult' ? GENDER_LABELS[adultGender] : null;

  return {
    category,
    adultGender: category === 'adult' ? adultGender : null,
    sourceSystem,
    sourceValue: formatShoeSize(sourceValue),
    recommendedSock: entry.sockLabel,
    generalSize: entry.generalSize,
    footLengthMm: resolved.footMm,
    footMinMm: entry.footMinMm,
    footMaxMm: entry.footMaxMm,
    usShoe: resolved.us,
    ukShoe: resolved.uk,
    euShoe: resolved.eu,
    usShoeRange: formatRange(entry.usShoeMin, entry.usShoeMax),
    ukShoeRange: formatRange(entry.ukMin, entry.ukMax),
    euShoeRange: formatRange(entry.euMin, entry.euMax),
    band: entry.band ?? null,
    approximate: true,
    chartSource: CHART_SOURCE,
    explanation:
      `Approximate ${CATEGORY_LABELS[category].toLowerCase()}` +
      (genderLabel ? ` ${genderLabel.toLowerCase()}` : '') +
      ` sock size ${entry.sockLabel} (${entry.generalSize}) from ${SHOE_SYSTEM_LABELS[sourceSystem]} ${formatShoeSize(sourceValue)}. ` +
      `Typical foot window ${entry.footMinMm}–${entry.footMaxMm} mm.`,
    warnings,
    formulaSteps: [
      `Category: ${CATEGORY_LABELS[category]}${genderLabel ? ` · ${genderLabel}` : ''}`,
      `Source: ${SHOE_SYSTEM_LABELS[sourceSystem]} = ${formatShoeSize(sourceValue)}`,
      `Foot length (reference): ${fmt(resolved.footMm, 1)} mm`,
      `Sock: ${entry.sockLabel} · General: ${entry.generalSize}`,
      `Shoe windows — US ${formatRange(entry.usShoeMin, entry.usShoeMax)} · UK ${formatRange(entry.ukMin, entry.ukMax)} · EU ${formatRange(entry.euMin, entry.euMax)}`,
    ],
  };
}

export function getDisplayShoeValue(
  result: SockSizeResult,
  system: SockShoeSystem,
): string {
  if (system === 'foot-mm') return fmt(result.footLengthMm, 1);
  if (system === 'foot-cm') {
    return fmt(convertMmToLength(result.footLengthMm, 'cm'), 2);
  }
  if (system === 'foot-in') {
    return fmt(convertMmToLength(result.footLengthMm, 'in'), 2);
  }
  if (system === 'us' && result.usShoe != null) {
    return formatShoeSize(result.usShoe);
  }
  if (system === 'uk' && result.ukShoe != null) {
    return formatShoeSize(result.ukShoe);
  }
  if (system === 'eu' && result.euShoe != null) {
    return formatShoeSize(result.euShoe);
  }
  return '—';
}
