import {
  areaToSqFt,
  calculateDanceFloorAreaFromDancers,
  calculateRectAreaSqFt,
  calculateTentSize,
  defaultAreaPerGuestSqFt,
} from './calculation';
import {
  type TentFieldErrors,
  type TentSizeInput,
  type TentSizeResult,
} from './types';

const GUESTS_MAX = 50000;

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

function parseNonNegInt(
  raw: string,
  label: string
): { value: number | null; error?: string } {
  const p = parseNonNeg(raw, label, true);
  if (p.error || p.value == null) return p;
  if (!Number.isInteger(p.value)) {
    return { value: null, error: `${label} must be a whole number.` };
  }
  return p;
}

export function evaluateTentSize(input: TentSizeInput): {
  errors: TentFieldErrors;
  result: TentSizeResult | null;
} {
  const errors: TentFieldErrors = {};

  const guests = parseNonNegInt(input.guests, 'number of people');
  if (guests.error) errors.guests = guests.error;
  else if (guests.value != null && guests.value > GUESTS_MAX) {
    errors.guests = `Guest count cannot exceed ${GUESTS_MAX}.`;
  }

  let areaPerGuestSqFt: number | null = null;
  if (input.overrideAreaPerGuest || input.seating === 'custom') {
    const raw =
      input.seating === 'custom'
        ? input.customAreaPerGuest
        : input.overrideAreaPerGuestValue;
    const key =
      input.seating === 'custom'
        ? 'customAreaPerGuest'
        : 'overrideAreaPerGuestValue';
    const a = parseNonNeg(raw, 'area per guest', true);
    if (a.error) errors[key] = a.error;
    else if (a.value != null) {
      if (a.value <= 0) {
        errors[key] = 'Area per guest must be greater than zero.';
      } else {
        areaPerGuestSqFt = areaToSqFt(a.value, input.areaUnit);
      }
    }
  } else if (guests.value != null) {
    areaPerGuestSqFt = defaultAreaPerGuestSqFt(input.seating, 12);
  }

  const bars = parseNonNegInt(input.bars, 'bars');
  if (bars.error) errors.bars = bars.error;
  const buffets = parseNonNegInt(input.buffets, 'buffet stations');
  if (buffets.error) errors.buffets = buffets.error;
  const waiters = parseNonNegInt(input.waiterStations, 'waiter stations');
  if (waiters.error) errors.waiterStations = waiters.error;

  const areaPerBar = parseNonNeg(input.areaPerBar, 'area per bar', true);
  if (areaPerBar.error) errors.areaPerBar = areaPerBar.error;
  const areaPerBuffet = parseNonNeg(
    input.areaPerBuffet,
    'area per buffet',
    true
  );
  if (areaPerBuffet.error) errors.areaPerBuffet = areaPerBuffet.error;
  const areaPerWaiter = parseNonNeg(
    input.areaPerWaiter,
    'area per waiter station',
    true
  );
  if (areaPerWaiter.error) errors.areaPerWaiter = areaPerWaiter.error;

  let danceFloorSqFt = 0;
  if (input.needDanceFloor) {
    if (input.danceFloorMode === 'dancers') {
      const dancers = parseNonNeg(input.dancers, 'estimated dancers', true);
      if (dancers.error) errors.dancers = dancers.error;
      const apd = parseNonNeg(input.areaPerDancer, 'area per dancer', true);
      if (apd.error) errors.areaPerDancer = apd.error;
      if (dancers.value != null && apd.value != null) {
        danceFloorSqFt = calculateDanceFloorAreaFromDancers(
          dancers.value,
          areaToSqFt(apd.value, 'sqft')
        );
      }
    } else {
      const dl = parseNonNeg(input.danceLength, 'dance floor length', true);
      if (dl.error) errors.danceLength = dl.error;
      const dw = parseNonNeg(input.danceWidth, 'dance floor width', true);
      if (dw.error) errors.danceWidth = dw.error;
      if (dl.value != null && dw.value != null) {
        danceFloorSqFt = calculateRectAreaSqFt(
          dl.value,
          dw.value,
          input.danceLengthUnit
        );
      }
    }
  }

  let stageSqFt = 0;
  if (input.needStage) {
    const sl = parseNonNeg(input.stageLength, 'stage length', true);
    if (sl.error) errors.stageLength = sl.error;
    const sw = parseNonNeg(input.stageWidth, 'stage width', true);
    if (sw.error) errors.stageWidth = sw.error;
    if (sl.value != null && sw.value != null) {
      stageSqFt = calculateRectAreaSqFt(
        sl.value,
        sw.value,
        input.stageLengthUnit
      );
    }
  }

  let djBoothSqFt = 0;
  if (input.needDj) {
    const jl = parseNonNeg(input.djLength, 'DJ booth length', true);
    if (jl.error) errors.djLength = jl.error;
    const jw = parseNonNeg(input.djWidth, 'DJ booth width', true);
    if (jw.error) errors.djWidth = jw.error;
    if (jl.value != null && jw.value != null) {
      djBoothSqFt = calculateRectAreaSqFt(
        jl.value,
        jw.value,
        input.djLengthUnit
      );
    }
  }

  let photoBoothSqFt = 0;
  if (input.needPhoto) {
    const pl = parseNonNeg(input.photoLength, 'photo booth length', true);
    if (pl.error) errors.photoLength = pl.error;
    const pw = parseNonNeg(input.photoWidth, 'photo booth width', true);
    if (pw.error) errors.photoWidth = pw.error;
    if (pl.value != null && pw.value != null) {
      photoBoothSqFt = calculateRectAreaSqFt(
        pl.value,
        pw.value,
        input.photoLengthUnit
      );
    }
  }

  let entranceSqFt = 0;
  if (input.needEntrance) {
    const e = parseNonNeg(input.entranceArea, 'entrance area', true);
    if (e.error) errors.entranceArea = e.error;
    else if (e.value != null) {
      entranceSqFt = areaToSqFt(e.value, input.entranceAreaUnit);
    }
  }

  let equipmentSqFt = 0;
  if (input.needEquipment) {
    const e = parseNonNeg(input.equipmentArea, 'equipment area', true);
    if (e.error) errors.equipmentArea = e.error;
    else if (e.value != null) {
      equipmentSqFt = areaToSqFt(e.value, input.equipmentAreaUnit);
    }
  }

  let customAreaSqFt = 0;
  if (input.needCustom) {
    const c = parseNonNeg(input.customSpaceArea, 'custom space area', true);
    if (c.error) errors.customSpaceArea = c.error;
    else if (c.value != null) {
      customAreaSqFt = areaToSqFt(c.value, input.customSpaceAreaUnit);
    }
  }

  const contingency = parseNonNeg(
    input.contingencyPercent,
    'contingency percentage',
    true
  );
  if (contingency.error) errors.contingencyPercent = contingency.error;
  else if (contingency.value != null && contingency.value > 100) {
    errors.contingencyPercent = 'Contingency cannot exceed 100%.';
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  if (
    guests.value == null ||
    areaPerGuestSqFt == null ||
    bars.value == null ||
    buffets.value == null ||
    waiters.value == null ||
    areaPerBar.value == null ||
    areaPerBuffet.value == null ||
    areaPerWaiter.value == null ||
    contingency.value == null
  ) {
    return { errors, result: null };
  }

  const result = calculateTentSize({
    guests: guests.value,
    seating: input.seating,
    areaPerGuestSqFt,
    bars: bars.value,
    areaPerBarSqFt: areaToSqFt(areaPerBar.value, 'sqft'),
    buffets: buffets.value,
    areaPerBuffetSqFt: areaToSqFt(areaPerBuffet.value, 'sqft'),
    waiterStations: waiters.value,
    areaPerWaiterSqFt: areaToSqFt(areaPerWaiter.value, 'sqft'),
    danceFloorSqFt,
    stageSqFt,
    djBoothSqFt,
    photoBoothSqFt,
    entranceSqFt,
    equipmentSqFt,
    customAreaSqFt,
    contingencyPercent: contingency.value,
    displayUnit: input.displayUnit,
  });

  return { errors, result };
}
