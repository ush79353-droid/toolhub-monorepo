import {
  DISCLAIMER,
  MODEL_NOTE,
  type ReorderPointResult,
} from './types';

export function calculateDailyDemand(unitSalesPerDay: number): number {
  return unitSalesPerDay;
}

export function calculateLeadTimeDemand(
  dailyDemand: number,
  leadTimeDays: number
): number {
  return dailyDemand * leadTimeDays;
}

export function calculateSafetyStockUnits(
  safetyStockDays: number,
  dailyDemand: number
): number {
  return safetyStockDays * dailyDemand;
}

export function calculateBasicStockUnits(
  basicStockDays: number,
  dailyDemand: number
): number {
  return basicStockDays * dailyDemand;
}

/**
 * Standard inventory form: ROP = safety stock units + lead time demand.
 * (Does not include basic stock — use when basic stock is the on-hand target separately.)
 */
export function calculateReorderPointStandard(
  safetyStockUnits: number,
  leadTimeDemand: number
): number {
  return safetyStockUnits + leadTimeDemand;
}

/**
 * Reference UI model: (basic + safety + lead) days × daily sales.
 */
export function calculateReorderPointFromDays(
  basicStockDays: number,
  safetyStockDays: number,
  leadTimeDays: number,
  unitSalesPerDay: number
): number {
  return (
    (basicStockDays + safetyStockDays + leadTimeDays) * unitSalesPerDay
  );
}

export function formatReorderResult(exact: number): number {
  if (!Number.isFinite(exact) || exact < 0) return 0;
  return Math.ceil(exact - 1e-12);
}

export function generateReorderPointResult(args: {
  basicStockDays: number;
  safetyStockDays: number;
  leadTimeDays: number;
  unitSalesPerDay: number;
}): ReorderPointResult {
  const daily = calculateDailyDemand(args.unitSalesPerDay);
  const basicStockUnits = calculateBasicStockUnits(
    args.basicStockDays,
    daily
  );
  const safetyStockUnits = calculateSafetyStockUnits(
    args.safetyStockDays,
    daily
  );
  const leadTimeDemand = calculateLeadTimeDemand(daily, args.leadTimeDays);
  const totalCoverageDays =
    args.basicStockDays + args.safetyStockDays + args.leadTimeDays;
  const reorderPointExact = calculateReorderPointFromDays(
    args.basicStockDays,
    args.safetyStockDays,
    args.leadTimeDays,
    args.unitSalesPerDay
  );
  const reorderPointItems = formatReorderResult(reorderPointExact);

  const summaryText = [
    `${reorderPointItems} items`,
    `${totalCoverageDays} days × ${args.unitSalesPerDay}/day`,
  ].join(' · ');

  return {
    basicStockDays: args.basicStockDays,
    safetyStockDays: args.safetyStockDays,
    leadTimeDays: args.leadTimeDays,
    unitSalesPerDay: args.unitSalesPerDay,
    totalCoverageDays,
    basicStockUnits,
    safetyStockUnits,
    leadTimeDemand,
    reorderPointExact,
    reorderPointItems,
    summaryText,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: ReorderPointResult,
  pageUrl: string
): string {
  return [
    `Reorder point: ${result.reorderPointItems} items`,
    `Basic ${result.basicStockDays}d · Safety ${result.safetyStockDays}d · Lead ${result.leadTimeDays}d`,
    `Sales ${result.unitSalesPerDay}/day · Coverage ${result.totalCoverageDays}d`,
    pageUrl,
  ].join('\n');
}

export function formatNum(n: number, digits = 2): string {
  if (!Number.isFinite(n)) return '—';
  if (Number.isInteger(n)) return String(n);
  return n.toFixed(digits);
}
