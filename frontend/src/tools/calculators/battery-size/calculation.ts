/**
 * Battery Size — pure engine (no React / HTTP / Mongo).
 * Il = P/V; ideal Ah = Il×t; Bn = (100×Il×t)/(100−Q) [= Il×t / usableFraction].
 * Lead-acid: Bn × (1+e) with e=0 (no invented Peukert). Li-ion: same core.
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type BatteryChemistry,
  type BatterySizeResult,
} from './types';

function clean(n: number): number {
  if (!Number.isFinite(n)) return n;
  return Number(n.toPrecision(12));
}

export function calculateLoadCurrent(
  powerW: number,
  voltageV: number
): number {
  if (!(voltageV > 0)) return NaN;
  return clean(powerW / voltageV);
}

export function calculateRequiredCapacity(
  loadCurrentA: number,
  durationH: number
): number {
  return clean(loadCurrentA * durationH);
}

export function calculateUsableDischarge(
  reservePercent: number
): number {
  return clean(100 - reservePercent);
}

/**
 * Bn = (100 × Il × t) / (100 − Q)
 * Q = reserve % that must remain; usable = (100−Q)/100.
 */
export function calculateLithiumIonCapacity(
  loadCurrentA: number,
  durationH: number,
  reservePercent: number
): number {
  const denom = 100 - reservePercent;
  if (!(denom > 0)) return NaN;
  return clean((100 * loadCurrentA * durationH) / denom);
}

/**
 * Lead-acid: Bn = (100 × Il × t) / (100 − Q) × (1 + e), e = 0.
 * Same numeric result as lithium without invented Peukert.
 */
export function calculateLeadAcidCapacity(
  loadCurrentA: number,
  durationH: number,
  reservePercent: number,
  correctionFactorE = 0
): number {
  const base = calculateLithiumIonCapacity(
    loadCurrentA,
    durationH,
    reservePercent
  );
  if (!Number.isFinite(base)) return NaN;
  return clean(base * (1 + correctionFactorE));
}

export function calculateRemainingCapacity(
  nominalCapacityAh: number,
  remainingChargePercent: number
): number {
  return clean((nominalCapacityAh * remainingChargePercent) / 100);
}

export function calculateBatteryRuntime(
  capacityAh: number,
  loadCurrentA: number
): number {
  if (!(loadCurrentA > 0)) return NaN;
  return clean(capacityAh / loadCurrentA);
}

export function formatCapacityResult(ah: number): string {
  if (!Number.isFinite(ah)) return '—';
  const s = Number.isInteger(ah)
    ? String(ah)
    : String(Number(ah.toPrecision(8)));
  return `${s} Ah`;
}

export function formatCurrent(a: number): string {
  if (!Number.isFinite(a)) return '—';
  const s = Number.isInteger(a)
    ? String(a)
    : String(Number(a.toPrecision(8)));
  return `${s} A`;
}

export function generateBatterySizeResult(opts: {
  batteryType: BatteryChemistry;
  applicationLoadW: number;
  voltageV: number;
  requiredDurationH: number;
  reservePercent: number;
  nominalCapacityAh: number | null;
}): BatterySizeResult {
  const loadCurrentA = calculateLoadCurrent(
    opts.applicationLoadW,
    opts.voltageV
  );
  const idealCapacityAh = calculateRequiredCapacity(
    loadCurrentA,
    opts.requiredDurationH
  );
  const usableDischargePercent = calculateUsableDischarge(
    opts.reservePercent
  );

  const requiredCapacityAh =
    opts.batteryType === 'lead-acid'
      ? calculateLeadAcidCapacity(
          loadCurrentA,
          opts.requiredDurationH,
          opts.reservePercent,
          0
        )
      : calculateLithiumIonCapacity(
          loadCurrentA,
          opts.requiredDurationH,
          opts.reservePercent
        );

  const remainingCapacityAh =
    opts.nominalCapacityAh != null && opts.nominalCapacityAh > 0
      ? calculateRemainingCapacity(
          opts.nominalCapacityAh,
          // Remaining of an existing pack: interpret as state-of-charge %
          // when optional nominal is provided — use 100−reserve as "available"
          // No: brief says Remaining Capacity = Nominal × Remaining Charge / 100
          // where remaining charge is the field Q. For existing pack SOC use Q as SOC.
          opts.reservePercent
        )
      : null;

  const formulaLabel =
    opts.batteryType === 'lead-acid'
      ? 'Bn = (100 × Il × t) / (100 − Q) × (1 + e), e = 0'
      : 'Bn = (100 × Il × t) / (100 − Q)';

  const explanation = [
    `Il = ${opts.applicationLoadW} W / ${opts.voltageV} V = ${formatCurrent(loadCurrentA)}.`,
    `Ideal Ah = Il × t = ${formatCapacityResult(idealCapacityAh)}.`,
    `Reserve Q = ${opts.reservePercent}% → usable discharge ${usableDischargePercent}%.`,
    `Required nominal Bn = ${formatCapacityResult(requiredCapacityAh)} (${opts.batteryType}).`,
  ].join(' ');

  const lines = [
    `Battery Size Calculator`,
    `Type: ${opts.batteryType}`,
    `Load: ${opts.applicationLoadW} W`,
    `Voltage: ${opts.voltageV} V`,
    `Load current: ${formatCurrent(loadCurrentA)}`,
    `Duration: ${opts.requiredDurationH} h`,
    `Reserve Q: ${opts.reservePercent}%`,
    `Usable discharge: ${usableDischargePercent}%`,
    `Ideal capacity: ${formatCapacityResult(idealCapacityAh)}`,
    `Required capacity Bn: ${formatCapacityResult(requiredCapacityAh)}`,
    `Formula: ${formulaLabel}`,
  ];
  if (remainingCapacityAh != null) {
    lines.push(
      `Remaining of nominal ${opts.nominalCapacityAh} Ah @ ${opts.reservePercent}%: ${formatCapacityResult(remainingCapacityAh)}`
    );
  }

  return {
    batteryType: opts.batteryType,
    applicationLoadW: opts.applicationLoadW,
    voltageV: opts.voltageV,
    loadCurrentA,
    requiredDurationH: opts.requiredDurationH,
    reservePercent: opts.reservePercent,
    usableDischargePercent,
    idealCapacityAh,
    requiredCapacityAh,
    remainingCapacityAh,
    formulaLabel,
    explanation,
    displayRequiredAh: formatCapacityResult(requiredCapacityAh),
    displayLoadCurrent: formatCurrent(loadCurrentA),
    summaryText: lines.join('\n'),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: BatterySizeResult,
  pageUrl: string
): string {
  return [result.summaryText, pageUrl].join('\n');
}
