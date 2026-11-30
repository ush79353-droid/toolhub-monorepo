/**
 * Data usage — pure math. Internal display totals in decimal GB.
 * Unit conversion uses bytes as base.
 */

import type { SupportedCurrency } from '@/tools/shared/currency';
import type {
  ActivityBreakdownItem,
  DataUnit,
  DataUsageResult,
  PricingModel,
} from './types';

const DECIMAL: Record<'B' | 'KB' | 'MB' | 'GB' | 'TB', number> = {
  B: 1,
  KB: 1e3,
  MB: 1e6,
  GB: 1e9,
  TB: 1e12,
};

const BINARY: Record<'KiB' | 'MiB' | 'GiB' | 'TiB', number> = {
  KiB: 1024,
  MiB: 1024 ** 2,
  GiB: 1024 ** 3,
  TiB: 1024 ** 4,
};

export function convertDataUnits(
  value: number,
  from: DataUnit,
  to: DataUnit,
): number {
  const toBytes = (v: number, u: DataUnit): number => {
    if (u in DECIMAL) return v * DECIMAL[u as keyof typeof DECIMAL];
    return v * BINARY[u as keyof typeof BINARY];
  };
  const fromBytes = (b: number, u: DataUnit): number => {
    if (u in DECIMAL) return b / DECIMAL[u as keyof typeof DECIMAL];
    return b / BINARY[u as keyof typeof BINARY];
  };
  return fromBytes(toBytes(value, from), to);
}

export function calculateHourlyMonthlyUsage(
  rateGbH: number,
  hoursPerDay: number,
  daysPerMonth: number,
): number {
  return rateGbH * hoursPerDay * daysPerMonth;
}

export function calculateVideoUsage(
  rateGbH: number,
  hoursPerDay: number,
  daysPerMonth: number,
): number {
  return calculateHourlyMonthlyUsage(rateGbH, hoursPerDay, daysPerMonth);
}

export function calculateMusicUsage(
  rateGbH: number,
  hoursPerDay: number,
  daysPerMonth: number,
): number {
  return calculateHourlyMonthlyUsage(rateGbH, hoursPerDay, daysPerMonth);
}

export function calculateGamingUsage(
  rateGbH: number,
  hoursPerDay: number,
  daysPerMonth: number,
  updatesGb = 0,
): number {
  return (
    calculateHourlyMonthlyUsage(rateGbH, hoursPerDay, daysPerMonth) + updatesGb
  );
}

export function calculateSocialMediaUsage(
  rateGbH: number,
  hoursPerDay: number,
  daysPerMonth: number,
): number {
  return calculateHourlyMonthlyUsage(rateGbH, hoursPerDay, daysPerMonth);
}

export function calculateVideoCallUsage(
  rateGbH: number,
  hoursPerDay: number,
  daysPerMonth: number,
): number {
  return calculateHourlyMonthlyUsage(rateGbH, hoursPerDay, daysPerMonth);
}

/** Email size inputs: KB email, MB attachment, pct 0–100 → GB/month */
export function calculateEmailUsage(
  emailsPerDay: number,
  emailSizeKb: number,
  attachmentPct: number,
  attachmentSizeMb: number,
  daysPerMonth: number,
): number {
  const attachFrac = attachmentPct / 100;
  const bytesPerEmail =
    emailSizeKb * 1000 + attachFrac * attachmentSizeMb * 1e6;
  const totalBytes = emailsPerDay * bytesPerEmail * daysPerMonth;
  return totalBytes / 1e9;
}

export function calculateSmartHomeUsage(
  devices: number,
  rateGbH: number,
  hoursPerDay: number,
  daysPerMonth: number,
): number {
  return devices * rateGbH * hoursPerDay * daysPerMonth;
}

export function calculateBrowsingUsage(
  rateGbH: number,
  hoursPerDay: number,
  daysPerMonth: number,
): number {
  return calculateHourlyMonthlyUsage(rateGbH, hoursPerDay, daysPerMonth);
}

export function calculateDownloadUsage(
  count: number,
  size: number,
  unit: DataUnit,
): number {
  return count * convertDataUnits(size, unit, 'GB');
}

export function calculateCloudUsage(
  uploadGb: number,
  downloadGb: number,
  backupGb: number,
): number {
  return uploadGb + downloadGb + backupGb;
}

export function calculateDeviceUsage(extraMonthlyGb: number): number {
  return extraMonthlyGb;
}

