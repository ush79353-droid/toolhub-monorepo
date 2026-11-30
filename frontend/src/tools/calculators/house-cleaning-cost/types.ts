/**
 * House Cleaning Cost Calculator — hourly / area / rooms + extras.
 * Currency is denomination-only (no FX).
 */

import type { SupportedCurrency } from '@/tools/shared/currency';
import { DEFAULT_CURRENCY } from '@/tools/shared/currency';

export type CleaningMode = 'hourly' | 'area' | 'rooms';
export type RateType = 'per-cleaner' | 'per-team';
export type AreaUnit = 'sqft' | 'sqm' | 'sqyd';
export type DiscountType = 'none' | 'percentage' | 'fixed';
export type CleaningFrequency =
  | 'one-time'
  | 'daily'
  | 'weekly'
  | 'biweekly'
  | 'monthly'
  | 'custom';
export type ServiceType =
  | 'standard'
  | 'deep'
  | 'move-in'
  | 'move-out'
  | 'post-construction'
  | 'one-time'
  | 'recurring'
  | 'custom';

export const SQFT_PER_SQM = 10.7639104167;
export const SQFT_PER_SQYD = 9;
export const MAX_ROOMS = 20;
export const MAX_EXTRAS = 20;

export const MODE_LABELS: Record<CleaningMode, string> = {
  hourly: 'Hours of work',
  area: 'Square footage / area',
  rooms: 'Individual rooms',
};

export const RATE_TYPE_LABELS: Record<RateType, string> = {
  'per-cleaner': 'Hourly rate per cleaner',
  'per-team': 'Hourly rate for entire team',
};

export const AREA_UNIT_LABELS: Record<AreaUnit, string> = {
  sqft: 'sq ft',
  sqm: 'm²',
  sqyd: 'sq yd',
};

export const SERVICE_TYPE_LABELS: Record<ServiceType, string> = {
  standard: 'Standard Cleaning',
  deep: 'Deep Cleaning',
  'move-in': 'Move-In Cleaning',
  'move-out': 'Move-Out Cleaning',
  'post-construction': 'Post-Construction Cleaning',
  'one-time': 'One-Time Cleaning',
  recurring: 'Recurring Maintenance Cleaning',
  custom: 'Custom Cleaning',
};

export const FREQUENCY_LABELS: Record<CleaningFrequency, string> = {
  'one-time': 'One-Time Cleaning',
  daily: 'Daily',
  weekly: 'Weekly',
  biweekly: 'Every Two Weeks',
  monthly: 'Monthly',
  custom: 'Custom Schedule',
};

export interface RoomRow {
  id: string;
  name: string;
  quantity: string;
  pricePerRoom: string;
}

export interface ExtraRow {
  id: string;
  name: string;
  quantity: string;
  unitPrice: string;
}

export interface HouseCleaningInput {
  mode: CleaningMode;
  currency: SupportedCurrency;
  // Hourly
  hourlyRate: string;
  hours: string;
  cleaners: string;
  rateType: RateType;
  // Area
  area: string;
  areaUnit: AreaUnit;
  areaRate: string;
  areaRateUnit: AreaUnit;
  // Rooms
  rooms: RoomRow[];
  // Service
  serviceType: ServiceType;
  serviceSurchargeType: DiscountType; // reuse none/percentage/fixed
  serviceSurchargeValue: string;
  // Extras
  extras: ExtraRow[];
  // Supplies
  suppliesIncluded: boolean;
  materialsCost: string;
  equipmentCost: string;
  // Fees
  travelFee: string;
  parkingFee: string;
  serviceCallFee: string;
  minimumBooking: string;
  otherFees: string;
  // Discount / tax
  discountType: DiscountType;
  discountValue: string;
  taxPercent: string;
  // Frequency
  frequency: CleaningFrequency;
  customVisitsPerYear: string;
  // Budget / compare
  showBudget: boolean;
  cleaningBudget: string;
  showCompare: boolean;
  compareHourly: string;
  compareArea: string;
  compareRooms: string;
  // Property info (informational)
  bedrooms: string;
  bathrooms: string;
}

