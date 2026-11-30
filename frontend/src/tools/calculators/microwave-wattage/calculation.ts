/**
 * Pure microwave wattage cooking-time engine — no React / Mongo / HTTP.
 */

import type {
  MicrowaveWattageResult,
  WattageComparisonRow,
} from './types';
import { COMPARISON_WATTAGES, WATTAGE_CLASS_LABELS } from './types';

export function roundN(n: number, digits = 6): number {
  if (!Number.isFinite(n)) return 0;
  const f = 10 ** digits;
  return Math.round(n * f) / f;
}

export function convertMinutesToSeconds(
  minutes: number,
  seconds = 0
): number {
  if (!Number.isFinite(minutes) || !Number.isFinite(seconds)) return NaN;
  return minutes * 60 + seconds;
}

export function convertSecondsToMinutes(totalSeconds: number): {
  hours: number;
  minutes: number;
  seconds: number;
} {
  if (!Number.isFinite(totalSeconds) || totalSeconds < 0) {
    return { hours: 0, minutes: 0, seconds: 0 };
  }
  const rounded = Math.round(totalSeconds);
  const hours = Math.floor(rounded / 3600);
  const rem = rounded % 3600;
  const minutes = Math.floor(rem / 60);
  const seconds = rem % 60;
  return { hours, minutes, seconds };
}

/** Round display cooking time to nearest whole second (not intermediates). */
export function roundCookingSeconds(totalSeconds: number): number {
  if (!Number.isFinite(totalSeconds) || totalSeconds < 0) return 0;
  return Math.round(totalSeconds);
}

export function formatCookingTime(totalSeconds: number): string {
  const rounded = roundCookingSeconds(totalSeconds);
  const { hours, minutes, seconds } = convertSecondsToMinutes(rounded);
  const secPad = String(seconds).padStart(2, '0');
  if (hours > 0) {
    return `${hours} hr ${minutes} min ${seconds} sec (${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${secPad})`;
  }
  return `${minutes} min ${seconds} sec (${String(minutes).padStart(2, '0')}:${secPad})`;
}

