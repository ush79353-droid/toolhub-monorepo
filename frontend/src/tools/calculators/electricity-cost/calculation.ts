/**
 * Electricity Cost Calculator — pure kWh / bill math.
 * Currency denomination only (no FX).
 */

import {
  getCurrencyFractionDigits,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import {
  DAYS_PER_MONTH_ASSUMPTION,
  DAYS_PER_WEEK,
  DAYS_PER_YEAR_ASSUMPTION,
  HOURS_PER_DAY,
  type ApplianceDraft,
  type ApplianceLineResult,
  type ChartPoint,
  type ElectricityCostInput,
  type ElectricityCostResult,
  type EnergyUnit,
  type PowerUnit,
  type TariffTierDraft,
  type TierBreakdownRow,
  type TimeUnit,
} from './types';

export function convertPower(
  value: number,
  from: PowerUnit,
  to: PowerUnit,
): number {
  if (!Number.isFinite(value)) return NaN;
  const toW: Record<PowerUnit, number> = { W: 1, kW: 1000, MW: 1_000_000 };
  return (value * toW[from]) / toW[to];
}

export function convertEnergy(
  value: number,
  from: EnergyUnit,
  to: EnergyUnit,
): number {
  if (!Number.isFinite(value)) return NaN;
  const toKWh: Record<EnergyUnit, number> = {
    Wh: 0.001,
    kWh: 1,
    MWh: 1000,
  };
  return (value * toKWh[from]) / toKWh[to];
}

export function convertTime(
  value: number,
  from: TimeUnit,
  to: TimeUnit,
): number {
  if (!Number.isFinite(value)) return NaN;
  const toHours: Record<TimeUnit, number> = {
    min: 1 / 60,
    h: 1,
    d: HOURS_PER_DAY,
    w: DAYS_PER_WEEK * HOURS_PER_DAY,
    mo: DAYS_PER_MONTH_ASSUMPTION * HOURS_PER_DAY,
    y: DAYS_PER_YEAR_ASSUMPTION * HOURS_PER_DAY,
  };
  return (value * toHours[from]) / toHours[to];
}

export function toWatts(power: number, unit: PowerUnit): number {
  return convertPower(power, unit, 'W');
}

export function toHours(time: number, unit: TimeUnit): number {
  return convertTime(time, unit, 'h');
}

export function toKWh(energy: number, unit: EnergyUnit): number {
  return convertEnergy(energy, unit, 'kWh');
}

export function calculateEnergyConsumption(
  powerWatts: number,
  usageHours: number,
): number {
  return (powerWatts * usageHours) / 1000;
}

export function calculateElectricityCost(
  energyKWh: number,
  ratePerKWh: number,
): number {
  return energyKWh * ratePerKWh;
}

export function calculateHourlyCost(
  powerWatts: number,
  ratePerKWh: number,
): number {
  return (powerWatts / 1000) * ratePerKWh;
}

export function calculateDailyCost(
  powerWatts: number,
  hoursPerDay: number,
  ratePerKWh: number,
): number {
  return calculateElectricityCost(
    calculateEnergyConsumption(powerWatts, hoursPerDay),
    ratePerKWh,
  );
}

export function calculateWeeklyCost(
  dailyCost: number,
  daysPerWeek: number,
): number {
  return dailyCost * daysPerWeek;
}

export function calculateMonthlyCost(
  dailyCost: number,
  billingDays: number,
): number {
  return dailyCost * billingDays;
}

export function calculateAnnualCost(
  dailyCost: number,
  daysPerYear = DAYS_PER_YEAR_ASSUMPTION,
): number {
  return dailyCost * daysPerYear;
}

export function calculatePowerFromCost(
  cost: number,
  usageHours: number,
  ratePerKWh: number,
): number {
  if (!(usageHours > 0) || !(ratePerKWh > 0)) return NaN;
  return (1000 * cost) / (usageHours * ratePerKWh);
}

export function calculateTimeFromCost(
  cost: number,
  powerWatts: number,
  ratePerKWh: number,
): number {
  if (!(powerWatts > 0) || !(ratePerKWh > 0)) return NaN;
  return (1000 * cost) / (powerWatts * ratePerKWh);
}

export function calculateRateFromCost(
  cost: number,
  energyKWh: number,
): number {
  if (!(energyKWh > 0)) return NaN;
  return cost / energyKWh;
}

export function calculateEnergyFromCost(
  cost: number,
  ratePerKWh: number,
): number {
  if (!(ratePerKWh > 0)) return NaN;
  return cost / ratePerKWh;
}

export function calculateStandbyConsumption(
  standbyWatts: number,
  quantity: number,
  standbyHours: number,
): number {
  return (standbyWatts * quantity * Math.max(0, standbyHours)) / 1000;
}

export function operatingHoursInPeriod(args: {
  hoursPerDay: number;
  daysPerWeek: number;
  billingDays: number;
}): number {
  const { hoursPerDay, daysPerWeek, billingDays } = args;
  if (!(hoursPerDay >= 0) || !(daysPerWeek >= 0) || !(billingDays >= 0)) {
    return NaN;
  }
  const cappedDays = Math.min(daysPerWeek, DAYS_PER_WEEK);
  return hoursPerDay * billingDays * (cappedDays / DAYS_PER_WEEK);
}

export function calculateTieredTariff(
  energyKWh: number,
  tiers: { upToKWh: number | null; rate: number }[],
): { energyCost: number; breakdown: TierBreakdownRow[] } {
  if (!(energyKWh >= 0) || !Number.isFinite(energyKWh)) {
    return { energyCost: NaN, breakdown: [] };
  }
  if (tiers.length === 0) {
    return { energyCost: NaN, breakdown: [] };
  }
  let remaining = energyKWh;
  let prevCap = 0;
  let energyCost = 0;
  const breakdown: TierBreakdownRow[] = [];

  for (let i = 0; i < tiers.length; i++) {
    const tier = tiers[i]!;
    if (!(tier.rate >= 0) || !Number.isFinite(tier.rate)) {
      return { energyCost: NaN, breakdown: [] };
    }
    const isLast = i === tiers.length - 1 || tier.upToKWh == null;
    let bandKWh: number;
    if (isLast || tier.upToKWh == null) {
      bandKWh = remaining;
    } else {
      if (!(tier.upToKWh > prevCap)) {
        return { energyCost: NaN, breakdown: [] };
      }
      const capacity = tier.upToKWh - prevCap;
      bandKWh = Math.min(remaining, capacity);
      prevCap = tier.upToKWh;
    }
    if (bandKWh > 0) {
      const cost = bandKWh * tier.rate;
      energyCost += cost;
      breakdown.push({
        label:
          tier.upToKWh == null || isLast
            ? `Above ${prevCap} kWh @ ${tier.rate}`
            : `Up to ${tier.upToKWh} kWh @ ${tier.rate}`,
        kWh: bandKWh,
        rate: tier.rate,
        cost,
      });
      remaining -= bandKWh;
    }
    if (remaining <= 1e-12) break;
  }

  if (remaining > 1e-9) {
    return { energyCost: NaN, breakdown: [] };
  }
  return { energyCost, breakdown };
}

export function calculateTimeOfUseTariff(args: {
  peakHours: number;
  offPeakHours: number;
  peakRate: number;
  offPeakRate: number;
  powerWatts: number;
}): { energyKWh: number; energyCost: number; breakdown: TierBreakdownRow[] } {
  const peakE = calculateEnergyConsumption(args.powerWatts, args.peakHours);
  const offE = calculateEnergyConsumption(args.powerWatts, args.offPeakHours);
  const peakC = peakE * args.peakRate;
  const offC = offE * args.offPeakRate;
  return {
    energyKWh: peakE + offE,
    energyCost: peakC + offC,
    breakdown: [
      {
        label: `Peak ${args.peakHours} h @ ${args.peakRate}`,
        kWh: peakE,
        rate: args.peakRate,
        cost: peakC,
      },
      {
        label: `Off-peak ${args.offPeakHours} h @ ${args.offPeakRate}`,
        kWh: offE,
        rate: args.offPeakRate,
        cost: offC,
      },
    ],
  };
}

export function calculateAdditionalCharges(args: {
  energyCost: number;
  fixedCharge: number;
  fuelAdjustment: number;
  surcharge: number;
  discount: number;
  taxPercent: number;
}): {
  fixedCharge: number;
  fuelAdjustment: number;
  surcharge: number;
  discount: number;
  taxAmount: number;
  totalBill: number;
} {
  const taxable =
    args.energyCost +
    args.fixedCharge +
    args.fuelAdjustment +
    args.surcharge -
    args.discount;
  const taxAmount = Math.max(0, taxable) * (args.taxPercent / 100);
  const totalBill = taxable + taxAmount;
  return {
    fixedCharge: args.fixedCharge,
    fuelAdjustment: args.fuelAdjustment,
    surcharge: args.surcharge,
    discount: args.discount,
    taxAmount,
    totalBill,
  };
}

export function calculateApplianceConsumption(args: {
  powerWatts: number;
  quantity: number;
  hoursPerDay: number;
  daysPerWeek: number;
  billingDays: number;
  standbyWatts: number;
  standbyHoursPerDay: number;
  useStandby: boolean;
}): { activeKWh: number; standbyKWh: number; energyKWh: number } {
  const opHours = operatingHoursInPeriod({
    hoursPerDay: args.hoursPerDay,
    daysPerWeek: args.daysPerWeek,
    billingDays: args.billingDays,
  });
  const activeKWh =
    calculateEnergyConsumption(args.powerWatts, opHours) * args.quantity;
  let standbyKWh = 0;
  if (args.useStandby && args.standbyWatts > 0) {
    const standbyHoursTotal =
      Math.max(0, args.standbyHoursPerDay) *
      args.billingDays *
      (Math.min(args.daysPerWeek, DAYS_PER_WEEK) / DAYS_PER_WEEK);
    standbyKWh = calculateStandbyConsumption(
      args.standbyWatts,
      args.quantity,
      standbyHoursTotal,
    );
  }
  return {
    activeKWh,
    standbyKWh,
    energyKWh: activeKWh + standbyKWh,
  };
}

export function calculateMultipleAppliances(
  appliances: {
    id: string;
    name: string;
    powerWatts: number;
    quantity: number;
    hoursPerDay: number;
    daysPerWeek: number;
    billingDays: number;
    standbyWatts: number;
    standbyHoursPerDay: number;
    useStandby: boolean;
  }[],
  ratePerKWh: number,
): { lines: ApplianceLineResult[]; totalEnergyKWh: number; totalCost: number } {
  const lines: ApplianceLineResult[] = appliances.map((a) => {
    const c = calculateApplianceConsumption(a);
    const cost = calculateElectricityCost(c.energyKWh, ratePerKWh);
    return {
      id: a.id,
      name: a.name,
      powerWatts: a.powerWatts,
      quantity: a.quantity,
      energyKWh: c.energyKWh,
      cost,
      standbyKWh: c.standbyKWh,
    };
  });
  const totalEnergyKWh = lines.reduce((s, l) => s + l.energyKWh, 0);
  const totalCost = lines.reduce((s, l) => s + l.cost, 0);
  return { lines, totalEnergyKWh, totalCost };
}

export function generateCostBreakdown(result: {
  energyCost: number;
  fixedCharge: number;
  fuelAdjustment: number;
  surcharge: number;
  discount: number;
  taxAmount: number;
  totalBill: number;
}): ChartPoint[] {
  return [
    { label: 'Energy', value: result.energyCost },
    { label: 'Fixed', value: result.fixedCharge },
    { label: 'Fuel adj.', value: result.fuelAdjustment },
    { label: 'Surcharge', value: result.surcharge },
    { label: 'Tax', value: result.taxAmount },
    { label: 'Discount', value: -result.discount },
  ].filter((p) => Math.abs(p.value) > 1e-12);
}

export function fmt(n: number, digits = 4): string {
  if (!Number.isFinite(n)) return '—';
  const rounded = Number(n.toFixed(digits));
  if (Object.is(rounded, -0) || rounded === 0) return '0';
  return String(rounded);
}

export function formatMoney(
  amount: number,
  currency: SupportedCurrency,
): string {
  const digits = Math.max(2, getCurrencyFractionDigits(currency));
  try {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    }).format(amount);
  } catch {
    return `${amount.toFixed(digits)} ${currency}`;
  }
}