export interface CleaningCostBreakdown {
  baseCost: number;
  serviceSurcharge: number;
  extrasCost: number;
  suppliesCost: number;
  additionalFees: number;
  subtotalBeforeMin: number;
  minimumApplied: boolean;
  subtotal: number;
  discountAmount: number;
  discountedSubtotal: number;
  taxAmount: number;
  finalCost: number;
  personHours: number;
  elapsedHours: number;
  cleaners: number;
  costPerPersonHour: number | null;
  costPerRoom: number | null;
  costPerSqFt: number | null;
  costPerSqM: number | null;
  areaSqFt: number | null;
  totalRooms: number;
  costPerVisit: number;
  annualVisits: number;
  annualCost: number;
  averageMonthlyCost: number;
  budgetRemaining: number | null;
  overBudget: number | null;
  compare: {
    hourly: number;
    area: number;
    rooms: number;
    cheapest: 'hourly' | 'area' | 'rooms' | 'tie';
    savingsPercent: number | null;
  } | null;
  roomLines: { id: string; name: string; quantity: number; total: number }[];
  extraLines: { id: string; name: string; quantity: number; total: number }[];
  chartPoints: { label: string; value: number }[];
}

export interface HouseCleaningResult {
  currency: SupportedCurrency;
  mode: CleaningMode;
  frequency: CleaningFrequency;
  breakdown: CleaningCostBreakdown;
  explanation: string;
  warnings: string[];
  formulaSteps: string[];
}

export type HouseCleaningFieldErrors = {
  form?: string;
  hourlyRate?: string;
  hours?: string;
  cleaners?: string;
  area?: string;
  areaRate?: string;
  serviceSurchargeValue?: string;
  materialsCost?: string;
  equipmentCost?: string;
  travelFee?: string;
  parkingFee?: string;
  serviceCallFee?: string;
  minimumBooking?: string;
  otherFees?: string;
  discountValue?: string;
  taxPercent?: string;
  customVisitsPerYear?: string;
  cleaningBudget?: string;
  compareHourly?: string;
  compareArea?: string;
  compareRooms?: string;
  rooms?: Record<
    string,
    Partial<Record<'name' | 'quantity' | 'pricePerRoom', string>>
  >;
  extras?: Record<
    string,
    Partial<Record<'name' | 'quantity' | 'unitPrice', string>>
  >;
};

let seq = 0;

export function createRoom(partial?: Partial<RoomRow>): RoomRow {
  seq += 1;
  return {
    id: `room-${Date.now()}-${seq}`,
    name: 'Bedroom',
    quantity: '1',
    pricePerRoom: '25',
    ...partial,
  };
}

export function createExtra(partial?: Partial<ExtraRow>): ExtraRow {
  seq += 1;
  return {
    id: `extra-${Date.now()}-${seq}`,
    name: 'Window Cleaning',
    quantity: '1',
    unitPrice: '10',
    ...partial,
  };
}

export function createEmptyInput(): HouseCleaningInput {
  seq = 0;
  return {
    mode: 'hourly',
    currency: DEFAULT_CURRENCY,
    hourlyRate: '25',
    hours: '4',
    cleaners: '1',
    rateType: 'per-cleaner',
    area: '2000',
    areaUnit: 'sqft',
    areaRate: '0.15',
    areaRateUnit: 'sqft',
    rooms: [
      createRoom({ name: 'Bedroom', quantity: '3', pricePerRoom: '25' }),
      createRoom({ name: 'Bathroom', quantity: '2', pricePerRoom: '35' }),
      createRoom({ name: 'Kitchen', quantity: '1', pricePerRoom: '50' }),
      createRoom({ name: 'Living Room', quantity: '1', pricePerRoom: '30' }),
    ],
    serviceType: 'standard',
    serviceSurchargeType: 'none',
    serviceSurchargeValue: '0',
    extras: [],
    suppliesIncluded: true,
    materialsCost: '0',
    equipmentCost: '0',
    travelFee: '0',
    parkingFee: '0',
    serviceCallFee: '0',
    minimumBooking: '0',
    otherFees: '0',
    discountType: 'none',
    discountValue: '0',
    taxPercent: '0',
    frequency: 'one-time',
    customVisitsPerYear: '12',
    showBudget: false,
    cleaningBudget: '',
    showCompare: false,
    compareHourly: '',
    compareArea: '',
    compareRooms: '',
    bedrooms: '3',
    bathrooms: '2',
  };
}

export function createBlankInput(): HouseCleaningInput {
  return {
    ...createEmptyInput(),
    hourlyRate: '',
    hours: '',
    cleaners: '',
    area: '',
    areaRate: '',
    rooms: [],
    extras: [],
    materialsCost: '',
    equipmentCost: '',
    travelFee: '',
    parkingFee: '',
    serviceCallFee: '',
    minimumBooking: '',
    otherFees: '',
    discountValue: '',
    taxPercent: '',
    cleaningBudget: '',
    compareHourly: '',
    compareArea: '',
    compareRooms: '',
  };
}
