/**
 * Quarantine Silver Lining Calculator — historical/educational commute-avoidance estimates.
 * Not medical advice; lockdowns have real costs beyond any “silver lining.”
 */

export type DurationUnit = 'days' | 'weeks' | 'months' | 'years';
export type BenefitType = 'ecological' | 'time' | 'financial';
export type CommuteMethod =
  | 'car'
  | 'public-transport'
  | 'walking'
  | 'cycling'
  | 'other';
export type CongestionLevel =
  | 'free'
  | 'light'
  | 'moderate'
  | 'heavy'
  | 'rush';
export type EngineType =
  | 'petrol'
  | 'diesel'
  | 'hybrid'
  | 'phev'
  | 'electric'
  | 'other';
export type PublicTransportType = 'bus' | 'train' | 'metro' | 'tram' | 'other';
export type DistanceUnit = 'km' | 'miles';
export type TimeUnit = 'minutes' | 'hours';
export type FuelEconomyUnit = 'l100km' | 'kmL' | 'mpgUS' | 'mpgImp';
export type EmissionsMode = 'factor' | 'custom-gkm';
export type CurrencyCode = 'USD' | 'EUR' | 'GBP' | 'PKR' | 'INR';

export const DAYS_PER_YEAR = 365.2425;
export const KM_PER_MILE = 1.609344;

/** Approximate tailpipe CO₂ kg per liter — labeled estimates, not lab certificates. */
export const FUEL_CO2_KG_PER_L: Record<'petrol' | 'diesel', number> = {
  petrol: 2.31,
  diesel: 2.68,
};

/** Approximate passenger-km CO₂ factors (g/km) — estimates. */
export const TRANSIT_G_PER_KM: Record<PublicTransportType, number> = {
  bus: 105,
  train: 41,
  metro: 33,
  tram: 35,
  other: 80,
};

/** Mild illustrative fuel-use multipliers by congestion (estimate only). */
export const CONGESTION_FUEL_MULT: Record<CongestionLevel, number> = {
  free: 1,
  light: 1.05,
  moderate: 1.15,
  heavy: 1.25,
  rush: 1.35,
};

export const MODEL_NOTE =
  'Educational estimates of potential commute time, cost, and emissions avoided. Lockdowns and quarantines often involve serious hardship—these figures are not a net welfare verdict, medical advice, or guaranteed savings. Emissions factors are approximate; electricity-generation emissions for EVs are not fully modeled (tailpipe ≈ 0).';

export const DISCLAIMER =
  'Independent Omega Calculators tool. Not affiliated with any public-health authority. Do not use for medical or legal decisions.';

export interface QuarantineSilverLiningInput {
  lockdownOpen: boolean;
  commuteOpen: boolean;
  vehicleOpen: boolean;
  moneyOpen: boolean;
  durationValue: string;
  durationUnit: DurationUnit;
  benefits: BenefitType[];
  commuteMethod: CommuteMethod;
  commuteDaysPerWeek: string;
  dailyRoundTripTime: string;
  dailyRoundTripUnit: TimeUnit;
  oneWayDistance: string;
  distanceUnit: DistanceUnit;
  congestion: CongestionLevel;
  engineType: EngineType;
  productionYear: string;
  fuelEconomy: string;
  fuelEconomyUnit: FuelEconomyUnit;
  fuelPrice: string;
  emissionsMode: EmissionsMode;
  emissionsGPerKm: string;
  publicTransportType: PublicTransportType;
  dailyParking: string;
  dailyToll: string;
  dailyTicket: string;
  dailyOtherCommute: string;
  dailyHomeExtra: string;
  currency: CurrencyCode;
}

export interface QuarantineSilverLiningResult {
  durationDays: number;
  avoidedCommuteDays: number;
  dailyRoundTripMinutes: number;
  oneWayDistanceKm: number;
  dailyDistanceKm: number;
  avoidedDistanceKm: number;

  savedMinutes: number;
  savedHours: number;
  savedDaysEquivalent: number;
  workdayEquivalents8h: number;
  averageWeeklyHoursAvoided: number;

  estimatedFuelSavedLiters: number | null;
  estimatedCO2AvoidedKg: number | null;
  emissionsAssumptions: string;

  fuelCostSaved: number;
  parkingSaved: number;
  tollSaved: number;
  ticketSaved: number;
  otherCommuteSaved: number;
  homeExtraCost: number;
  grossFinancialSavings: number;
  netFinancialSavings: number;
  currency: CurrencyCode;

  showTime: boolean;
  showFinancial: boolean;
  showEcological: boolean;
  explanation: string;
  modelNote: string;
  disclaimer: string;
}

export type QuarantineFieldErrors = Partial<
  Record<
    | 'form'
    | 'durationValue'
    | 'benefits'
    | 'commuteDaysPerWeek'
    | 'dailyRoundTripTime'
    | 'oneWayDistance'
    | 'fuelEconomy'
    | 'fuelPrice'
    | 'emissionsGPerKm'
    | 'dailyParking'
    | 'dailyToll'
    | 'dailyTicket'
    | 'dailyOtherCommute'
    | 'dailyHomeExtra'
    | 'productionYear',
    string
  >
>;

export function createEmptyInput(): QuarantineSilverLiningInput {
  return {
    lockdownOpen: true,
    commuteOpen: true,
    vehicleOpen: true,
    moneyOpen: true,
    durationValue: '2',
    durationUnit: 'months',
    benefits: ['ecological', 'time', 'financial'],
    commuteMethod: 'car',
    commuteDaysPerWeek: '5',
    dailyRoundTripTime: '60',
    dailyRoundTripUnit: 'minutes',
    oneWayDistance: '15',
    distanceUnit: 'km',
    congestion: 'moderate',
    engineType: 'petrol',
    productionYear: '2015',
    fuelEconomy: '7',
    fuelEconomyUnit: 'l100km',
    fuelPrice: '1.5',
    emissionsMode: 'custom-gkm',
    emissionsGPerKm: '150',
    publicTransportType: 'bus',
    dailyParking: '0',
    dailyToll: '0',
    dailyTicket: '0',
    dailyOtherCommute: '0',
    dailyHomeExtra: '0',
    currency: 'USD',
  };
}

export function createBlankInput(): QuarantineSilverLiningInput {
  return {
    ...createEmptyInput(),
    durationValue: '',
    benefits: [],
    commuteDaysPerWeek: '',
    dailyRoundTripTime: '',
    oneWayDistance: '',
    fuelEconomy: '',
    fuelPrice: '',
    emissionsGPerKm: '',
    dailyParking: '',
    dailyToll: '',
    dailyTicket: '',
    dailyOtherCommute: '',
    dailyHomeExtra: '',
    productionYear: '',
  };
}

export const EXAMPLE_PATCH: Partial<QuarantineSilverLiningInput> = {
  durationValue: '8',
  durationUnit: 'weeks',
  benefits: ['ecological', 'time', 'financial'],
  commuteMethod: 'car',
  commuteDaysPerWeek: '5',
  dailyRoundTripTime: '60',
  dailyRoundTripUnit: 'minutes',
  oneWayDistance: '15',
  distanceUnit: 'km',
  congestion: 'moderate',
  engineType: 'petrol',
  emissionsMode: 'custom-gkm',
  emissionsGPerKm: '150',
  dailyParking: '5',
  dailyToll: '2',
  dailyTicket: '0',
  dailyOtherCommute: '0',
  dailyHomeExtra: '0',
  fuelEconomy: '',
  fuelPrice: '',
  currency: 'USD',
};
