/**
 * Pure cycle-time engine — internal minutes.
 */

import type { CycleTimeResult, SolveTarget, TimeUnit } from './types';

export function roundN(n: number, digits = 6): number {
  if (!Number.isFinite(n)) return NaN;
  const f = 10 ** digits;
  return Math.round(n * f) / f;
}

export function toMinutes(value: number, unit: TimeUnit): number {
  if (!Number.isFinite(value) || value < 0) return NaN;
  switch (unit) {
    case 'seconds':
      return value / 60;
    case 'minutes':
      return value;
    case 'hours':
      return value * 60;
    case 'days':
      return value * 24 * 60;
    case 'weeks':
      return value * 7 * 24 * 60;
    default:
      return NaN;
  }
}

export function fromMinutes(minutes: number, unit: TimeUnit): number {
  if (!Number.isFinite(minutes)) return NaN;
  switch (unit) {
    case 'seconds':
      return minutes * 60;
    case 'minutes':
      return minutes;
    case 'hours':
      return minutes / 60;
    case 'days':
      return minutes / (24 * 60);
    case 'weeks':
      return minutes / (7 * 24 * 60);
    default:
      return NaN;
  }
}

/** CT = T / Q */
export function calculateCycleTime(
  netTimeMinutes: number,
  units: number
): number {
  if (
    !Number.isFinite(netTimeMinutes) ||
    !Number.isFinite(units) ||
    netTimeMinutes < 0 ||
    units <= 0
  ) {
    return NaN;
  }
  return netTimeMinutes / units;
}

/** T = CT × Q */
export function calculateProductionTime(
  cycleMinutes: number,
  units: number
): number {
  if (
    !Number.isFinite(cycleMinutes) ||
    !Number.isFinite(units) ||
    cycleMinutes < 0 ||
    units < 0
  ) {
    return NaN;
  }
  return cycleMinutes * units;
}

/** Q = T / CT */
export function calculateUnits(
  netTimeMinutes: number,
  cycleMinutes: number
): number {
  if (
    !Number.isFinite(netTimeMinutes) ||
    !Number.isFinite(cycleMinutes) ||
    netTimeMinutes < 0 ||
    cycleMinutes <= 0
  ) {
    return NaN;
  }
  return netTimeMinutes / cycleMinutes;
}

export function weeklyNetMinutes(opts: {
  days: number;
  hoursPerDay: number;
  breakMinutesPerDay: number;
  downtimeMinutesPerDay: number;
}): {
  scheduledMinutes: number;
  breakMinutes: number;
  downtimeMinutes: number;
  netMinutes: number;
} {
  const scheduled = opts.days * opts.hoursPerDay * 60;
  const breaks = opts.days * opts.breakMinutesPerDay;
  const down = opts.days * opts.downtimeMinutesPerDay;
  return {
    scheduledMinutes: scheduled,
    breakMinutes: breaks,
    downtimeMinutes: down,
    netMinutes: scheduled - breaks - down,
  };
}

export function taktTime(
  availableMinutes: number,
  demand: number
): number {
  if (
    !Number.isFinite(availableMinutes) ||
    !Number.isFinite(demand) ||
    availableMinutes < 0 ||
    demand <= 0
  ) {
    return NaN;
  }
  return availableMinutes / demand;
}

export function outputPerHour(cycleMinutes: number): number {
  if (!Number.isFinite(cycleMinutes) || cycleMinutes <= 0) return NaN;
  return 60 / cycleMinutes;
}

export function paceRatioPercent(
  taktMinutes: number,
  cycleMinutes: number
): number {
  if (
    !Number.isFinite(taktMinutes) ||
    !Number.isFinite(cycleMinutes) ||
    cycleMinutes <= 0
  ) {
    return NaN;
  }
  return (taktMinutes / cycleMinutes) * 100;
}

export function cycleReductionPercent(
  oldCt: number,
  newCt: number
): number {
  if (!Number.isFinite(oldCt) || !Number.isFinite(newCt) || oldCt <= 0) {
    return NaN;
  }
  return ((oldCt - newCt) / oldCt) * 100;
}

export function rateIncreasePercent(oldCt: number, newCt: number): number {
  if (
    !Number.isFinite(oldCt) ||
    !Number.isFinite(newCt) ||
    oldCt <= 0 ||
    newCt <= 0
  ) {
    return NaN;
  }
  return (oldCt / newCt - 1) * 100;
}