export function calculateMonthlyUsage(parts: number[]): number {
  return parts.reduce((s, v) => s + v, 0);
}

export function calculateDailyAverage(
  monthlyGb: number,
  daysInMonth: number,
): number {
  return monthlyGb / daysInMonth;
}

export function calculateWeeklyAverage(dailyAverageGb: number): number {
  return dailyAverageGb * 7;
}

export function calculateAnnualEstimate(dailyAverageGb: number): number {
  return dailyAverageGb * 365;
}

export function calculateActivityBreakdown(
  items: { id: string; label: string; monthlyGB: number }[],
): ActivityBreakdownItem[] {
  const total = items.reduce((s, i) => s + i.monthlyGB, 0);
  return items
    .filter((i) => i.monthlyGB > 0)
    .map((i) => ({
      ...i,
      percent: total > 0 ? (i.monthlyGB / total) * 100 : 0,
    }))
    .sort((a, b) => b.monthlyGB - a.monthlyGB);
}

export function calculatePlanUtilization(
  usedGb: number,
  planGb: number,
): number {
  return (usedGb / planGb) * 100;
}

export function calculateRemainingData(
  planGb: number,
  usedGb: number,
): number {
  return Math.max(0, planGb - usedGb);
}

export function calculateOverage(usedGb: number, planGb: number): number {
  return Math.max(0, usedGb - planGb);
}

export function calculateMonthlyCost(params: {
  pricingModel: PricingModel;
  unlimited: boolean;
  monthlyGb: number;
  planAllowanceGb: number | null;
  baseMonthlyCost: number;
  overagePerGb: number;
  paygPerGb: number;
}): number {
  if (params.pricingModel === 'pay-as-you-go') {
    return params.monthlyGb * params.paygPerGb;
  }
  if (params.unlimited || params.planAllowanceGb == null) {
    return params.baseMonthlyCost;
  }
  const overage = calculateOverage(params.monthlyGb, params.planAllowanceGb);
  return params.baseMonthlyCost + overage * params.overagePerGb;
}

export function fmt(n: number, digits = 2): string {
  if (!Number.isFinite(n)) return '—';
  const rounded = Number(n.toFixed(digits));
  if (Object.is(rounded, -0) || rounded === 0) return '0';
  return String(rounded);
}

export function formatMoney(
  amount: number,
  currency: SupportedCurrency,
): string {
  try {
    return new Intl.NumberFormat(undefined, {
      style: 'currency',
      currency,
      maximumFractionDigits: 2,
    }).format(amount);
  } catch {
    return `${fmt(amount, 2)} ${currency}`;
  }
}

export interface NumericDataUsageInput {
  daysInMonth: number;
  videoGB: number;
  musicGB: number;
  gamingGB: number;
  socialGB: number;
  callsGB: number;
  emailGB: number;
  smartGB: number;
  browseGB: number;
  downloadGB: number;
  cloudGB: number;
  devicesGB: number;
  plan:
    | {
        pricingModel: PricingModel;
        unlimited: boolean;
        planAllowanceGb: number | null;
        baseMonthlyCost: number;
        overagePerGb: number;
        paygPerGb: number;
        currency: SupportedCurrency;
      }
    | null;
}

