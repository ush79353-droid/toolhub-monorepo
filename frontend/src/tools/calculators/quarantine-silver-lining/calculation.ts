import {
  CONGESTION_FUEL_MULT,
  DAYS_PER_YEAR,
  DISCLAIMER,
  FUEL_CO2_KG_PER_L,
  KM_PER_MILE,
  MODEL_NOTE,
  TRANSIT_G_PER_KM,
  type BenefitType,
  type CommuteMethod,
  type CongestionLevel,
  type CurrencyCode,
  type DurationUnit,
  type EngineType,
  type FuelEconomyUnit,
  type PublicTransportType,
  type QuarantineSilverLiningResult,
} from './types';

export function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

export function round4(n: number): number {
  return Math.round(n * 10000) / 10000;
}

export function durationToDays(value: number, unit: DurationUnit): number {
  if (!Number.isFinite(value) || value <= 0) {
    throw new Error('Invalid duration');
  }
  switch (unit) {
    case 'days':
      return value;
    case 'weeks':
      return value * 7;
    case 'months':
      return value * (DAYS_PER_YEAR / 12);
    case 'years':
      return value * DAYS_PER_YEAR;
  }
}

export function toMinutes(value: number, unit: 'minutes' | 'hours'): number {
  return unit === 'hours' ? value * 60 : value;
}

export function toKm(value: number, unit: 'km' | 'miles'): number {
  return unit === 'miles' ? value * KM_PER_MILE : value;
}

/** Convert various fuel economy units to L/100 km. */
export function toLPer100Km(value: number, unit: FuelEconomyUnit): number {
  if (!(value > 0)) throw new Error('Invalid fuel economy');
  switch (unit) {
    case 'l100km':
      return value;
    case 'kmL':
      return 100 / value;
    case 'mpgUS':
      return 235.214583 / value;
    case 'mpgImp':
      return 282.480936 / value;
  }
}

export function avoidedCommuteDays(
  durationDays: number,
  daysPerWeek: number
): number {
  if (
    !Number.isFinite(durationDays) ||
    durationDays < 0 ||
    !Number.isFinite(daysPerWeek) ||
    daysPerWeek < 0 ||
    daysPerWeek > 7
  ) {
    throw new Error('Invalid commute schedule');
  }
  return (durationDays * daysPerWeek) / 7;
}

export function calculateTimeSavings(
  dailyRoundTripMinutes: number,
  avoidedDays: number
): {
  savedMinutes: number;
  savedHours: number;
  savedDaysEquivalent: number;
  workdayEquivalents8h: number;
  averageWeeklyHoursAvoided: number;
} {
  if (
    !Number.isFinite(dailyRoundTripMinutes) ||
    dailyRoundTripMinutes < 0 ||
    !Number.isFinite(avoidedDays) ||
    avoidedDays < 0
  ) {
    throw new Error('Invalid time inputs');
  }
  const savedMinutes = dailyRoundTripMinutes * avoidedDays;
  const savedHours = savedMinutes / 60;
  return {
    savedMinutes: round4(savedMinutes),
    savedHours: round4(savedHours),
    savedDaysEquivalent: round4(savedHours / 24),
    workdayEquivalents8h: round4(savedHours / 8),
    averageWeeklyHoursAvoided: round4(
      (dailyRoundTripMinutes / 60) * Math.min(7, avoidedDays > 0 ? 7 : 0) *
        (avoidedDays > 0 ? 1 : 0)
    ),
  };
}

/**
 * Average weekly hours avoided during the period:
 * (daily hours × daysPerWeek).
 */
export function averageWeeklyHours(
  dailyRoundTripMinutes: number,
  daysPerWeek: number
): number {
  return round4((dailyRoundTripMinutes / 60) * daysPerWeek);
}

