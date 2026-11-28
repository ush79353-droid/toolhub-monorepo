/**
 * Shoe size conversion — chart lookup by size or foot length (mm base).
 * Always convert from the original source — never chain rounded outputs.
 */

import {
  ADULT_SHOE_CHART,
  BAND_LABELS,
  CHART_SOURCE,
  CHILD_SHOE_CHART,
  getAdultShoeChart,
  getChildShoeChart,
} from './chart-data';
import type {
  AdultShoeEntry,
  AdultShoeSystem,
  ChildShoeEntry,
  ChildShoeSystem,
  ShoeCategory,
  ShoeSizeResult,
  ShoeSizeSystem,
} from './types';
import {
  ADULT_SYSTEM_LABELS,
  CATEGORY_LABELS,
  CHILD_SYSTEM_LABELS,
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
  // Preserve half sizes without trailing .0
  if (Math.abs(n - Math.round(n)) < 1e-9) return String(Math.round(n));
  return fmt(n, 1);
}

function approxEqual(a: number, b: number, eps = 0.051): boolean {
  return Math.abs(a - b) <= eps;
}

function adultField(
  entry: AdultShoeEntry,
  system: AdultShoeSystem,
): number | null {
  if (system === 'us-men') return entry.usMen;
  if (system === 'us-women') return entry.usWomen;
  if (system === 'uk') return entry.uk;
  if (system === 'eu') return entry.eu;
  if (system === 'jp-cm') return entry.jpCm;
  if (system === 'foot-mm') return entry.footLengthMm;
  if (system === 'foot-cm') return entry.footLengthMm / MM_PER_CM;
  if (system === 'foot-in') return entry.footLengthMm / MM_PER_INCH;
  return null;
}

function childField(
  entry: ChildShoeEntry,
  system: ChildShoeSystem,
): number | null {
  if (system === 'us-child') return entry.usChild;
  if (system === 'uk-child') return entry.ukChild;
  if (system === 'eu-child') return entry.euChild;
  if (system === 'foot-mm') return entry.footLengthMm;
  if (system === 'foot-cm') return entry.footLengthMm / MM_PER_CM;
  if (system === 'foot-in') return entry.footLengthMm / MM_PER_INCH;
  return null;
}

function isFootSystem(system: ShoeSizeSystem): boolean {
  return (
    system === 'foot-mm' || system === 'foot-cm' || system === 'foot-in'
  );
}

function sourceToFootMm(
  system: ShoeSizeSystem,
  value: number,
): number | null {
  if (system === 'foot-mm') return value;
  if (system === 'foot-cm') return convertLengthToMm(value, 'cm');
  if (system === 'foot-in') return convertLengthToMm(value, 'in');
  return null;
}

export function findNearestAdultByFoot(
  footMm: number,
): {
  entry: AdultShoeEntry;
  isBetween: boolean;
  note: string | null;
} | null {
  const chart = getAdultShoeChart();
  if (chart.length === 0) return null;
  const first = chart[0]!;
  const last = chart[chart.length - 1]!;
  if (footMm < first.footLengthMm - 8 || footMm > last.footLengthMm + 8) {
    return null;
  }

  let best = first;
  let bestDist = Math.abs(footMm - first.footLengthMm);
  for (const row of chart) {
    const d = Math.abs(footMm - row.footLengthMm);
    if (d < bestDist) {
      best = row;
      bestDist = d;
    }
  }
  const exact = bestDist <= 2;
  const note = exact
    ? null
    : `Foot length ${fmt(footMm, 1)} mm is nearest to chart ${best.footLengthMm} mm (US Men ${formatShoeSize(best.usMen)}).`;
  return { entry: best, isBetween: !exact, note };
}

export function findNearestChildByFoot(
  footMm: number,
): {
  entry: ChildShoeEntry;
  isBetween: boolean;
  note: string | null;
} | null {
  const chart = getChildShoeChart();
  if (chart.length === 0) return null;
  const first = chart[0]!;
  const last = chart[chart.length - 1]!;
  if (footMm < first.footLengthMm - 8 || footMm > last.footLengthMm + 8) {
    return null;
  }

  let best = first;
  let bestDist = Math.abs(footMm - first.footLengthMm);
  for (const row of chart) {
    const d = Math.abs(footMm - row.footLengthMm);
    if (d < bestDist) {
      best = row;
      bestDist = d;
    }
  }
  const exact = bestDist <= 3;
  const note = exact
    ? null
    : `Foot length ${fmt(footMm, 1)} mm is nearest to chart ${best.footLengthMm} mm (${BAND_LABELS[best.band]} US ${formatShoeSize(best.usChild)}).`;
  return { entry: best, isBetween: !exact, note };
}

