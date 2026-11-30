/**
 * How Many Tables Calculator — seating capacity, tables needed, reverse size.
 * Currency is denomination-only (no FX) for optional rental section.
 */

import type { SupportedCurrency } from '@/tools/shared/currency';
import { DEFAULT_CURRENCY } from '@/tools/shared/currency';

export type CalcMode =
  | 'seating-capacity'
  | 'tables-needed'
  | 'required-table-size'
  | 'mixed-tables';

export type TableShape = 'rectangular' | 'round';
export type LengthUnit = 'cm' | 'm' | 'mm' | 'in' | 'ft';
export type ComfortPreset = 'compact' | 'standard' | 'spacious' | 'custom';
export type SideConfig = 'long-only' | 'long-and-ends' | 'one-long' | 'custom';
export type EventType =
  | 'wedding'
  | 'birthday'
  | 'dinner'
  | 'conference'
  | 'corporate'
  | 'banquet'
  | 'restaurant'
  | 'family'
  | 'other';
export type DiscountType = 'none' | 'percentage' | 'fixed';

export const CM_PER_M = 100;
export const CM_PER_MM = 0.1;
export const CM_PER_IN = 2.54;
export const CM_PER_FT = 30.48;
export const MAX_TABLE_GROUPS = 12;
export const MAX_SVG_SEATS = 24;

export const MODE_LABELS: Record<CalcMode, string> = {
  'seating-capacity': 'How many can seat?',
  'tables-needed': 'How many tables?',
  'required-table-size': 'Required table size',
  'mixed-tables': 'Mixed table plan',
};

export const SHAPE_LABELS: Record<TableShape, string> = {
  rectangular: 'Rectangular',
  round: 'Round',
};

export const UNIT_LABELS: Record<LengthUnit, string> = {
  cm: 'cm',
  m: 'm',
  mm: 'mm',
  in: 'in',
  ft: 'ft',
};

export const COMFORT_CM: Record<Exclude<ComfortPreset, 'custom'>, number> = {
  compact: 50,
  standard: 60,
  spacious: 75,
};

export const COMFORT_LABELS: Record<ComfortPreset, string> = {
  compact: 'Compact (50 cm)',
  standard: 'Standard (60 cm)',
  spacious: 'Spacious (75 cm)',
  custom: 'Custom',
};

export const SIDE_CONFIG_LABELS: Record<SideConfig, string> = {
  'long-only': 'Long sides only',
  'long-and-ends': 'Long sides + both ends',
  'one-long': 'One long side',
  custom: 'Custom accessible sides',
};

export const EVENT_TYPE_LABELS: Record<EventType, string> = {
  wedding: 'Wedding',
  birthday: 'Birthday Party',
  dinner: 'Dinner Party',
  conference: 'Conference',
  corporate: 'Corporate Event',
  banquet: 'Banquet',
  restaurant: 'Restaurant',
  family: 'Family Gathering',
  other: 'Other',
};

export interface TableGroupRow {
  id: string;
  shape: TableShape;
  quantity: string;
  seatsPerTable: string;
  label: string;
}

export interface HowManyTablesInput {
  mode: CalcMode;
  shape: TableShape;
  // Dimensions (string for inputs)
  length: string;
  lengthUnit: LengthUnit;
  width: string;
  widthUnit: LengthUnit;
  diameter: string;
  diameterUnit: LengthUnit;
  spacePerPerson: string;
  spaceUnit: LengthUnit;
  comfort: ComfortPreset;
  sideConfig: SideConfig;
  accessibleLongSides: '0' | '1' | '2';
  accessibleEnds: '0' | '1' | '2';
  seatsPerEnd: string;
  // Guests / tables needed
  guests: string;
  useGuestBreakdown: boolean;
  adults: string;
  children: string;
  staff: string;
  vipIncludedInAdults: boolean;
  reservedSeatsPerTable: string;
  availableTables: string;
  eventType: EventType;
  // Reverse size
  requiredSeats: string;
  // Mixed
  tableGroups: TableGroupRow[];
  // Optional rental
  showRental: boolean;
  currency: SupportedCurrency;
  costPerTable: string;
  costPerChair: string;
  rentalTables: string;
  rentalChairs: string;
  setupFee: string;
  deliveryFee: string;
  rentalDiscountType: DiscountType;
  rentalDiscountValue: string;
  rentalTaxPercent: string;
  // Optional venue
  showVenue: boolean;
  clearance: string;
  clearanceUnit: LengthUnit;
  venueArea: string;
  venueAreaUnit: 'sqm' | 'sqft';
}

