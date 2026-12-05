import { getActiveCategories } from './data';
import type {
  EverySecondSnapshot,
  EverySecondStatistic,
  StatisticCategoryId,
  StatisticDisplayRow,
  StatisticFormat,
} from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

export function getElapsedSeconds(startedAtMs: number, asOfMs: number): number {
  return Math.max(0, (asOfMs - startedAtMs) / 1000);
}

export function calculateRatePerSecond(stat: EverySecondStatistic): number {
  if (stat.projection === 'stock') {
    const growth = stat.growthValue ?? 0;
    const period = stat.growthPeriodSeconds ?? 1;
    if (period <= 0 || !Number.isFinite(period)) return 0;
    if (!Number.isFinite(growth)) return 0;
    return growth / period;
  }
  if (stat.periodSeconds <= 0 || !Number.isFinite(stat.periodSeconds)) return 0;
  if (!Number.isFinite(stat.baseValue)) return 0;
  return stat.baseValue / stat.periodSeconds;
}

export function calculateCurrentEstimate(
  stat: EverySecondStatistic,
  elapsedSeconds: number
): number {
  const rate = calculateRatePerSecond(stat);
  const elapsed = Number.isFinite(elapsedSeconds) ? Math.max(0, elapsedSeconds) : 0;

  if (stat.projection === 'constant-rate') {
    return rate;
  }
  if (stat.projection === 'session-flow') {
    return rate * elapsed;
  }
  // stock
  const baseline = Number.isFinite(stat.baseValue) ? stat.baseValue : 0;
  return baseline + rate * elapsed;
}

export function calculateAnnualRate(stat: EverySecondStatistic): number {
  return calculateRatePerSecond(stat) * 365.2425 * 24 * 60 * 60;
}

export function calculateMonthlyRate(
  annualValue: number,
  daysInMonth: number
): number {
  if (!Number.isFinite(annualValue) || !Number.isFinite(daysInMonth)) return 0;
  if (daysInMonth <= 0) return 0;
  const seconds = daysInMonth * 24 * 60 * 60;
  return annualValue / 12 / seconds;
}

function formatPlain(value: number, precision: number): string {
  if (!Number.isFinite(value)) return '—';
  const abs = Math.abs(value);
  if (abs !== 0 && (abs >= 1e12 || abs < 1e-3)) {
    return value.toExponential(Math.min(2, precision));
  }
  return value.toLocaleString('en-US', {
    maximumFractionDigits: precision,
    minimumFractionDigits: 0,
  });
}

export function formatStatisticValue(
  value: number,
  format: StatisticFormat,
  precision: number
): string {
  if (!Number.isFinite(value)) return '—';

  if (format === 'currency-usd') {
    const abs = Math.abs(value);
    if (abs >= 1e12) {
      return `$${(value / 1e12).toLocaleString('en-US', {
        maximumFractionDigits: 2,
      })}T`;
    }
    if (abs >= 1e9) {
      return `$${(value / 1e9).toLocaleString('en-US', {
        maximumFractionDigits: 2,
      })}B`;
    }
    if (abs >= 1e6) {
      return `$${(value / 1e6).toLocaleString('en-US', {
        maximumFractionDigits: 2,
      })}M`;
    }
    return value.toLocaleString('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: precision,
    });
  }

  if (format === 'percent') {
    return `${value.toLocaleString('en-US', {
      maximumFractionDigits: precision,
    })}%`;
  }

  if (format === 'compact') {
    const abs = Math.abs(value);
    if (abs >= 1e12) {
      return `${(value / 1e12).toLocaleString('en-US', {
        maximumFractionDigits: 2,
      })}T`;
    }
    if (abs >= 1e9) {
      return `${(value / 1e9).toLocaleString('en-US', {
        maximumFractionDigits: 2,
      })}B`;
    }
    if (abs >= 1e6) {
      return `${(value / 1e6).toLocaleString('en-US', {
        maximumFractionDigits: 2,
      })}M`;
    }
    if (abs >= 1e3) {
      return `${(value / 1e3).toLocaleString('en-US', {
        maximumFractionDigits: 2,
      })}K`;
    }
  }

  return formatPlain(value, precision);
}

export function formatStatisticUnit(
  stat: EverySecondStatistic,
  elapsedSeconds: number
): string {
  if (stat.projection === 'constant-rate') {
    if (stat.periodSeconds === 1 && !stat.baseUnit.includes('/')) {
      return `${stat.baseUnit} (reference)`;
    }
    if (stat.baseUnit.includes('/')) return stat.baseUnit.replace(/\/year$/, '/s approx.');
    return `${stat.baseUnit}/s`;
  }
  if (stat.projection === 'session-flow') {
    const elapsedLabel =
      elapsedSeconds < 1 ? 'since open' : `over ${Math.floor(elapsedSeconds)}s`;
    return `${stat.baseUnit.replace(/\/(year|second)$/, '')} ${elapsedLabel}`.trim();
  }
  return stat.baseUnit;
}

export function toDisplayRow(
  stat: EverySecondStatistic,
  elapsedSeconds: number
): StatisticDisplayRow {
  const value = calculateCurrentEstimate(stat, elapsedSeconds);
  return {
    id: stat.id,
    category: stat.category,
    label: stat.label,
    description: stat.description,
    value,
    formattedValue: formatStatisticValue(value, stat.format, stat.precision),
    unit: formatStatisticUnit(stat, elapsedSeconds),
    ratePerSecond: calculateRatePerSecond(stat),
    confidence: stat.confidence,
    source: stat.source,
    referenceYear: stat.referenceYear,
    methodology: stat.methodology,
  };
}

export function getCategoryStatistics(categoryId: StatisticCategoryId) {
  return (
    getActiveCategories().find((c) => c.id === categoryId)?.statistics ?? []
  );
}

export function getStatisticsSnapshot(
  startedAtMs: number,
  asOfMs: number
): EverySecondSnapshot {
  const elapsedSeconds = getElapsedSeconds(startedAtMs, asOfMs);
  const rows: StatisticDisplayRow[] = [];
  for (const cat of getActiveCategories()) {
    for (const stat of cat.statistics) {
      rows.push(toDisplayRow(stat, elapsedSeconds));
    }
  }
  return {
    startedAtMs,
    asOfMs,
    elapsedSeconds,
    rows,
    disclaimer: DISCLAIMER,
    modelNote: MODEL_NOTE,
  };
}

export function formatResultSummary(
  snapshot: EverySecondSnapshot,
  pageUrl: string
): string {
  const highlights = snapshot.rows.slice(0, 12).map(
    (r) =>
      `${r.label}: ${r.formattedValue} ${r.unit} [${r.confidence}, ${r.source}, ${r.referenceYear}]`
  );
  return [
    'Every Second Calculator — Omega Calculators',
    '',
    `Snapshot started: ${new Date(snapshot.startedAtMs).toISOString()}`,
    `As of: ${new Date(snapshot.asOfMs).toISOString()}`,
    `Elapsed: ${snapshot.elapsedSeconds.toFixed(1)} s`,
    '',
    'Sample projections (not a live feed):',
    ...highlights,
    '',
    snapshot.modelNote,
    snapshot.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