export function formatMmSs(totalSeconds: number): string {
  const rounded = roundCookingSeconds(totalSeconds);
  const { hours, minutes, seconds } = convertSecondsToMinutes(rounded);
  const totalMin = hours * 60 + minutes;
  return `${String(totalMin).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export function parseMmSs(raw: string): number | null {
  const t = raw.trim();
  const m = /^(\d{1,3}):([0-5]?\d)$/.exec(t);
  if (!m) return null;
  const minutes = Number(m[1]);
  const seconds = Number(m[2]);
  if (!Number.isFinite(minutes) || !Number.isFinite(seconds)) return null;
  if (seconds < 0 || seconds > 59) return null;
  return convertMinutesToSeconds(minutes, seconds);
}

export function parseCookingTime(opts: {
  mode: 'min-sec' | 'total-seconds' | 'decimal-minutes' | 'mmss';
  minutes?: number;
  seconds?: number;
  totalSeconds?: number;
  decimalMinutes?: number;
  mmss?: string;
}): number {
  switch (opts.mode) {
    case 'min-sec':
      return convertMinutesToSeconds(opts.minutes ?? 0, opts.seconds ?? 0);
    case 'total-seconds':
      return opts.totalSeconds ?? NaN;
    case 'decimal-minutes':
      return (opts.decimalMinutes ?? NaN) * 60;
    case 'mmss':
      return parseMmSs(opts.mmss ?? '') ?? NaN;
    default:
      return NaN;
  }
}

export function calculateAdjustedCookingTime(
  originalTimeSeconds: number,
  originalWattage: number,
  targetWattage: number
): number {
  if (
    !Number.isFinite(originalTimeSeconds) ||
    !Number.isFinite(originalWattage) ||
    !Number.isFinite(targetWattage) ||
    originalTimeSeconds < 0 ||
    originalWattage <= 0 ||
    targetWattage <= 0
  ) {
    return NaN;
  }
  return originalTimeSeconds * (originalWattage / targetWattage);
}

export function calculateRequiredMicrowaveWattage(
  originalWattage: number,
  originalTimeSeconds: number,
  desiredTimeSeconds: number
): number {
  if (
    !Number.isFinite(originalWattage) ||
    !Number.isFinite(originalTimeSeconds) ||
    !Number.isFinite(desiredTimeSeconds) ||
    originalWattage <= 0 ||
    originalTimeSeconds <= 0 ||
    desiredTimeSeconds <= 0
  ) {
    return NaN;
  }
  return (originalWattage * originalTimeSeconds) / desiredTimeSeconds;
}

export function calculateOriginalCookingTime(
  targetTimeSeconds: number,
  targetWattage: number,
  originalWattage: number
): number {
  if (
    !Number.isFinite(targetTimeSeconds) ||
    !Number.isFinite(targetWattage) ||
    !Number.isFinite(originalWattage) ||
    targetTimeSeconds < 0 ||
    targetWattage <= 0 ||
    originalWattage <= 0
  ) {
    return NaN;
  }
  return (targetTimeSeconds * targetWattage) / originalWattage;
}

export function calculateCookingTimeDifference(
  originalSeconds: number,
  adjustedSeconds: number
): number {
  if (!Number.isFinite(originalSeconds) || !Number.isFinite(adjustedSeconds)) {
    return NaN;
  }
  return adjustedSeconds - originalSeconds;
}

export function calculateCookingTimePercentageChange(
  originalSeconds: number,
  adjustedSeconds: number
): number {
  if (
    !Number.isFinite(originalSeconds) ||
    !Number.isFinite(adjustedSeconds) ||
    originalSeconds <= 0
  ) {
    return NaN;
  }
  return ((adjustedSeconds - originalSeconds) / originalSeconds) * 100;
}

export function differenceLabel(diffSeconds: number): string {
  if (!Number.isFinite(diffSeconds)) return '';
  const abs = Math.abs(roundCookingSeconds(diffSeconds));
  const formatted = formatCookingTime(abs).replace(/ \(.+\)$/, '');
  if (diffSeconds > 0.5) return `${formatted} longer`;
  if (diffSeconds < -0.5) return `${formatted} saved`;
  return 'Same cooking time';
}

export function generateWattageComparison(
  originalWattage: number,
  originalTimeSeconds: number,
  wattages: readonly number[] = COMPARISON_WATTAGES
): WattageComparisonRow[] {
  if (
    !Number.isFinite(originalWattage) ||
    !Number.isFinite(originalTimeSeconds) ||
    originalWattage <= 0 ||
    originalTimeSeconds < 0
  ) {
    return [];
  }
  return wattages.map((wattage) => {
    const timeSeconds = calculateAdjustedCookingTime(
      originalTimeSeconds,
      originalWattage,
      wattage
    );
    return {
      wattage,
      timeSeconds,
      label: WATTAGE_CLASS_LABELS[wattage] ?? 'Custom range',
    };
  });
}

export function calculateMicrowaveWattage(input: {
  mode: MicrowaveWattageResult['mode'];
  originalWattage: number;
  targetWattage: number;
  originalTimeSeconds: number;
  desiredTimeSeconds: number;
}): MicrowaveWattageResult {
  const formulaSteps: string[] = [];
  const warnings = [
    'Wattage scaling is a first-order estimate. Food type, quantity, starting temperature, and microwave design affect real results.',
    'Use microwave cooking output power (not electrical input draw) when known.',
    'Always follow package standing times and check that food reaches a safe internal temperature. This tool does not guarantee food safety.',
  ];

  let originalTimeSeconds = input.originalTimeSeconds;
  let targetWattage = input.targetWattage;
  let adjustedTimeSeconds = NaN;
  let requiredWattage: number | null = null;

  if (input.mode === 'convert-time') {
    adjustedTimeSeconds = calculateAdjustedCookingTime(
      originalTimeSeconds,
      input.originalWattage,
      targetWattage
    );
    formulaSteps.push(
      `t₂ = t₁ × (P₁ / P₂) = ${roundN(originalTimeSeconds, 4)} × (${input.originalWattage} / ${targetWattage}) = ${roundN(adjustedTimeSeconds, 4)} s`
    );
  } else if (input.mode === 'required-wattage') {
    requiredWattage = calculateRequiredMicrowaveWattage(
      input.originalWattage,
      originalTimeSeconds,
      input.desiredTimeSeconds
    );
    targetWattage = requiredWattage;
    adjustedTimeSeconds = input.desiredTimeSeconds;
    formulaSteps.push(
      `P₂ = (P₁ × t₁) / t₂ = (${input.originalWattage} × ${roundN(originalTimeSeconds, 4)}) / ${roundN(input.desiredTimeSeconds, 4)} = ${roundN(requiredWattage, 4)} W`
    );
  } else {
    originalTimeSeconds = calculateOriginalCookingTime(
      input.desiredTimeSeconds,
      input.targetWattage,
      input.originalWattage
    );
    adjustedTimeSeconds = input.desiredTimeSeconds;
    formulaSteps.push(
      `t₁ = (t₂ × P₂) / P₁ = (${roundN(input.desiredTimeSeconds, 4)} × ${input.targetWattage}) / ${input.originalWattage} = ${roundN(originalTimeSeconds, 4)} s`
    );
  }

  const roundedAdjusted = roundCookingSeconds(adjustedTimeSeconds);
  const roundedOriginal = roundCookingSeconds(originalTimeSeconds);
  const timeDifferenceSeconds = calculateCookingTimeDifference(
    originalTimeSeconds,
    adjustedTimeSeconds
  );
  const percentageChange = calculateCookingTimePercentageChange(
    originalTimeSeconds,
    adjustedTimeSeconds
  );

  const comparison = generateWattageComparison(
    input.originalWattage,
    input.mode === 'original-time'
      ? originalTimeSeconds
      : input.originalTimeSeconds
  );

  const chartWattageTime = comparison.map((row) => ({
    label: `${row.wattage} W`,
    value: roundCookingSeconds(row.timeSeconds),
  }));

  const chartOriginalVsAdjusted = [
    { label: 'Original', value: roundedOriginal },
    {
      label: input.mode === 'required-wattage' ? 'Desired' : 'Adjusted',
      value: roundedAdjusted,
    },
  ];

  const primary =
    input.mode === 'required-wattage'
      ? `${roundN(requiredWattage ?? 0, 1)} W`
      : formatCookingTime(
          input.mode === 'original-time'
            ? originalTimeSeconds
            : adjustedTimeSeconds
        );

  const explanation =
    input.mode === 'convert-time'
      ? `At ${input.originalWattage} W for ${formatCookingTime(input.originalTimeSeconds).replace(/ \(.+\)$/, '')}, an ${targetWattage} W microwave needs about ${primary}.`
      : input.mode === 'required-wattage'
        ? `To finish ${formatCookingTime(input.desiredTimeSeconds).replace(/ \(.+\)$/, '')} instead of ${formatCookingTime(input.originalTimeSeconds).replace(/ \(.+\)$/, '')} from a ${input.originalWattage} W label, you need about ${primary}.`
        : `A ${input.targetWattage} W cook of ${formatCookingTime(input.desiredTimeSeconds).replace(/ \(.+\)$/, '')} matches about ${primary} on a ${input.originalWattage} W label.`;

  return {
    mode: input.mode,
    breakdown: {
      originalWattage: input.originalWattage,
      targetWattage: roundN(targetWattage, 4),
      originalTimeSeconds: roundN(originalTimeSeconds, 6),
      adjustedTimeSeconds: roundN(adjustedTimeSeconds, 6),
      adjustedTimeRoundedSeconds: roundedAdjusted,
      timeDifferenceSeconds: roundN(timeDifferenceSeconds, 6),
      percentageChange: roundN(percentageChange, 4),
      differenceLabel: differenceLabel(timeDifferenceSeconds),
      comparison,
      chartWattageTime,
      chartOriginalVsAdjusted,
      requiredWattage:
        requiredWattage != null ? roundN(requiredWattage, 4) : null,
    },
    explanation,
    formulaSteps,
    warnings,
  };
}

export function formatResultSummary(
  result: MicrowaveWattageResult,
  pageUrl: string
): string {
  const b = result.breakdown;
  return [
    'Microwave Wattage Converter | Omega Calculators',
    '',
    result.explanation,
    `Original: ${b.originalWattage} W · ${formatCookingTime(b.originalTimeSeconds)}`,
    result.mode === 'required-wattage'
      ? `Required wattage: ${b.requiredWattage} W`
      : `Target: ${b.targetWattage} W · ${formatCookingTime(b.adjustedTimeSeconds)}`,
    `Difference: ${b.differenceLabel} (${roundN(b.percentageChange, 1)}%)`,
    '',
    pageUrl,
  ].join('\n');
}
