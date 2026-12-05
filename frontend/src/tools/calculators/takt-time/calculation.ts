import {
  DISCLAIMER,
  MODEL_NOTE,
  type DemandUnit,
  type TaktMode,
  type TaktTimeResult,
  type TimeUnit,
} from './types';

const SECONDS_PER: Record<TimeUnit, number> = {
  seconds: 1,
  minutes: 60,
  hours: 3600,
  days: 86400,
};

export function convertTimeToSeconds(value: number, unit: TimeUnit): number {
  return value * SECONDS_PER[unit];
}

export function convertSecondsToUnit(
  seconds: number,
  unit: TimeUnit
): number {
  return seconds / SECONDS_PER[unit];
}

/** Pick a readable display unit for takt seconds (prefer seconds when < 120). */
export function pickDisplayUnit(taktSeconds: number): TimeUnit {
  if (!(taktSeconds > 0) || !Number.isFinite(taktSeconds)) return 'seconds';
  if (taktSeconds < 120) return 'seconds';
  if (taktSeconds < 7200) return 'minutes';
  if (taktSeconds < 172800) return 'hours';
  return 'days';
}

export function formatTaktDisplay(seconds: number): {
  value: number;
  unit: TimeUnit;
  label: string;
} {
  const unit = pickDisplayUnit(seconds);
  const raw = convertSecondsToUnit(seconds, unit);
  let value: number;
  if (unit === 'seconds') {
    value = Math.round(raw * 1000) / 1000;
  } else if (unit === 'minutes') {
    value = Math.round(raw * 100) / 100;
  } else {
    value = Math.round(raw * 1000) / 1000;
  }
  return { value, unit, label: `${formatNum(value)} ${unit}` };
}

export function formatNum(n: number): string {
  if (!Number.isFinite(n)) return '—';
  if (Number.isInteger(n)) return String(n);
  const s = n.toFixed(3).replace(/\.?0+$/, '');
  return s;
}

export function calculateSimpleTaktTime(
  availableSeconds: number,
  demand: number
): number | null {
  if (!(availableSeconds > 0) || !(demand > 0)) return null;
  return availableSeconds / demand;
}

export function calculateBatchTaktTime(
  availableSeconds: number,
  demand: number,
  batchSize: number
): {
  taktPerUnit: number;
  batchesExact: number;
  batchesCeil: number;
  taktPerBatch: number;
} | null {
  if (!(availableSeconds > 0) || !(demand > 0) || !(batchSize > 0)) {
    return null;
  }
  const taktPerUnit = availableSeconds / demand;
  const batchesExact = demand / batchSize;
  const batchesCeil = Math.ceil(batchesExact - 1e-12);
  const taktPerBatch = availableSeconds / batchesCeil;
  return { taktPerUnit, batchesExact, batchesCeil, taktPerBatch };
}

export function calculateWeeklyAvailableSeconds(
  dailyHours: number,
  breakHours: number,
  workingDays: number
): number | null {
  if (
    !(dailyHours > 0) ||
    !(workingDays > 0) ||
    breakHours < 0 ||
    !Number.isFinite(breakHours)
  ) {
    return null;
  }
  const productiveHoursPerDay = dailyHours - breakHours;
  if (!(productiveHoursPerDay > 0)) return null;
  return convertTimeToSeconds(productiveHoursPerDay * workingDays, 'hours');
}

export function calculateWeeklyTaktTime(
  weeklyAvailableSeconds: number,
  weeklyDemand: number
): number | null {
  return calculateSimpleTaktTime(weeklyAvailableSeconds, weeklyDemand);
}

