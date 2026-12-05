import {
  calculateQuarantineSilverLining,
  durationToDays,
  toKm,
  toLPer100Km,
  toMinutes,
} from './calculation';
import {
  DAYS_PER_YEAR,
  type QuarantineFieldErrors,
  type QuarantineSilverLiningInput,
  type QuarantineSilverLiningResult,
} from './types';

const DAYS_CAP = DAYS_PER_YEAR * 10;

function parseNonNeg(
  raw: string,
  label: string,
  required: boolean
): { value: number | null; error?: string } {
  const t = raw.trim();
  if (t === '') {
    if (required) return { value: null, error: `Enter ${label}.` };
    return { value: null };
  }
  const n = Number(t);
  if (!Number.isFinite(n)) {
    return { value: null, error: `${label} must be a number.` };
  }
  if (n < 0) {
    return { value: null, error: `${label} cannot be negative.` };
  }
  return { value: n };
}

function parsePositive(
  raw: string,
  label: string
): { value: number | null; error?: string } {
  const p = parseNonNeg(raw, label, true);
  if (p.error) return p;
  if (p.value == null || p.value <= 0) {
    return { value: null, error: `${label} must be greater than zero.` };
  }
  return p;
}

export function evaluateQuarantineSilverLining(
  input: QuarantineSilverLiningInput
): {
  errors: QuarantineFieldErrors;
  result: QuarantineSilverLiningResult | null;
} {
  const errors: QuarantineFieldErrors = {};

  if (input.benefits.length === 0) {
    errors.benefits = 'Select at least one benefit category.';
  }

  const dur = parsePositive(input.durationValue, 'duration');
  if (dur.error) errors.durationValue = dur.error;
  else if (dur.value != null && dur.value > 100) {
    errors.durationValue =
      'Duration value is unusually large—use a smaller number or a larger unit.';
  }

  const daysPw = parseNonNeg(
    input.commuteDaysPerWeek,
    'commuting days per week',
    true
  );
  if (daysPw.error) errors.commuteDaysPerWeek = daysPw.error;
  else if (
    daysPw.value != null &&
    (!Number.isInteger(daysPw.value) || daysPw.value > 7)
  ) {
    errors.commuteDaysPerWeek =
      'Commuting days must be a whole number from 0 to 7.';
  }

  const trip = parseNonNeg(
    input.dailyRoundTripTime,
    'daily round-trip commute time',
    true
  );
  if (trip.error) errors.dailyRoundTripTime = trip.error;

  const dist = parseNonNeg(input.oneWayDistance, 'one-way distance', true);
  if (dist.error) errors.oneWayDistance = dist.error;

  const parking = parseNonNeg(input.dailyParking, 'parking cost', false);
  if (parking.error) errors.dailyParking = parking.error;
  const toll = parseNonNeg(input.dailyToll, 'toll cost', false);
  if (toll.error) errors.dailyToll = toll.error;
  const ticket = parseNonNeg(input.dailyTicket, 'ticket cost', false);
  if (ticket.error) errors.dailyTicket = ticket.error;
  const other = parseNonNeg(
    input.dailyOtherCommute,
    'other commute cost',
    false
  );
  if (other.error) errors.dailyOtherCommute = other.error;
  const home = parseNonNeg(input.dailyHomeExtra, 'home-working cost', false);
  if (home.error) errors.dailyHomeExtra = home.error;

  let fuelL: number | null = null;
  if (input.fuelEconomy.trim() !== '') {
    const f = parsePositive(input.fuelEconomy, 'fuel consumption');
    if (f.error) errors.fuelEconomy = f.error;
    else if (f.value != null) {
      try {
        fuelL = toLPer100Km(f.value, input.fuelEconomyUnit);
      } catch {
        errors.fuelEconomy = 'Invalid fuel consumption.';
      }
    }
  }

  let fuelPrice: number | null = null;
  if (input.fuelPrice.trim() !== '') {
    const p = parseNonNeg(input.fuelPrice, 'fuel price', false);
    if (p.error) errors.fuelPrice = p.error;
    else fuelPrice = p.value;
  }

  let emissionsG: number | null = null;
  if (input.emissionsGPerKm.trim() !== '') {
    const e = parseNonNeg(input.emissionsGPerKm, 'emissions g/km', false);
    if (e.error) errors.emissionsGPerKm = e.error;
    else emissionsG = e.value;
  }

  if (input.productionYear.trim() !== '') {
    const y = Number(input.productionYear);
    if (!Number.isInteger(y) || y < 1970 || y > new Date().getFullYear() + 1) {
      errors.productionYear = 'Enter a reasonable production year.';
    }
  }

  if (
    errors.durationValue ||
    errors.benefits ||
    errors.commuteDaysPerWeek ||
    errors.dailyRoundTripTime ||
    errors.oneWayDistance ||
    errors.fuelEconomy ||
    errors.fuelPrice ||
    errors.emissionsGPerKm ||
    errors.dailyParking ||
    errors.dailyToll ||
    errors.dailyTicket ||
    errors.dailyOtherCommute ||
    errors.dailyHomeExtra ||
    errors.productionYear ||
    dur.value == null ||
    daysPw.value == null ||
    trip.value == null ||
    dist.value == null
  ) {
    return { errors, result: null };
  }

  try {
    const durationDays = durationToDays(dur.value, input.durationUnit);
    if (durationDays > DAYS_CAP) {
      errors.durationValue =
        'Period exceeds 10 years—shorten the duration for this planner.';
      return { errors, result: null };
    }

    const result = calculateQuarantineSilverLining({
      durationDays,
      selectedBenefits: input.benefits,
      commuteMethod: input.commuteMethod,
      commuteDaysPerWeek: daysPw.value,
      dailyRoundTripMinutes: toMinutes(trip.value, input.dailyRoundTripUnit),
      oneWayDistanceKm: toKm(dist.value, input.distanceUnit),
      congestion: input.congestion,
      engineType: input.engineType,
      fuelLPer100Km: fuelL,
      fuelPricePerLiter: fuelPrice,
      emissionsGPerKm: emissionsG,
      publicTransportType: input.publicTransportType,
      dailyParking: parking.value ?? 0,
      dailyToll: toll.value ?? 0,
      dailyTicket: ticket.value ?? 0,
      dailyOtherCommute: other.value ?? 0,
      dailyHomeExtra: home.value ?? 0,
      currency: input.currency,
    });
    return { errors, result };
  } catch {
    errors.form = 'Unable to calculate with the current inputs.';
    return { errors, result: null };
  }
}