export function findAdultBySystem(
  system: AdultShoeSystem,
  value: number,
): {
  entry: AdultShoeEntry;
  isBetween: boolean;
  note: string | null;
  ambiguous: boolean;
} | null {
  if (isFootSystem(system)) {
    const mm = sourceToFootMm(system, value);
    if (mm == null) return null;
    const nearest = findNearestAdultByFoot(mm);
    if (!nearest) return null;
    return { ...nearest, ambiguous: false };
  }

  const chart = getAdultShoeChart();
  const exact = chart.filter((row) => {
    const f = adultField(row, system);
    return f != null && approxEqual(f, value);
  });
  if (exact.length === 1) {
    return {
      entry: exact[0]!,
      isBetween: false,
      note: null,
      ambiguous: false,
    };
  }
  if (exact.length > 1) {
    return {
      entry: exact[0]!,
      isBetween: false,
      note: 'Multiple chart rows share this label — using the first match.',
      ambiguous: true,
    };
  }

  // Nearest by field value
  let best: AdultShoeEntry | null = null;
  let bestDist = Infinity;
  for (const row of chart) {
    const f = adultField(row, system);
    if (f == null) continue;
    const d = Math.abs(f - value);
    if (d < bestDist) {
      best = row;
      bestDist = d;
    }
  }
  if (!best || bestDist > 1.1) return null;
  const label = ADULT_SYSTEM_LABELS[system];
  return {
    entry: best,
    isBetween: bestDist > 0.05,
    note:
      bestDist > 0.05
        ? `${label} ${formatShoeSize(value)} is nearest to chart ${formatShoeSize(adultField(best, system)!) }.`
        : null,
    ambiguous: false,
  };
}

export function findChildBySystem(
  system: ChildShoeSystem,
  value: number,
): {
  entry: ChildShoeEntry;
  isBetween: boolean;
  note: string | null;
  ambiguous: boolean;
} | null {
  if (isFootSystem(system)) {
    const mm = sourceToFootMm(system, value);
    if (mm == null) return null;
    const nearest = findNearestChildByFoot(mm);
    if (!nearest) return null;
    return { ...nearest, ambiguous: false };
  }

  const chart = getChildShoeChart();
  const exact = chart.filter((row) => {
    const f = childField(row, system);
    return f != null && approxEqual(f, value);
  });

  if (exact.length >= 1) {
    // Prefer younger/smaller foot when US kids numbers repeat in youth.
    const sorted = [...exact].sort(
      (a, b) => a.footLengthMm - b.footLengthMm,
    );
    const entry = sorted[0]!;
    const ambiguous = exact.length > 1;
    return {
      entry,
      isBetween: false,
      note: ambiguous
        ? `US/UK child numbers can repeat across toddler and youth. Using ${BAND_LABELS[entry.band]} (smaller foot). Check the other band if needed.`
        : null,
      ambiguous,
    };
  }

  let best: ChildShoeEntry | null = null;
  let bestDist = Infinity;
  for (const row of chart) {
    const f = childField(row, system);
    if (f == null) continue;
    const d = Math.abs(f - value);
    if (d < bestDist) {
      best = row;
      bestDist = d;
    }
  }
  if (!best || bestDist > 1.1) return null;
  const label = CHILD_SYSTEM_LABELS[system];
  return {
    entry: best,
    isBetween: bestDist > 0.05,
    note:
      bestDist > 0.05
        ? `${label} ${formatShoeSize(value)} is nearest to chart ${formatShoeSize(childField(best, system)!) }.`
        : null,
    ambiguous: false,
  };
}

export function isAdultSystem(system: ShoeSizeSystem): system is AdultShoeSystem {
  return (
    system === 'us-men' ||
    system === 'us-women' ||
    system === 'uk' ||
    system === 'eu' ||
    system === 'jp-cm' ||
    isFootSystem(system)
  );
}

export function isChildSystem(system: ShoeSizeSystem): system is ChildShoeSystem {
  return (
    system === 'us-child' ||
    system === 'uk-child' ||
    system === 'eu-child' ||
    isFootSystem(system)
  );
}

export function getDisplayValue(
  result: ShoeSizeResult,
  system: ShoeSizeSystem,
): string {
  if (system === 'foot-mm') return fmt(result.footLengthMm, 1);
  if (system === 'foot-cm') {
    return fmt(convertMmToLength(result.footLengthMm, 'cm'), 2);
  }
  if (system === 'foot-in') {
    return fmt(convertMmToLength(result.footLengthMm, 'in'), 2);
  }
  if (result.adult) {
    if (system === 'us-men') return formatShoeSize(result.adult.usMen);
    if (system === 'us-women') return formatShoeSize(result.adult.usWomen);
    if (system === 'uk') return formatShoeSize(result.adult.uk);
    if (system === 'eu') return formatShoeSize(result.adult.eu);
    if (system === 'jp-cm') return formatShoeSize(result.adult.jpCm);
  }
  if (result.child) {
    if (system === 'us-child') return formatShoeSize(result.child.usChild);
    if (system === 'uk-child') return formatShoeSize(result.child.ukChild);
    if (system === 'eu-child') return formatShoeSize(result.child.euChild);
  }
  return '—';
}