function parseNonNeg(
  raw: string,
  allowZero: boolean,
): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return NaN;
  if (n < 0) return NaN;
  if (!allowZero && n === 0) return NaN;
  if (n > 1e15) return NaN;
  return n;
}

function parseTiers(
  drafts: TariffTierDraft[],
): { upToKWh: number | null; rate: number }[] | null {
  const out: { upToKWh: number | null; rate: number }[] = [];
  let prev = 0;
  for (let i = 0; i < drafts.length; i++) {
    const d = drafts[i]!;
    const rate = parseNonNeg(d.rate, true);
    if (rate == null || Number.isNaN(rate)) return null;
    const upRaw = d.upToKWh.trim();
    let upTo: number | null = null;
    if (upRaw) {
      const u = Number(upRaw.replace(/,/g, ''));
      if (!Number.isFinite(u) || u <= prev) return null;
      upTo = u;
      prev = u;
    } else if (i !== drafts.length - 1) {
      return null;
    }
    out.push({ upToKWh: upTo, rate });
  }
  return out;
}

function calendarDaysBetween(start: string, end: string): number | null {
  if (!start.trim() || !end.trim()) return null;
  const a = new Date(`${start}T00:00:00Z`);
  const b = new Date(`${end}T00:00:00Z`);
  if (Number.isNaN(a.getTime()) || Number.isNaN(b.getTime()) || b < a) {
    return null;
  }
  return Math.floor((b.getTime() - a.getTime()) / 86_400_000) + 1;
}