export interface HowManyTablesBreakdown {
  seatsPerTable: number;
  seatsPerLongSide: number;
  longSideSeats: number;
  endSeats: number;
  circumferenceCm: number | null;
  lengthCm: number | null;
  widthCm: number | null;
  diameterCm: number | null;
  spacePerPersonCm: number;
  guests: number;
  tablesNeeded: number;
  totalSeats: number;
  emptySeats: number;
  occupancyPercent: number;
  availableTables: number;
  additionalTables: number;
  additionalSeatsNeeded: number;
  requiredLengthCm: number | null;
  requiredDiameterCm: number | null;
  mixedGroups: { id: string; label: string; quantity: number; seats: number; subtotal: number }[];
  mixedTotalTables: number;
  mixedTotalSeats: number;
  rental: {
    tableCost: number;
    chairCost: number;
    fees: number;
    discount: number;
    tax: number;
    total: number;
    costPerGuest: number | null;
  } | null;
  venue: {
    footprintPerTableCm2: number;
    totalFootprintCm2: number;
    venueAreaCm2: number;
    surplusCm2: number;
  } | null;
  svgSeatCount: number;
}

export interface HowManyTablesResult {
  mode: CalcMode;
  shape: TableShape;
  currency: SupportedCurrency;
  breakdown: HowManyTablesBreakdown;
  explanation: string;
  warnings: string[];
  formulaSteps: string[];
}

export type HowManyTablesFieldErrors = {
  form?: string;
  length?: string;
  width?: string;
  diameter?: string;
  spacePerPerson?: string;
  seatsPerEnd?: string;
  guests?: string;
  adults?: string;
  children?: string;
  staff?: string;
  reservedSeatsPerTable?: string;
  availableTables?: string;
  requiredSeats?: string;
  costPerTable?: string;
  costPerChair?: string;
  rentalTables?: string;
  rentalChairs?: string;
  setupFee?: string;
  deliveryFee?: string;
  rentalDiscountValue?: string;
  rentalTaxPercent?: string;
  clearance?: string;
  venueArea?: string;
  groups?: Record<
    string,
    Partial<Record<'quantity' | 'seatsPerTable' | 'label', string>>
  >;
};

let seq = 0;

export function createTableGroup(
  partial?: Partial<TableGroupRow>
): TableGroupRow {
  seq += 1;
  return {
    id: `grp-${Date.now()}-${seq}`,
    shape: 'rectangular',
    quantity: '5',
    seatsPerTable: '8',
    label: 'Rectangular 8-seat',
    ...partial,
  };
}

export function createEmptyInput(): HowManyTablesInput {
  seq = 0;
  return {
    mode: 'seating-capacity',
    shape: 'rectangular',
    length: '240',
    lengthUnit: 'cm',
    width: '90',
    widthUnit: 'cm',
    diameter: '180',
    diameterUnit: 'cm',
    spacePerPerson: '60',
    spaceUnit: 'cm',
    comfort: 'standard',
    sideConfig: 'long-only',
    accessibleLongSides: '2',
    accessibleEnds: '0',
    seatsPerEnd: '1',
    guests: '100',
    useGuestBreakdown: false,
    adults: '90',
    children: '10',
    staff: '0',
    vipIncludedInAdults: true,
    reservedSeatsPerTable: '0',
    availableTables: '0',
    eventType: 'wedding',
    requiredSeats: '8',
    tableGroups: [
      createTableGroup({
        shape: 'rectangular',
        quantity: '5',
        seatsPerTable: '8',
        label: 'Rect × 8',
      }),
      createTableGroup({
        shape: 'round',
        quantity: '4',
        seatsPerTable: '10',
        label: 'Round × 10',
      }),
    ],
    showRental: false,
    currency: DEFAULT_CURRENCY,
    costPerTable: '20',
    costPerChair: '3',
    rentalTables: '',
    rentalChairs: '',
    setupFee: '0',
    deliveryFee: '0',
    rentalDiscountType: 'none',
    rentalDiscountValue: '0',
    rentalTaxPercent: '0',
    showVenue: false,
    clearance: '90',
    clearanceUnit: 'cm',
    venueArea: '',
    venueAreaUnit: 'sqm',
  };
}

export function createBlankInput(): HowManyTablesInput {
  return {
    ...createEmptyInput(),
    length: '',
    width: '',
    diameter: '',
    spacePerPerson: '',
    guests: '',
    adults: '',
    children: '',
    staff: '',
    requiredSeats: '',
    tableGroups: [],
    availableTables: '',
    reservedSeatsPerTable: '',
    costPerTable: '',
    costPerChair: '',
    setupFee: '',
    deliveryFee: '',
    clearance: '',
    venueArea: '',
  };
}