export function convertShoeSize(args: {
  category: ShoeCategory;
  sourceSystem: ShoeSizeSystem;
  sourceValue: number;
}): ShoeSizeResult | null {
  const { category, sourceSystem, sourceValue } = args;
  const warnings: string[] = [];

  if (category === 'adult') {
    if (
      !isAdultSystem(sourceSystem) ||
      sourceSystem === 'us-child' ||
      sourceSystem === 'uk-child' ||
      sourceSystem === 'eu-child'
    ) {
      return null;
    }
    const adultSystem = sourceSystem as AdultShoeSystem;
    const found = findAdultBySystem(adultSystem, sourceValue);
    if (!found) return null;
    if (found.ambiguous) warnings.push(found.note ?? 'Ambiguous size label.');
    else if (found.note) warnings.push(found.note);

    const e = found.entry;
    warnings.push(
      'International size equivalences are approximate. Always check the manufacturer’s specific size chart.',
    );

    return {
      category: 'adult',
      sourceSystem,
      sourceValue: formatShoeSize(sourceValue),
      footLengthMm: e.footLengthMm,
      approximate: true,
      isBetweenSizes: found.isBetween,
      betweenNote: found.note,
      adult: {
        usMen: e.usMen,
        usWomen: e.usWomen,
        uk: e.uk,
        eu: e.eu,
        jpCm: e.jpCm,
      },
      child: null,
      chartSource: CHART_SOURCE,
      explanation:
        `Approximate adult equivalents from the Omega shoe chart for ${ADULT_SYSTEM_LABELS[adultSystem]} ${formatShoeSize(sourceValue)}. ` +
        `Canonical foot length ${e.footLengthMm} mm. Shoe interior length and brand lasts differ from measured foot length.`,
      warnings,
      formulaSteps: [
        `Category: ${CATEGORY_LABELS.adult}`,
        `Source: ${ADULT_SYSTEM_LABELS[adultSystem]} = ${formatShoeSize(sourceValue)}`,
        `Chart foot length: ${e.footLengthMm} mm`,
        `US Men ${formatShoeSize(e.usMen)} · US Women ${formatShoeSize(e.usWomen)} · UK ${formatShoeSize(e.uk)} · EU ${formatShoeSize(e.eu)} · JP/CM ${formatShoeSize(e.jpCm)}`,
      ],
    };
  }

  // child
  if (
    sourceSystem === 'us-men' ||
    sourceSystem === 'us-women' ||
    sourceSystem === 'uk' ||
    sourceSystem === 'eu' ||
    sourceSystem === 'jp-cm'
  ) {
    return null;
  }
  const childSystem = sourceSystem as ChildShoeSystem;
  const found = findChildBySystem(childSystem, sourceValue);
  if (!found) return null;
  if (found.note) warnings.push(found.note);
  warnings.push(
    'Children’s size numbers can overlap across toddler and youth. Confirm the age band on the product.',
  );
  warnings.push(
    'International size equivalences are approximate. Always check the manufacturer’s specific size chart.',
  );

  const e = found.entry;
  return {
    category: 'child',
    sourceSystem,
    sourceValue: formatShoeSize(sourceValue),
    footLengthMm: e.footLengthMm,
    approximate: true,
    isBetweenSizes: found.isBetween,
    betweenNote: found.note,
    adult: null,
    child: {
      band: e.band,
      usChild: e.usChild,
      ukChild: e.ukChild,
      euChild: e.euChild,
    },
    chartSource: CHART_SOURCE,
    explanation:
      `Approximate children’s equivalents (${BAND_LABELS[e.band]}) from the Omega shoe chart for ${CHILD_SYSTEM_LABELS[childSystem]} ${formatShoeSize(sourceValue)}. ` +
      `Canonical foot length ${e.footLengthMm} mm.`,
    warnings,
    formulaSteps: [
      `Category: ${CATEGORY_LABELS.child}`,
      `Band: ${BAND_LABELS[e.band]}`,
      `Source: ${CHILD_SYSTEM_LABELS[childSystem]} = ${formatShoeSize(sourceValue)}`,
      `Chart foot length: ${e.footLengthMm} mm`,
      `US ${formatShoeSize(e.usChild)} · UK ${formatShoeSize(e.ukChild)} · EU ${formatShoeSize(e.euChild)}`,
    ],
  };
}

export function listAdultSystems(): AdultShoeSystem[] {
  return [
    'us-men',
    'us-women',
    'uk',
    'eu',
    'jp-cm',
    'foot-mm',
    'foot-cm',
    'foot-in',
  ];
}

export function listChildSystems(): ChildShoeSystem[] {
  return [
    'us-child',
    'uk-child',
    'eu-child',
    'foot-mm',
    'foot-cm',
    'foot-in',
  ];
}

export { ADULT_SHOE_CHART, CHILD_SHOE_CHART, CHART_SOURCE };