export function calculateEcological(args: {
  method: CommuteMethod;
  avoidedDistanceKm: number;
  engineType: EngineType;
  congestion: CongestionLevel;
  fuelLPer100Km: number | null;
  emissionsGPerKm: number | null;
  publicTransportType: PublicTransportType;
}): {
  fuelLiters: number | null;
  co2Kg: number | null;
  assumptions: string;
} {
  const { method, avoidedDistanceKm } = args;
  if (!(avoidedDistanceKm >= 0)) throw new Error('Invalid distance');

  if (method === 'walking' || method === 'cycling') {
    return {
      fuelLiters: 0,
      co2Kg: 0,
      assumptions:
        'Walking/cycling modeled as zero direct transport fuel and zero tailpipe CO₂ for this estimate.',
    };
  }

  if (method === 'public-transport') {
    const g = TRANSIT_G_PER_KM[args.publicTransportType];
    return {
      fuelLiters: null,
      co2Kg: round4((avoidedDistanceKm * g) / 1000),
      assumptions: `Public transport estimate uses ~${g} g CO₂ per passenger-km (${args.publicTransportType})—approximate averages, not a measured trip.`,
    };
  }

  if (method === 'other') {
    if (args.emissionsGPerKm != null && args.emissionsGPerKm >= 0) {
      return {
        fuelLiters: null,
        co2Kg: round4((avoidedDistanceKm * args.emissionsGPerKm) / 1000),
        assumptions:
          'Other mode uses your custom g CO₂/km factor only.',
      };
    }
    return {
      fuelLiters: null,
      co2Kg: null,
      assumptions:
        'Other mode: provide a custom emissions factor (g CO₂/km) to estimate CO₂.',
    };
  }

  // car
  if (args.engineType === 'electric') {
    return {
      fuelLiters: 0,
      co2Kg: 0,
      assumptions:
        'Electric vehicle: tailpipe CO₂ modeled as 0. Lifecycle/grid electricity emissions are not included.',
    };
  }

  if (args.emissionsGPerKm != null && args.emissionsGPerKm >= 0) {
    let fuel: number | null = null;
    if (args.fuelLPer100Km != null && args.fuelLPer100Km > 0) {
      const mult = CONGESTION_FUEL_MULT[args.congestion];
      fuel = round4(
        (avoidedDistanceKm * args.fuelLPer100Km * mult) / 100
      );
    }
    return {
      fuelLiters: fuel,
      co2Kg: round4((avoidedDistanceKm * args.emissionsGPerKm) / 1000),
      assumptions:
        'CO₂ from custom g/km × avoided km. Fuel volume (if shown) uses consumption × optional congestion multiplier (illustrative).',
    };
  }

  if (args.fuelLPer100Km != null && args.fuelLPer100Km > 0) {
    const mult = CONGESTION_FUEL_MULT[args.congestion];
    const liters = (avoidedDistanceKm * args.fuelLPer100Km * mult) / 100;
    const factor =
      args.engineType === 'diesel'
        ? FUEL_CO2_KG_PER_L.diesel
        : FUEL_CO2_KG_PER_L.petrol;
    return {
      fuelLiters: round4(liters),
      co2Kg: round4(liters * factor),
      assumptions: `Fuel-based estimate: L/100 km × distance × congestion mult (${mult}) × ~${factor} kg CO₂/L (${args.engineType === 'diesel' ? 'diesel' : 'petrol-like'}). Hybrid/PHEV use petrol-like factor unless you enter custom g/km.`,
    };
  }

  return {
    fuelLiters: null,
    co2Kg: null,
    assumptions:
      'Enter custom g CO₂/km or fuel consumption to estimate car emissions/fuel.',
  };
}

export function calculateFinancial(args: {
  avoidedDays: number;
  durationDays: number;
  fuelLiters: number | null;
  fuelPricePerLiter: number | null;
  dailyParking: number;
  dailyToll: number;
  dailyTicket: number;
  dailyOther: number;
  dailyHomeExtra: number;
}): {
  fuelCostSaved: number;
  parkingSaved: number;
  tollSaved: number;
  ticketSaved: number;
  otherCommuteSaved: number;
  homeExtraCost: number;
  gross: number;
  net: number;
} {
  const fuelCostSaved =
    args.fuelLiters != null &&
    args.fuelPricePerLiter != null &&
    args.fuelPricePerLiter >= 0
      ? args.fuelLiters * args.fuelPricePerLiter
      : 0;
  const parkingSaved = args.dailyParking * args.avoidedDays;
  const tollSaved = args.dailyToll * args.avoidedDays;
  const ticketSaved = args.dailyTicket * args.avoidedDays;
  const otherCommuteSaved = args.dailyOther * args.avoidedDays;
  const homeExtraCost = args.dailyHomeExtra * args.durationDays;
  const gross =
    fuelCostSaved +
    parkingSaved +
    tollSaved +
    ticketSaved +
    otherCommuteSaved;
  return {
    fuelCostSaved: round2(fuelCostSaved),
    parkingSaved: round2(parkingSaved),
    tollSaved: round2(tollSaved),
    ticketSaved: round2(ticketSaved),
    otherCommuteSaved: round2(otherCommuteSaved),
    homeExtraCost: round2(homeExtraCost),
    gross: round2(gross),
    net: round2(gross - homeExtraCost),
  };
}

export function formatMoney(amount: number, currency: CurrencyCode): string {
  try {
    return new Intl.NumberFormat('en', {
      style: 'currency',
      currency,
      maximumFractionDigits: 2,
    }).format(amount);
  } catch {
    return `${currency} ${round2(amount)}`;
  }
}