export function calculateElectricity(
  input: ElectricityCostInput,
): ElectricityCostResult | null {
  const currency = input.currency;
  const warnings: string[] = [
    'Estimates only — actual bills depend on utility tariffs, taxes, and meter readings.',
    'Months use 30 days and years use 365 days when converting time units to hours.',
    'Rates and tiers are illustrative inputs, not official current tariffs.',
  ];
  const formulaSteps: string[] = [];

  const billingFromDates = calendarDaysBetween(input.billStart, input.billEnd);
  let billingDays =
    parseNonNeg(input.billingDays, false) ?? DAYS_PER_MONTH_ASSUMPTION;
  if (billingFromDates != null) billingDays = billingFromDates;
  if (!Number.isFinite(billingDays) || billingDays <= 0) return null;

  const hoursPerDay = parseNonNeg(input.hoursPerDay, true) ?? 0;
  const daysPerWeek = parseNonNeg(input.daysPerWeek, true) ?? DAYS_PER_WEEK;
  if (Number.isNaN(hoursPerDay) || Number.isNaN(daysPerWeek)) return null;
  if (hoursPerDay > 24 || daysPerWeek > 7) return null;

  const fixedCharge = parseNonNeg(input.fixedCharge, true) ?? 0;
  const taxPercent = parseNonNeg(input.taxPercent, true) ?? 0;
  const fuelAdjustment = parseNonNeg(input.fuelAdjustment, true) ?? 0;
  const surcharge = parseNonNeg(input.surcharge, true) ?? 0;
  const discount = parseNonNeg(input.discount, true) ?? 0;
  if (
    [fixedCharge, taxPercent, fuelAdjustment, surcharge, discount].some(
      (x) => Number.isNaN(x),
    )
  ) {
    return null;
  }
  if (taxPercent > 100) return null;

  let powerWatts = 0;
  let usageHours = 0;
  let energyKWh = 0;
  let ratePerKWh = 0;
  let energyCost = 0;
  let tierBreakdown: TierBreakdownRow[] = [];
  let appliances: ApplianceLineResult[] = [];

  const applyFlatOrTiered = (eKWh: number, flatRate: number): boolean => {
    if (input.tariffType === 'tiered' && input.showTariffAdvanced) {
      const tiers = parseTiers(input.tiers);
      if (!tiers) return false;
      const t = calculateTieredTariff(eKWh, tiers);
      if (!Number.isFinite(t.energyCost)) return false;
      energyCost = t.energyCost;
      tierBreakdown = t.breakdown;
      ratePerKWh = eKWh > 0 ? energyCost / eKWh : flatRate;
      formulaSteps.push('Tiered (marginal) bill = Σ band_kWh × band_rate');
      return true;
    }
    energyCost = calculateElectricityCost(eKWh, flatRate);
    ratePerKWh = flatRate;
    formulaSteps.push('C = E × R');
    return true;
  };

  if (input.mode === 'multi') {
    const rate = parseNonNeg(input.rate, true);
    if (rate == null || Number.isNaN(rate)) return null;
    ratePerKWh = rate;
    const parsed: Parameters<typeof calculateMultipleAppliances>[0] = [];
    for (const a of input.appliances) {
      const p = parseNonNeg(a.power, false);
      const q = parseNonNeg(a.quantity, false);
      const h = parseNonNeg(a.hoursPerDay, true);
      const d = parseNonNeg(a.daysPerWeek, true);
      if (
        p == null ||
        q == null ||
        h == null ||
        d == null ||
        Number.isNaN(p) ||
        Number.isNaN(q) ||
        Number.isNaN(h) ||
        Number.isNaN(d)
      ) {
        return null;
      }
      if (h > 24 || d > 7) return null;
      const sb = a.useStandby
        ? parseNonNeg(a.standbyWatts, true) ?? 0
        : 0;
      const sbh = a.useStandby
        ? parseNonNeg(a.standbyHoursPerDay, true) ?? 0
        : 0;
      if (Number.isNaN(sb) || Number.isNaN(sbh) || sbh > 24) return null;
      parsed.push({
        id: a.id,
        name: a.name.trim() || 'Appliance',
        powerWatts: toWatts(p, a.powerUnit),
        quantity: q,
        hoursPerDay: h,
        daysPerWeek: d,
        billingDays,
        standbyWatts: sb,
        standbyHoursPerDay: sbh,
        useStandby: a.useStandby,
      });
    }
    if (parsed.length === 0) return null;
    const multi = calculateMultipleAppliances(parsed, rate);
    appliances = multi.lines;
    energyKWh = multi.totalEnergyKWh;
    powerWatts = parsed.reduce((s, p) => s + p.powerWatts * p.quantity, 0);
    usageHours = operatingHoursInPeriod({
      hoursPerDay,
      daysPerWeek,
      billingDays,
    });
    if (!applyFlatOrTiered(energyKWh, rate)) {
      // multi with flat already in multi.totalCost; override for tiered
      if (input.tariffType === 'tiered' && input.showTariffAdvanced) return null;
      energyCost = multi.totalCost;
    } else if (input.tariffType === 'flat' || !input.showTariffAdvanced) {
      energyCost = multi.totalCost;
    }
    formulaSteps.push('E_total = Σ E_i; C_total = Σ C_i (flat) or tiered on total E');
  } else if (input.mode === 'cost') {
    const p = parseNonNeg(input.power, true);
    const t = parseNonNeg(input.usageTime, true);
    const r = parseNonNeg(input.rate, true);
    if (
      p == null ||
      t == null ||
      r == null ||
      Number.isNaN(p) ||
      Number.isNaN(t) ||
      Number.isNaN(r)
    ) {
      return null;
    }
    powerWatts = toWatts(p, input.powerUnit);
    usageHours = toHours(t, input.timeUnit);

    if (
      input.tariffType === 'tou' &&
      input.showTariffAdvanced
    ) {
      const ph = parseNonNeg(input.peakHours, true);
      const oh = parseNonNeg(input.offPeakHours, true);
      const pr = parseNonNeg(input.peakRate, true);
      const or_ = parseNonNeg(input.offPeakRate, true);
      if (
        ph == null ||
        oh == null ||
        pr == null ||
        or_ == null ||
        Number.isNaN(ph) ||
        Number.isNaN(oh) ||
        Number.isNaN(pr) ||
        Number.isNaN(or_)
      ) {
        return null;
      }
      const tou = calculateTimeOfUseTariff({
        peakHours: ph,
        offPeakHours: oh,
        peakRate: pr,
        offPeakRate: or_,
        powerWatts,
      });
      energyKWh = tou.energyKWh;
      energyCost = tou.energyCost;
      tierBreakdown = tou.breakdown;
      usageHours = ph + oh;
      ratePerKWh = energyKWh > 0 ? energyCost / energyKWh : 0;
      formulaSteps.push('TOU: C = E_peak·R_peak + E_off·R_off');
    } else {
      energyKWh = calculateEnergyConsumption(powerWatts, usageHours);
      if (!applyFlatOrTiered(energyKWh, r)) return null;
      formulaSteps.unshift('E = P(W) × t(h) / 1000');
      formulaSteps.push('C = P × t × R / 1000');
    }
  } else if (input.mode === 'power') {
    const c = parseNonNeg(input.cost, true);
    const t = parseNonNeg(input.usageTime, false);
    const r = parseNonNeg(input.rate, false);
    if (
      c == null ||
      t == null ||
      r == null ||
      Number.isNaN(c) ||
      Number.isNaN(t) ||
      Number.isNaN(r)
    ) {
      return null;
    }
    usageHours = toHours(t, input.timeUnit);
    ratePerKWh = r;
    energyCost = c;
    powerWatts = calculatePowerFromCost(c, usageHours, r);
    if (!Number.isFinite(powerWatts)) return null;
    energyKWh = calculateEnergyConsumption(powerWatts, usageHours);
    formulaSteps.push('P = 1000 × C / (t × R)');
  } else if (input.mode === 'time') {
    const c = parseNonNeg(input.cost, true);
    const p = parseNonNeg(input.power, false);
    const r = parseNonNeg(input.rate, false);
    if (
      c == null ||
      p == null ||
      r == null ||
      Number.isNaN(c) ||
      Number.isNaN(p) ||
      Number.isNaN(r)
    ) {
      return null;
    }
    powerWatts = toWatts(p, input.powerUnit);
    ratePerKWh = r;
    energyCost = c;
    usageHours = calculateTimeFromCost(c, powerWatts, r);
    if (!Number.isFinite(usageHours)) return null;
    energyKWh = calculateEnergyConsumption(powerWatts, usageHours);
    formulaSteps.push('t = 1000 × C / (P × R)');
  } else if (input.mode === 'rate') {
    const c = parseNonNeg(input.cost, true);
    const e = parseNonNeg(input.energy, false);
    if (c == null || e == null || Number.isNaN(c) || Number.isNaN(e)) {
      return null;
    }
    energyKWh = toKWh(e, input.energyUnit);
    energyCost = c;
    ratePerKWh = calculateRateFromCost(c, energyKWh);
    if (!Number.isFinite(ratePerKWh)) return null;
    formulaSteps.push('R = C / E');
  } else if (input.mode === 'energy') {
    const c = parseNonNeg(input.cost, true);
    const r = parseNonNeg(input.rate, false);
    if (c == null || r == null || Number.isNaN(c) || Number.isNaN(r)) {
      return null;
    }
    ratePerKWh = r;
    energyCost = c;
    energyKWh = calculateEnergyFromCost(c, r);
    if (!Number.isFinite(energyKWh)) return null;
    formulaSteps.push('E = C / R');
  } else {
    return null;
  }

  const scheduleHoursPerDay =
    input.showSchedule || input.mode === 'multi'
      ? hoursPerDay
      : powerWatts > 0
        ? Math.min(24, usageHours)
        : 0;
  const effectiveRate =
    ratePerKWh > 0
      ? ratePerKWh
      : energyKWh > 0
        ? energyCost / energyKWh
        : 0;

  const hourlyCost = calculateHourlyCost(powerWatts, effectiveRate);
  const dailyCost = calculateDailyCost(
    powerWatts,
    scheduleHoursPerDay > 0 ? scheduleHoursPerDay : Math.min(24, usageHours),
    effectiveRate,
  );
  const weeklyCost = calculateWeeklyCost(
    dailyCost,
    Math.min(daysPerWeek, DAYS_PER_WEEK),
  );
  const monthlyCost = calculateMonthlyCost(dailyCost, billingDays);
  const annualCost = calculateAnnualCost(dailyCost);

  const charges = calculateAdditionalCharges({
    energyCost,
    fixedCharge: input.showCharges ? fixedCharge : 0,
    fuelAdjustment: input.showCharges ? fuelAdjustment : 0,
    surcharge: input.showCharges ? surcharge : 0,
    discount: input.showCharges ? discount : 0,
    taxPercent: input.showCharges ? taxPercent : 0,
  });

  const energyChart: ChartPoint[] = [
    { label: 'Day', value: energyKWh > 0 && usageHours > 0 ? (energyKWh / usageHours) * Math.min(24, scheduleHoursPerDay || usageHours) : dailyCost > 0 && effectiveRate > 0 ? dailyCost / effectiveRate : 0 },
    { label: 'Week', value: 0 },
    { label: 'Month', value: 0 },
    { label: 'Year', value: 0 },
  ];
  const dayE =
    calculateEnergyConsumption(
      powerWatts,
      scheduleHoursPerDay > 0 ? scheduleHoursPerDay : Math.min(24, usageHours),
    ) || (effectiveRate > 0 ? dailyCost / effectiveRate : 0);
  energyChart[0] = { label: 'Day', value: dayE };
  energyChart[1] = {
    label: 'Week',
    value: dayE * Math.min(daysPerWeek, DAYS_PER_WEEK),
  };
  energyChart[2] = { label: 'Month', value: dayE * billingDays };
  energyChart[3] = {
    label: 'Year',
    value: dayE * DAYS_PER_YEAR_ASSUMPTION,
  };

  const costChart: ChartPoint[] = [
    { label: 'Hour', value: hourlyCost },
    { label: 'Day', value: dailyCost },
    { label: 'Week', value: weeklyCost },
    { label: 'Month', value: monthlyCost },
    { label: 'Year', value: annualCost },
  ];

  const explanation =
    `Energy ${fmt(energyKWh, 4)} kWh → energy charge ${formatMoney(energyCost, currency)}` +
    (charges.totalBill !== energyCost
      ? `; total bill ${formatMoney(charges.totalBill, currency)}`
      : '') +
    `.`;

  return {
    mode: input.mode,
    currency,
    powerWatts,
    usageHours,
    energyKWh,
    ratePerKWh: effectiveRate,
    energyCost,
    hourlyCost,
    dailyCost,
    weeklyCost,
    monthlyCost,
    annualCost,
    fixedCharge: charges.fixedCharge,
    taxAmount: charges.taxAmount,
    fuelAdjustment: charges.fuelAdjustment,
    surcharge: charges.surcharge,
    discount: charges.discount,
    totalBill: charges.totalBill,
    tierBreakdown,
    appliances,
    applianceCount: appliances.length,
    energyChart,
    costChart,
    explanation,
    warnings,
    formulaSteps,
  };
}

export type { ApplianceDraft, ElectricityCostInput, ElectricityCostResult };
