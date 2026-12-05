/**
 * Reorder Point Calculator — day-based coverage × daily sales → ceil items.
 */

export type TimeUnit = 'days';
export type SalesUnit = 'units/day';

export const MODEL_NOTE =
  'Reorder point (items) = (basic stock days + safety stock days + lead time days) × daily unit sales, rounded up with Math.ceil. Equivalent to safety stock units + lead-time demand when basic stock is normal coverage in days. Threshold only—not an automatic purchase order.';

export const DISCLAIMER =
  'Planning estimate only. Demand, lead times, and service levels vary. Recalculate when sales or supplier timing change. Not a substitute for full inventory policy design.';

export const GUIDANCE_NOTE =
  'Enter coverage days (basic + safety), supplier lead time, and average daily unit sales to get the inventory level that should trigger a replenishment order.';

export interface ReorderPointInput {
  basicStockDays: string;
  safetyStockDays: string;
  leadTimeDays: string;
  unitSalesPerDay: string;
}

export interface ReorderPointResult {
  basicStockDays: number;
  safetyStockDays: number;
  leadTimeDays: number;
  unitSalesPerDay: number;
  totalCoverageDays: number;
  basicStockUnits: number;
  safetyStockUnits: number;
  leadTimeDemand: number;
  reorderPointExact: number;
  reorderPointItems: number;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type RopFieldErrors = {
  form?: string;
  basicStockDays?: string;
  safetyStockDays?: string;
  leadTimeDays?: string;
  unitSalesPerDay?: string;
};

/** Worked example defaults: (4+3+6)×10 → 130. */
export function createEmptyInput(): ReorderPointInput {
  return {
    basicStockDays: '4',
    safetyStockDays: '3',
    leadTimeDays: '6',
    unitSalesPerDay: '10',
  };
}

export function createBlankInput(): ReorderPointInput {
  return {
    basicStockDays: '',
    safetyStockDays: '',
    leadTimeDays: '',
    unitSalesPerDay: '',
  };
}