export function calculateQuarantineSilverLining(args: {
  durationDays: number;
  selectedBenefits: BenefitType[];
  commuteMethod: CommuteMethod;
  commuteDaysPerWeek: number;
  dailyRoundTripMinutes: number;
  oneWayDistanceKm: number;
  congestion: CongestionLevel;
  engineType: EngineType;
  fuelLPer100Km: number | null;
  fuelPricePerLiter: number | null;
  emissionsGPerKm: number | null;
  publicTransportType: PublicTransportType;
  dailyParking: number;
  dailyToll: number;
  dailyTicket: number;
  dailyOtherCommute: number;
  dailyHomeExtra: number;
  currency: CurrencyCode;
}): QuarantineSilverLiningResult {
  const showTime = args.selectedBenefits.includes('time');
  const showFinancial = args.selectedBenefits.includes('financial');
  const showEcological = args.selectedBenefits.includes('ecological');

  const avoidedDays = avoidedCommuteDays(
    args.durationDays,
    args.commuteDaysPerWeek
  );
  const dailyDistanceKm = args.oneWayDistanceKm * 2;
  const avoidedDistanceKm = dailyDistanceKm * avoidedDays;

  const time = calculateTimeSavings(
    args.dailyRoundTripMinutes,
    avoidedDays
  );
  const weeklyHours = averageWeeklyHours(
    args.dailyRoundTripMinutes,
    args.commuteDaysPerWeek
  );

  const eco = calculateEcological({
    method: args.commuteMethod,
    avoidedDistanceKm,
    engineType: args.engineType,
    congestion: args.congestion,
    fuelLPer100Km: args.fuelLPer100Km,
    emissionsGPerKm: args.emissionsGPerKm,
    publicTransportType: args.publicTransportType,
  });

  const money = calculateFinancial({
    avoidedDays,
    durationDays: args.durationDays,
    fuelLiters: eco.fuelLiters,
    fuelPricePerLiter: args.fuelPricePerLiter,
    dailyParking: args.dailyParking,
    dailyToll: args.dailyToll,
    dailyTicket: args.dailyTicket,
    dailyOther: args.dailyOtherCommute,
    dailyHomeExtra: args.dailyHomeExtra,
  });

  const explanation =
    args.selectedBenefits.length === 0
      ? 'Select at least one benefit category to see estimates.'
      : `Over ~${round2(args.durationDays)} days with ${args.commuteDaysPerWeek} commute day(s)/week, this models about ${round2(avoidedDays)} avoided commute days. Estimates only—not a net assessment of lockdown welfare.`;

  return {
    durationDays: round4(args.durationDays),
    avoidedCommuteDays: round4(avoidedDays),
    dailyRoundTripMinutes: args.dailyRoundTripMinutes,
    oneWayDistanceKm: round4(args.oneWayDistanceKm),
    dailyDistanceKm: round4(dailyDistanceKm),
    avoidedDistanceKm: round4(avoidedDistanceKm),
    savedMinutes: time.savedMinutes,
    savedHours: time.savedHours,
    savedDaysEquivalent: time.savedDaysEquivalent,
    workdayEquivalents8h: time.workdayEquivalents8h,
    averageWeeklyHoursAvoided: weeklyHours,
    estimatedFuelSavedLiters: eco.fuelLiters,
    estimatedCO2AvoidedKg: eco.co2Kg,
    emissionsAssumptions: eco.assumptions,
    fuelCostSaved: money.fuelCostSaved,
    parkingSaved: money.parkingSaved,
    tollSaved: money.tollSaved,
    ticketSaved: money.ticketSaved,
    otherCommuteSaved: money.otherCommuteSaved,
    homeExtraCost: money.homeExtraCost,
    grossFinancialSavings: money.gross,
    netFinancialSavings: money.net,
    currency: args.currency,
    showTime,
    showFinancial,
    showEcological,
    explanation,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: QuarantineSilverLiningResult,
  pageUrl: string
): string {
  const lines = [
    'Quarantine Silver Lining Calculator',
    'Omega Calculators',
    '',
    `Duration (days): ${result.durationDays}`,
    `Avoided commute days: ${result.avoidedCommuteDays}`,
  ];
  if (result.showTime) {
    lines.push(
      `Time saved: ${result.savedHours} hours (${result.savedMinutes} minutes)`
    );
  }
  if (result.showEcological) {
    lines.push(
      `Distance avoided: ${result.avoidedDistanceKm} km`,
      `CO₂ avoided (est.): ${result.estimatedCO2AvoidedKg ?? '—'} kg`,
      `Fuel saved (est.): ${result.estimatedFuelSavedLiters ?? '—'} L`
    );
  }
  if (result.showFinancial) {
    lines.push(
      `Gross savings: ${formatMoney(result.grossFinancialSavings, result.currency)}`,
      `Net savings: ${formatMoney(result.netFinancialSavings, result.currency)}`
    );
  }
  lines.push('', result.modelNote, result.disclaimer, '', pageUrl);
  return lines.join('\n');
}