export function calculateTaktTime(args: {
  mode: TaktMode;
  availableSeconds: number;
  demand: number;
  demandUnit: DemandUnit;
  batchSize?: number;
  dailyHours?: number;
  breakHours?: number;
  workingDays?: number;
}): TaktTimeResult | null {
  if (args.mode === 'weekly') {
    const weeklySec = calculateWeeklyAvailableSeconds(
      args.dailyHours ?? 0,
      args.breakHours ?? 0,
      args.workingDays ?? 0
    );
    if (weeklySec == null) return null;
    const takt = calculateWeeklyTaktTime(weeklySec, args.demand);
    if (takt == null) return null;
    const display = formatTaktDisplay(takt);
    const weeklyHours = weeklySec / 3600;
    return {
      mode: 'weekly',
      availableSeconds: weeklySec,
      demand: args.demand,
      demandUnit: args.demandUnit,
      taktSecondsPerUnit: takt,
      displayValue: display.value,
      displayUnit: display.unit,
      displayLabel: `${display.label}/${singular(args.demandUnit)}`,
      formulaText: `${formatNum(weeklyHours)} productive hours ÷ ${formatNum(args.demand)} ${args.demandUnit}`,
      batchSize: null,
      batchesRequiredExact: null,
      batchesRequiredCeil: null,
      taktSecondsPerBatch: null,
      dailyHours: args.dailyHours ?? null,
      breakHours: args.breakHours ?? null,
      workingDays: args.workingDays ?? null,
      weeklyAvailableHours: weeklyHours,
      summaryText: `Weekly takt ${display.label}/${singular(args.demandUnit)}`,
      modelNote: MODEL_NOTE,
      disclaimer: DISCLAIMER,
    };
  }

  if (args.mode === 'batch') {
    const batch = calculateBatchTaktTime(
      args.availableSeconds,
      args.demand,
      args.batchSize ?? 0
    );
    if (batch == null) return null;
    const display = formatTaktDisplay(batch.taktPerUnit);
    const batchDisplay = formatTaktDisplay(batch.taktPerBatch);
    return {
      mode: 'batch',
      availableSeconds: args.availableSeconds,
      demand: args.demand,
      demandUnit: args.demandUnit,
      taktSecondsPerUnit: batch.taktPerUnit,
      displayValue: display.value,
      displayUnit: display.unit,
      displayLabel: `${display.label}/${singular(args.demandUnit)}`,
      formulaText: `${formatNum(args.availableSeconds)} s ÷ ${formatNum(args.demand)} ${args.demandUnit}; batches ⌈${formatNum(batch.batchesExact)}⌉=${batch.batchesCeil}`,
      batchSize: args.batchSize ?? null,
      batchesRequiredExact: batch.batchesExact,
      batchesRequiredCeil: batch.batchesCeil,
      taktSecondsPerBatch: batch.taktPerBatch,
      dailyHours: null,
      breakHours: null,
      workingDays: null,
      weeklyAvailableHours: null,
      summaryText: `Takt ${display.label}/${singular(args.demandUnit)} · ${batchDisplay.label}/batch`,
      modelNote: MODEL_NOTE,
      disclaimer: DISCLAIMER,
    };
  }

  const takt = calculateSimpleTaktTime(args.availableSeconds, args.demand);
  if (takt == null) return null;
  const display = formatTaktDisplay(takt);
  return {
    mode: 'simple',
    availableSeconds: args.availableSeconds,
    demand: args.demand,
    demandUnit: args.demandUnit,
    taktSecondsPerUnit: takt,
    displayValue: display.value,
    displayUnit: display.unit,
    displayLabel: `${display.label}/${singular(args.demandUnit)}`,
    formulaText: `${formatNum(args.availableSeconds)} s ÷ ${formatNum(args.demand)} ${args.demandUnit}`,
    batchSize: null,
    batchesRequiredExact: null,
    batchesRequiredCeil: null,
    taktSecondsPerBatch: null,
    dailyHours: null,
    breakHours: null,
    workingDays: null,
    weeklyAvailableHours: null,
    summaryText: `Takt ${display.label}/${singular(args.demandUnit)}`,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

function singular(unit: DemandUnit): string {
  if (unit === 'units') return 'unit';
  if (unit === 'items') return 'item';
  if (unit === 'products') return 'product';
  return 'piece';
}

export function formatResultSummary(
  result: TaktTimeResult,
  pageUrl: string
): string {
  return [
    result.summaryText,
    result.formulaText,
    `Mode: ${result.mode}`,
    pageUrl,
  ].join('\n');
}