export function calculateDataUsageResults(
  input: NumericDataUsageInput,
): DataUsageResult | null {
  if (!(input.daysInMonth > 0) || input.daysInMonth > 31) return null;

  const parts = [
    input.videoGB,
    input.musicGB,
    input.gamingGB,
    input.socialGB,
    input.callsGB,
    input.emailGB,
    input.smartGB,
    input.browseGB,
    input.downloadGB,
    input.cloudGB,
    input.devicesGB,
  ];
  if (parts.some((p) => !Number.isFinite(p) || p < 0)) return null;

  const monthlyGB = calculateMonthlyUsage(parts);
  const dailyAverageGB = calculateDailyAverage(monthlyGB, input.daysInMonth);
  const weeklyAverageGB = calculateWeeklyAverage(dailyAverageGB);
  const annualEstimateGB = calculateAnnualEstimate(dailyAverageGB);

  const breakdown = calculateActivityBreakdown([
    { id: 'video', label: 'Video streaming', monthlyGB: input.videoGB },
    { id: 'music', label: 'Music', monthlyGB: input.musicGB },
    { id: 'gaming', label: 'Gaming', monthlyGB: input.gamingGB },
    { id: 'social', label: 'Social media', monthlyGB: input.socialGB },
    { id: 'calls', label: 'Video calls', monthlyGB: input.callsGB },
    { id: 'email', label: 'Email', monthlyGB: input.emailGB },
    { id: 'smart', label: 'Smart home', monthlyGB: input.smartGB },
    { id: 'browse', label: 'Browsing', monthlyGB: input.browseGB },
    { id: 'download', label: 'Downloads', monthlyGB: input.downloadGB },
    { id: 'cloud', label: 'Cloud', monthlyGB: input.cloudGB },
    { id: 'devices', label: 'Extra devices', monthlyGB: input.devicesGB },
  ]);

  const warnings: string[] = [
    'Rates are illustrative estimates. Codec, bitrate, HDR, and app settings change real usage.',
    `Averages assume a ${input.daysInMonth}-day month; yearly uses daily avg × 365.`,
  ];
  const formulaSteps: string[] = [
    `Monthly total = ${fmt(monthlyGB, 3)} GB from enabled activities.`,
    `Daily avg = ${fmt(monthlyGB, 3)} / ${input.daysInMonth} = ${fmt(dailyAverageGB, 3)} GB.`,
    `Weekly avg = ${fmt(dailyAverageGB, 3)} × 7 = ${fmt(weeklyAverageGB, 3)} GB.`,
    `Yearly estimate = ${fmt(dailyAverageGB, 3)} × 365 = ${fmt(annualEstimateGB, 2)} GB.`,
  ];

  let planUtilizationPercentage: number | null = null;
  let remainingAllowanceGB: number | null = null;
  let overageGB = 0;
  let estimatedMonthlyCost: number | null = null;
  let currency: SupportedCurrency = 'USD';
  let pricingModel: PricingModel = 'fixed';
  let unlimited = false;

  if (input.plan) {
    currency = input.plan.currency;
    pricingModel = input.plan.pricingModel;
    unlimited = input.plan.unlimited;
    estimatedMonthlyCost = calculateMonthlyCost({
      pricingModel,
      unlimited,
      monthlyGb: monthlyGB,
      planAllowanceGb: input.plan.planAllowanceGb,
      baseMonthlyCost: input.plan.baseMonthlyCost,
      overagePerGb: input.plan.overagePerGb,
      paygPerGb: input.plan.paygPerGb,
    });

    if (
      !unlimited &&
      input.plan.planAllowanceGb != null &&
      input.plan.planAllowanceGb > 0
    ) {
      planUtilizationPercentage = calculatePlanUtilization(
        monthlyGB,
        input.plan.planAllowanceGb,
      );
      remainingAllowanceGB = calculateRemainingData(
        input.plan.planAllowanceGb,
        monthlyGB,
      );
      overageGB = calculateOverage(monthlyGB, input.plan.planAllowanceGb);
      formulaSteps.push(
        `Plan use = ${fmt(planUtilizationPercentage, 1)}%; remaining ${fmt(remainingAllowanceGB, 2)} GB; overage ${fmt(overageGB, 2)} GB.`,
      );
    } else if (unlimited) {
      warnings.push(
        'Unlimited plan: no overage charged here. Speed caps may still apply on some plans.',
      );
    }
    formulaSteps.push(
      `Estimated monthly cost = ${fmt(estimatedMonthlyCost, 2)} ${currency}.`,
    );
  }

  return {
    daysInMonth: input.daysInMonth,
    videoGB: input.videoGB,
    musicGB: input.musicGB,
    gamingGB: input.gamingGB,
    socialGB: input.socialGB,
    callsGB: input.callsGB,
    emailGB: input.emailGB,
    smartGB: input.smartGB,
    browseGB: input.browseGB,
    downloadGB: input.downloadGB,
    cloudGB: input.cloudGB,
    devicesGB: input.devicesGB,
    monthlyGB,
    dailyAverageGB,
    weeklyAverageGB,
    annualEstimateGB,
    breakdown,
    planUtilizationPercentage,
    remainingAllowanceGB,
    overageGB,
    estimatedMonthlyCost,
    currency,
    pricingModel,
    unlimited,
    explanation: `Estimated ${fmt(monthlyGB, 2)} GB/month (${fmt(dailyAverageGB, 2)} GB/day avg over ${input.daysInMonth} days).`,
    warnings,
    formulaSteps,
  };
}