export function combinedCycleTime(
  periods: { timeMinutes: number; units: number }[]
): number {
  let t = 0;
  let q = 0;
  for (const p of periods) {
    if (!Number.isFinite(p.timeMinutes) || !Number.isFinite(p.units)) {
      return NaN;
    }
    t += p.timeMinutes;
    q += p.units;
  }
  if (q <= 0) return NaN;
  return t / q;
}

export function calculateCycle(input: {
  calcMode: 'simple' | 'weekly';
  solveTarget: SolveTarget;
  productionTimeMinutes: number;
  units: number;
  cycleMinutes: number;
  weekly: null | {
    days: number;
    hoursPerDay: number;
    breakMinutes: number;
    downtimeMinutes: number;
    units: number;
  };
  takt: null | { availableMinutes: number; demand: number };
  showCapacity: boolean;
  improve: null | { oldMinutes: number; newMinutes: number };
  periods: { name: string; timeMinutes: number; units: number }[];
  cycleDisplayUnit: TimeUnit;
}): CycleTimeResult {
  const warnings = [
    'Average cycle time from aggregate data — individual cycles may vary.',
    'Pace ratio is a custom takt/cycle indicator — not OEE.',
    'Calendar day/week units are 24 h / 7×24 h; weekly mode uses working schedule instead.',
  ];
  const formulaSteps: string[] = [];

  let netMinutes = input.productionTimeMinutes;
  let units = input.units;
  let cycleMinutes = input.cycleMinutes;
  let weeklyBlock: CycleTimeResult['breakdown']['weekly'] = null;

  if (input.calcMode === 'weekly' && input.weekly) {
    const w = weeklyNetMinutes({
      days: input.weekly.days,
      hoursPerDay: input.weekly.hoursPerDay,
      breakMinutesPerDay: input.weekly.breakMinutes,
      downtimeMinutesPerDay: input.weekly.downtimeMinutes,
    });
    weeklyBlock = w;
    netMinutes = w.netMinutes;
    units = input.weekly.units;
    cycleMinutes = calculateCycleTime(netMinutes, units);
    formulaSteps.push(
      `Tn = (D×H×60) − (D×B) − (D×X) = ${roundN(netMinutes, 4)} min`
    );
    formulaSteps.push(
      `CT = Tn / Q = ${roundN(netMinutes, 4)} / ${units} = ${roundN(cycleMinutes, 6)} min/unit`
    );
  } else {
    switch (input.solveTarget) {
      case 'cycle':
        cycleMinutes = calculateCycleTime(netMinutes, units);
        formulaSteps.push(
          `CT = T / Q = ${roundN(netMinutes, 4)} / ${units} = ${roundN(cycleMinutes, 6)} min/unit`
        );
        break;
      case 'time':
        netMinutes = calculateProductionTime(cycleMinutes, units);
        formulaSteps.push(
          `T = CT × Q = ${roundN(cycleMinutes, 4)} × ${units} = ${roundN(netMinutes, 6)} min`
        );
        break;
      case 'quantity': {
        const raw = calculateUnits(netMinutes, cycleMinutes);
        units = Math.floor(raw);
        formulaSteps.push(
          `Q = T / CT = ${roundN(netMinutes, 4)} / ${roundN(cycleMinutes, 4)} = ${roundN(raw, 6)}`
        );
        formulaSteps.push(
          `Complete units (floor) = ${units}; remainder ≈ ${roundN(netMinutes - units * cycleMinutes, 4)} min`
        );
        warnings.push(
          'Units produced shown as complete units (floor of theoretical quantity).'
        );
        break;
      }
    }
  }

  const outPerHour = outputPerHour(cycleMinutes);
  formulaSteps.push(`Output rate ≈ ${roundN(outPerHour, 4)} units/hour`);

  let capacityTheoretical: number | null = null;
  let capacityComplete: number | null = null;
  let capacityRemainderMinutes: number | null = null;
  if (input.showCapacity && cycleMinutes > 0 && netMinutes >= 0) {
    capacityTheoretical = calculateUnits(netMinutes, cycleMinutes);
    capacityComplete = Math.floor(capacityTheoretical);
    capacityRemainderMinutes =
      netMinutes - capacityComplete * cycleMinutes;
  }

  let taktMinutes: number | null = null;
  let taktCompare: CycleTimeResult['breakdown']['taktCompare'] = null;
  let taktDiffMinutes: number | null = null;
  let pace: number | null = null;
  let requiredOut: number | null = null;
  if (input.takt) {
    taktMinutes = taktTime(
      input.takt.availableMinutes,
      input.takt.demand
    );
    if (Number.isFinite(taktMinutes) && Number.isFinite(cycleMinutes)) {
      const diff = cycleMinutes - taktMinutes;
      taktDiffMinutes = diff;
      if (Math.abs(diff) < 1e-9) taktCompare = 'equal';
      else if (cycleMinutes < taktMinutes) taktCompare = 'below';
      else taktCompare = 'above';
      pace = paceRatioPercent(taktMinutes, cycleMinutes);
      requiredOut = outputPerHour(taktMinutes);
      formulaSteps.push(
        `Takt = ${roundN(input.takt.availableMinutes, 4)} / ${input.takt.demand} = ${roundN(taktMinutes, 6)} min/unit`
      );
    }
  }

  let improve: CycleTimeResult['breakdown']['improve'] = null;
  if (input.improve) {
    const red = cycleReductionPercent(
      input.improve.oldMinutes,
      input.improve.newMinutes
    );
    const rate = rateIncreasePercent(
      input.improve.oldMinutes,
      input.improve.newMinutes
    );
    if (Number.isFinite(red) && Number.isFinite(rate)) {
      improve = { reductionPercent: red, rateIncreasePercent: rate };
    }
  }

  const periodRows = input.periods
    .filter((p) => p.units > 0 && p.timeMinutes >= 0)
    .map((p) => ({
      name: p.name,
      timeMinutes: p.timeMinutes,
      units: p.units,
      cycleMinutes: calculateCycleTime(p.timeMinutes, p.units),
    }));
  const combined =
    periodRows.length > 0
      ? combinedCycleTime(
          periodRows.map((p) => ({
            timeMinutes: p.timeMinutes,
            units: p.units,
          }))
        )
      : null;

  const chart: { label: string; value: number }[] = [
    { label: 'Cycle (min)', value: roundN(cycleMinutes, 4) },
  ];
  if (taktMinutes != null && Number.isFinite(taktMinutes)) {
    chart.push({ label: 'Takt (min)', value: roundN(taktMinutes, 4) });
  }
  for (const p of periodRows) {
    chart.push({
      label: p.name,
      value: roundN(p.cycleMinutes, 4),
    });
  }

  return {
    calcMode: input.calcMode,
    solveTarget: input.solveTarget,
    breakdown: {
      netTimeMinutes: netMinutes,
      units,
      cycleMinutes,
      cycleSeconds: cycleMinutes * 60,
      cycleDisplay: fromMinutes(cycleMinutes, input.cycleDisplayUnit),
      cycleDisplayUnit: input.cycleDisplayUnit,
      outputPerHour: outPerHour,
      capacityTheoretical,
      capacityComplete,
      capacityRemainderMinutes,
      taktMinutes,
      taktCompare,
      taktDiffMinutes,
      paceRatioPercent: pace,
      requiredOutputPerHour: requiredOut,
      weekly: weeklyBlock,
      improve,
      periods: periodRows,
      combinedCycleMinutes: combined,
      chart,
    },
    explanation: `Average cycle time ≈ ${roundN(cycleMinutes, 4)} min/unit (${roundN(cycleMinutes * 60, 2)} s/unit) · ≈ ${roundN(outPerHour, 2)} units/hour.`,
    formulaSteps,
    warnings,
  };
}

export function formatResultSummary(
  result: CycleTimeResult,
  pageUrl: string
): string {
  const b = result.breakdown;
  return [
    'Cycle Time Calculator | Omega Calculators',
    '',
    `Mode: ${result.calcMode}`,
    `Net production time: ${roundN(b.netTimeMinutes, 4)} minutes`,
    `Units produced: ${b.units}`,
    `Cycle time: ${roundN(b.cycleMinutes, 4)} minutes/unit`,
    `Output rate: ${roundN(b.outputPerHour, 4)} units/hour`,
    b.taktMinutes != null
      ? `Takt: ${roundN(b.taktMinutes, 4)} min/unit (${b.taktCompare})`
      : '',
    '',
    'Average from aggregate data — not OEE.',
    '',
    pageUrl,
  ]
    .filter(Boolean)
    .join('\n');
}
