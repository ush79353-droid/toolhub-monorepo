/**
 * Pure How Many Tables engine — no React / Mongo / HTTP.
 */

import { formatCurrencyValue } from '@/tools/shared/currency';
import type {
  DiscountType,
  HowManyTablesBreakdown,
  HowManyTablesInput,
  HowManyTablesResult,
  LengthUnit,
  SideConfig,
  TableGroupRow,
  TableShape,
} from './types';
import {
  CM_PER_FT,
  CM_PER_IN,
  CM_PER_M,
  CM_PER_MM,
  COMFORT_CM,
  MAX_SVG_SEATS,
  MODE_LABELS,
  SHAPE_LABELS,
} from './types';

export function roundMoney(n: number): number {
  if (!Number.isFinite(n)) return 0;
  return Math.round(n * 100) / 100;
}

export function roundCm(n: number, digits = 2): number {
  if (!Number.isFinite(n)) return 0;
  const f = 10 ** digits;
  return Math.round(n * f) / f;
}

/** Convert a length value into centimeters. */
export function convertToCm(value: number, unit: LengthUnit): number {
  if (!Number.isFinite(value)) return NaN;
  switch (unit) {
    case 'cm':
      return value;
    case 'm':
      return value * CM_PER_M;
    case 'mm':
      return value * CM_PER_MM;
    case 'in':
      return value * CM_PER_IN;
    case 'ft':
      return value * CM_PER_FT;
    default:
      return NaN;
  }
}

export function convertFromCm(cm: number, unit: LengthUnit): number {
  if (!Number.isFinite(cm)) return NaN;
  switch (unit) {
    case 'cm':
      return cm;
    case 'm':
      return cm / CM_PER_M;
    case 'mm':
      return cm / CM_PER_MM;
    case 'in':
      return cm / CM_PER_IN;
    case 'ft':
      return cm / CM_PER_FT;
    default:
      return NaN;
  }
}

export function convertTableDimensions(
  value: number,
  from: LengthUnit,
  to: LengthUnit
): number {
  return convertFromCm(convertToCm(value, from), to);
}

export function resolveSideCounts(config: SideConfig): {
  longSides: 0 | 1 | 2;
  ends: 0 | 1 | 2;
} {
  switch (config) {
    case 'long-only':
      return { longSides: 2, ends: 0 };
    case 'long-and-ends':
      return { longSides: 2, ends: 2 };
    case 'one-long':
      return { longSides: 1, ends: 0 };
    default:
      return { longSides: 2, ends: 0 };
  }
}

export function calculateRectangularTableSeats(input: {
  lengthCm: number;
  widthCm: number;
  spacePerPersonCm: number;
  accessibleLongSides: 0 | 1 | 2;
  seatsPerEnd: number;
  accessibleEnds: 0 | 1 | 2;
}): {
  seatsPerLongSide: number;
  longSideSeats: number;
  endSeats: number;
  total: number;
} {
  const {
    lengthCm,
    spacePerPersonCm,
    accessibleLongSides,
    seatsPerEnd,
    accessibleEnds,
  } = input;
  if (
    !Number.isFinite(lengthCm) ||
    !Number.isFinite(spacePerPersonCm) ||
    lengthCm <= 0 ||
    spacePerPersonCm <= 0
  ) {
    return {
      seatsPerLongSide: 0,
      longSideSeats: 0,
      endSeats: 0,
      total: 0,
    };
  }
  const seatsPerLongSide = Math.floor(lengthCm / spacePerPersonCm);
  const longSideSeats = seatsPerLongSide * accessibleLongSides;
  const endSeats =
    accessibleEnds > 0 && Number.isFinite(seatsPerEnd) && seatsPerEnd > 0
      ? Math.floor(seatsPerEnd) * accessibleEnds
      : 0;
  return {
    seatsPerLongSide,
    longSideSeats,
    endSeats,
    total: longSideSeats + endSeats,
  };
}

export function calculateRoundTableCircumference(diameterCm: number): number {
  if (!Number.isFinite(diameterCm) || diameterCm <= 0) return 0;
  return Math.PI * diameterCm;
}

export function calculateRoundTableSeats(
  diameterCm: number,
  spacePerPersonCm: number
): number {
  if (
    !Number.isFinite(diameterCm) ||
    !Number.isFinite(spacePerPersonCm) ||
    diameterCm <= 0 ||
    spacePerPersonCm <= 0
  ) {
    return 0;
  }
  return Math.floor(calculateRoundTableCircumference(diameterCm) / spacePerPersonCm);
}

export function calculateTablesNeeded(
  guests: number,
  seatsPerTable: number
): number {
  if (!Number.isFinite(guests) || guests <= 0) return 0;
  if (!Number.isFinite(seatsPerTable) || seatsPerTable <= 0) return 0;
  return Math.ceil(guests / seatsPerTable);
}

export function calculateTotalSeatingCapacity(
  tables: number,
  seatsPerTable: number
): number {
  if (!Number.isFinite(tables) || !Number.isFinite(seatsPerTable)) return 0;
  if (tables < 0 || seatsPerTable < 0) return 0;
  return Math.floor(tables) * Math.floor(seatsPerTable);
}

export function calculateUnusedSeats(
  totalSeats: number,
  guests: number
): number {
  if (!Number.isFinite(totalSeats) || !Number.isFinite(guests)) return 0;
  return Math.max(0, Math.floor(totalSeats) - Math.max(0, Math.floor(guests)));
}

export function calculateOccupancyPercentage(
  guests: number,
  totalSeats: number
): number {
  if (!Number.isFinite(guests) || !Number.isFinite(totalSeats) || totalSeats <= 0) {
    return 0;
  }
  return roundMoney((Math.max(0, guests) / totalSeats) * 100);
}

export function calculateAdditionalTablesNeeded(
  tablesNeeded: number,
  availableTables: number
): number {
  const need = Number.isFinite(tablesNeeded) ? Math.max(0, tablesNeeded) : 0;
  const have = Number.isFinite(availableTables)
    ? Math.max(0, availableTables)
    : 0;
  return Math.max(0, Math.ceil(need) - Math.floor(have));
}

export function calculateRequiredRectangularLength(input: {
  requiredSeats: number;
  spacePerPersonCm: number;
  accessibleLongSides: 1 | 2;
  seatsPerEnd: number;
  accessibleEnds: 0 | 1 | 2;
}): number {
  const {
    requiredSeats,
    spacePerPersonCm,
    accessibleLongSides,
    seatsPerEnd,
    accessibleEnds,
  } = input;
  if (
    !Number.isFinite(requiredSeats) ||
    !Number.isFinite(spacePerPersonCm) ||
    requiredSeats <= 0 ||
    spacePerPersonCm <= 0
  ) {
    return 0;
  }
  const endSeats =
    accessibleEnds > 0 && seatsPerEnd > 0
      ? Math.floor(seatsPerEnd) * accessibleEnds
      : 0;
  const sideSeatsNeeded = Math.max(0, Math.ceil(requiredSeats) - endSeats);
  const seatsPerSide = Math.ceil(sideSeatsNeeded / accessibleLongSides);
  return seatsPerSide * spacePerPersonCm;
}

export function calculateRequiredRoundDiameter(
  requiredSeats: number,
  spacePerPersonCm: number
): number {
  if (
    !Number.isFinite(requiredSeats) ||
    !Number.isFinite(spacePerPersonCm) ||
    requiredSeats <= 0 ||
    spacePerPersonCm <= 0
  ) {
    return 0;
  }
  const circumference = requiredSeats * spacePerPersonCm;
  return circumference / Math.PI;
}

export function calculateMixedTableCapacity(
  groups: { quantity: number; seatsPerTable: number }[]
): { totalTables: number; totalSeats: number } {
  let totalTables = 0;
  let totalSeats = 0;
  for (const g of groups) {
    if (
      !Number.isFinite(g.quantity) ||
      !Number.isFinite(g.seatsPerTable) ||
      g.quantity < 0 ||
      g.seatsPerTable < 0
    ) {
      continue;
    }
    const q = Math.floor(g.quantity);
    const s = Math.floor(g.seatsPerTable);
    totalTables += q;
    totalSeats += q * s;
  }
  return { totalTables, totalSeats };
}

export function calculateTableRentalCost(
  tables: number,
  costPerTable: number
): number {
  if (!Number.isFinite(tables) || !Number.isFinite(costPerTable)) return 0;
  if (tables < 0 || costPerTable < 0) return 0;
  return roundMoney(tables * costPerTable);
}

export function calculateChairRentalCost(
  chairs: number,
  costPerChair: number
): number {
  if (!Number.isFinite(chairs) || !Number.isFinite(costPerChair)) return 0;
  if (chairs < 0 || costPerChair < 0) return 0;
  return roundMoney(chairs * costPerChair);
}

export function calculateEventRentalTotal(input: {
  tableCost: number;
  chairCost: number;
  setupFee: number;
  deliveryFee: number;
  discountType: DiscountType;
  discountValue: number;
  taxPercent: number;
}): {
  fees: number;
  discount: number;
  tax: number;
  total: number;
} {
  const fees = roundMoney(
    Math.max(0, input.setupFee || 0) + Math.max(0, input.deliveryFee || 0)
  );
  const subtotal = roundMoney(
    Math.max(0, input.tableCost) + Math.max(0, input.chairCost) + fees
  );
  let discount = 0;
  if (input.discountType === 'percentage' && input.discountValue > 0) {
    discount = roundMoney(subtotal * (Math.min(input.discountValue, 100) / 100));
  } else if (input.discountType === 'fixed' && input.discountValue > 0) {
    discount = roundMoney(Math.min(input.discountValue, subtotal));
  }
  const afterDiscount = roundMoney(Math.max(0, subtotal - discount));
  const tax =
    input.taxPercent > 0
      ? roundMoney(afterDiscount * (input.taxPercent / 100))
      : 0;
  return {
    fees,
    discount,
    tax,
    total: roundMoney(afterDiscount + tax),
  };
}

export function calculateRectangularTableFootprint(
  lengthCm: number,
  widthCm: number,
  clearanceCm: number
): number {
  if (
    !Number.isFinite(lengthCm) ||
    !Number.isFinite(widthCm) ||
    !Number.isFinite(clearanceCm) ||
    lengthCm <= 0 ||
    widthCm <= 0 ||
    clearanceCm < 0
  ) {
    return 0;
  }
  return (lengthCm + 2 * clearanceCm) * (widthCm + 2 * clearanceCm);
}

export function calculateRoundTableFootprint(
  diameterCm: number,
  clearanceCm: number
): number {
  if (
    !Number.isFinite(diameterCm) ||
    !Number.isFinite(clearanceCm) ||
    diameterCm <= 0 ||
    clearanceCm < 0
  ) {
    return 0;
  }
  const r = diameterCm / 2 + clearanceCm;
  return Math.PI * r * r;
}

function parseNonNeg(raw: string): number {
  const t = raw.trim();
  if (t === '') return 0;
  const n = Number(t);
  return Number.isFinite(n) && n >= 0 ? n : 0;
}

function spaceCm(input: HowManyTablesInput): number {
  if (input.comfort !== 'custom') {
    return COMFORT_CM[input.comfort];
  }
  return convertToCm(parseNonNeg(input.spacePerPerson), input.spaceUnit);
}

function resolveSides(input: HowManyTablesInput): {
  longSides: 0 | 1 | 2;
  ends: 0 | 1 | 2;
} {
  if (input.sideConfig === 'custom') {
    return {
      longSides: Number(input.accessibleLongSides) as 0 | 1 | 2,
      ends: Number(input.accessibleEnds) as 0 | 1 | 2,
    };
  }
  return resolveSideCounts(input.sideConfig);
}

function seatsForShape(
  input: HowManyTablesInput,
  space: number
): {
  seatsPerTable: number;
  seatsPerLongSide: number;
  longSideSeats: number;
  endSeats: number;
  circumferenceCm: number | null;
  lengthCm: number | null;
  widthCm: number | null;
  diameterCm: number | null;
} {
  if (input.shape === 'round') {
    const diameterCm = convertToCm(
      parseNonNeg(input.diameter),
      input.diameterUnit
    );
    const circ = calculateRoundTableCircumference(diameterCm);
    const seats = calculateRoundTableSeats(diameterCm, space);
    return {
      seatsPerTable: seats,
      seatsPerLongSide: 0,
      longSideSeats: 0,
      endSeats: 0,
      circumferenceCm: circ,
      lengthCm: null,
      widthCm: null,
      diameterCm,
    };
  }
  const lengthCm = convertToCm(parseNonNeg(input.length), input.lengthUnit);
  const widthCm = convertToCm(parseNonNeg(input.width), input.widthUnit);
  const sides = resolveSides(input);
  const rect = calculateRectangularTableSeats({
    lengthCm,
    widthCm,
    spacePerPersonCm: space,
    accessibleLongSides: sides.longSides,
    seatsPerEnd: parseNonNeg(input.seatsPerEnd),
    accessibleEnds: sides.ends,
  });
  return {
    seatsPerTable: rect.total,
    seatsPerLongSide: rect.seatsPerLongSide,
    longSideSeats: rect.longSideSeats,
    endSeats: rect.endSeats,
    circumferenceCm: null,
    lengthCm,
    widthCm,
    diameterCm: null,
  };
}

function guestCount(input: HowManyTablesInput): number {
  if (input.useGuestBreakdown) {
    return (
      Math.floor(parseNonNeg(input.adults)) +
      Math.floor(parseNonNeg(input.children)) +
      Math.floor(parseNonNeg(input.staff))
    );
  }
  return Math.floor(parseNonNeg(input.guests));
}

function mixedLines(groups: TableGroupRow[]) {
  return groups.map((g) => {
    const quantity = Math.floor(parseNonNeg(g.quantity));
    const seats = Math.floor(parseNonNeg(g.seatsPerTable));
    return {
      id: g.id,
      label: g.label.trim() || `${g.shape} tables`,
      quantity,
      seats,
      subtotal: quantity * seats,
    };
  });
}

export function calculateHowManyTables(
  input: HowManyTablesInput
): HowManyTablesResult {
  const space = spaceCm(input);
  const shapeInfo = seatsForShape(input, space);
  let seatsPerTable = shapeInfo.seatsPerTable;

  // Reserved seats reduce usable seats per table for planning modes
  const reserved = Math.floor(parseNonNeg(input.reservedSeatsPerTable));
  const usablePerTable =
    seatsPerTable > 0 ? Math.max(0, seatsPerTable - reserved) : 0;

  const guests = guestCount(input);
  let tablesNeeded = 0;
  let totalSeats = 0;
  let emptySeats = 0;
  let occupancyPercent = 0;
  const availableTables = Math.floor(parseNonNeg(input.availableTables));
  let additionalTables = 0;
  let additionalSeatsNeeded = 0;
  let requiredLengthCm: number | null = null;
  let requiredDiameterCm: number | null = null;

  const mixed = mixedLines(input.tableGroups);
  const mixedAgg = calculateMixedTableCapacity(
    mixed.map((m) => ({ quantity: m.quantity, seatsPerTable: m.seats }))
  );

  if (input.mode === 'seating-capacity') {
    totalSeats = seatsPerTable;
    tablesNeeded = 1;
    emptySeats = 0;
    occupancyPercent = 0;
  } else if (input.mode === 'tables-needed') {
    const per = usablePerTable > 0 ? usablePerTable : seatsPerTable;
    seatsPerTable = per;
    tablesNeeded = calculateTablesNeeded(guests, per);
    totalSeats = calculateTotalSeatingCapacity(tablesNeeded, per);
    emptySeats = calculateUnusedSeats(totalSeats, guests);
    occupancyPercent = calculateOccupancyPercentage(guests, totalSeats);
    additionalTables = calculateAdditionalTablesNeeded(
      tablesNeeded,
      availableTables
    );
    if (availableTables > 0) {
      const have = calculateTotalSeatingCapacity(availableTables, per);
      additionalSeatsNeeded = Math.max(0, guests - have);
    } else {
      additionalSeatsNeeded = Math.max(0, guests - totalSeats);
    }
  } else if (input.mode === 'required-table-size') {
    const need = Math.floor(parseNonNeg(input.requiredSeats));
    seatsPerTable = need;
    if (input.shape === 'round') {
      requiredDiameterCm = calculateRequiredRoundDiameter(need, space);
      shapeInfo.diameterCm = requiredDiameterCm;
      shapeInfo.circumferenceCm =
        calculateRoundTableCircumference(requiredDiameterCm);
    } else {
      const sides = resolveSides(input);
      const longSides = (sides.longSides === 0 ? 1 : sides.longSides) as 1 | 2;
      requiredLengthCm = calculateRequiredRectangularLength({
        requiredSeats: need,
        spacePerPersonCm: space,
        accessibleLongSides: longSides,
        seatsPerEnd: parseNonNeg(input.seatsPerEnd),
        accessibleEnds: sides.ends,
      });
      shapeInfo.lengthCm = requiredLengthCm;
    }
    totalSeats = need;
  } else {
    // mixed
    seatsPerTable = 0;
    tablesNeeded = mixedAgg.totalTables;
    totalSeats = mixedAgg.totalSeats;
    emptySeats = calculateUnusedSeats(totalSeats, guests);
    occupancyPercent = calculateOccupancyPercentage(guests, totalSeats);
    additionalSeatsNeeded = Math.max(0, guests - totalSeats);
    additionalTables = 0;
  }

  let rental: HowManyTablesBreakdown['rental'] = null;
  if (input.showRental) {
    const tables =
      parseNonNeg(input.rentalTables) > 0
        ? Math.floor(parseNonNeg(input.rentalTables))
        : tablesNeeded > 0
          ? tablesNeeded
          : mixedAgg.totalTables;
    const chairs =
      parseNonNeg(input.rentalChairs) > 0
        ? Math.floor(parseNonNeg(input.rentalChairs))
        : Math.max(guests, totalSeats);
    const tableCost = calculateTableRentalCost(
      tables,
      parseNonNeg(input.costPerTable)
    );
    const chairCost = calculateChairRentalCost(
      chairs,
      parseNonNeg(input.costPerChair)
    );
    const totals = calculateEventRentalTotal({
      tableCost,
      chairCost,
      setupFee: parseNonNeg(input.setupFee),
      deliveryFee: parseNonNeg(input.deliveryFee),
      discountType: input.rentalDiscountType,
      discountValue: parseNonNeg(input.rentalDiscountValue),
      taxPercent: parseNonNeg(input.rentalTaxPercent),
    });
    rental = {
      tableCost,
      chairCost,
      fees: totals.fees,
      discount: totals.discount,
      tax: totals.tax,
      total: totals.total,
      costPerGuest:
        guests > 0 ? roundMoney(totals.total / guests) : null,
    };
  }

  let venue: HowManyTablesBreakdown['venue'] = null;
  if (input.showVenue) {
    const clearanceCm = convertToCm(
      parseNonNeg(input.clearance),
      input.clearanceUnit
    );
    let footprint = 0;
    if (input.shape === 'round' && shapeInfo.diameterCm != null) {
      footprint = calculateRoundTableFootprint(
        shapeInfo.diameterCm,
        clearanceCm
      );
    } else if (
      shapeInfo.lengthCm != null &&
      shapeInfo.widthCm != null
    ) {
      footprint = calculateRectangularTableFootprint(
        shapeInfo.lengthCm,
        shapeInfo.widthCm,
        clearanceCm
      );
    }
    const tableCount =
      input.mode === 'mixed-tables'
        ? mixedAgg.totalTables
        : Math.max(1, tablesNeeded || 1);
    const totalFootprint = footprint * tableCount;
    let venueAreaCm2 = 0;
    if (input.venueArea.trim() !== '') {
      const area = parseNonNeg(input.venueArea);
      venueAreaCm2 =
        input.venueAreaUnit === 'sqm'
          ? area * 10000
          : area * (CM_PER_FT * CM_PER_FT); // sq ft → cm²
    }
    venue = {
      footprintPerTableCm2: footprint,
      totalFootprintCm2: totalFootprint,
      venueAreaCm2,
      surplusCm2: venueAreaCm2 > 0 ? venueAreaCm2 - totalFootprint : 0,
    };
  }

  const svgSeatCount = Math.min(
    MAX_SVG_SEATS,
    Math.max(
      0,
      input.mode === 'required-table-size'
        ? Math.floor(parseNonNeg(input.requiredSeats))
        : seatsPerTable ||
            (input.mode === 'mixed-tables'
              ? Math.min(
                  MAX_SVG_SEATS,
                  mixed[0]?.seats ?? 0
                )
              : 0)
    )
  );

  const breakdown: HowManyTablesBreakdown = {
    seatsPerTable,
    seatsPerLongSide: shapeInfo.seatsPerLongSide,
    longSideSeats: shapeInfo.longSideSeats,
    endSeats: shapeInfo.endSeats,
    circumferenceCm: shapeInfo.circumferenceCm,
    lengthCm: shapeInfo.lengthCm,
    widthCm: shapeInfo.widthCm,
    diameterCm: shapeInfo.diameterCm,
    spacePerPersonCm: space,
    guests,
    tablesNeeded,
    totalSeats,
    emptySeats,
    occupancyPercent,
    availableTables,
    additionalTables,
    additionalSeatsNeeded,
    requiredLengthCm,
    requiredDiameterCm,
    mixedGroups: mixed,
    mixedTotalTables: mixedAgg.totalTables,
    mixedTotalSeats: mixedAgg.totalSeats,
    rental,
    venue,
    svgSeatCount,
  };

  const formulaSteps: string[] = [];
  const warnings: string[] = [];

  if (input.mode === 'seating-capacity' || input.mode === 'tables-needed') {
    if (input.shape === 'rectangular') {
      formulaSteps.push(
        `Seats/long side = ⌊${roundCm(shapeInfo.lengthCm ?? 0)} / ${roundCm(space)}⌋ = ${shapeInfo.seatsPerLongSide}`
      );
      formulaSteps.push(
        `Long-side seats = ${shapeInfo.seatsPerLongSide} × sides = ${shapeInfo.longSideSeats}; ends = ${shapeInfo.endSeats}`
      );
      formulaSteps.push(`Capacity / table = ${seatsPerTable}`);
    } else {
      formulaSteps.push(
        `C = π × D ≈ ${roundCm(shapeInfo.circumferenceCm ?? 0)} cm`
      );
      formulaSteps.push(
        `Seats = ⌊C / space⌋ = ⌊${roundCm(shapeInfo.circumferenceCm ?? 0)} / ${roundCm(space)}⌋ = ${seatsPerTable}`
      );
    }
  }

  if (input.mode === 'tables-needed') {
    formulaSteps.push(
      `Tables = ⌈${guests} / ${seatsPerTable}⌉ = ${tablesNeeded}`
    );
    formulaSteps.push(
      `Total seats = ${tablesNeeded} × ${seatsPerTable} = ${totalSeats}; unused = ${emptySeats}`
    );
  }

  if (input.mode === 'required-table-size') {
    if (input.shape === 'round') {
      formulaSteps.push(
        `D = (seats × space) / π ≈ ${roundCm(requiredDiameterCm ?? 0)} cm`
      );
    } else {
      formulaSteps.push(
        `Min length ≈ ${roundCm(requiredLengthCm ?? 0)} cm (planning estimate)`
      );
    }
  }

  if (input.mode === 'mixed-tables') {
    formulaSteps.push(
      `Mixed capacity = ${mixedAgg.totalSeats} seats across ${mixedAgg.totalTables} tables`
    );
  }

  warnings.push(
    'Space-per-person values are planning assumptions, not universal ergonomic standards.'
  );
  if (input.shape === 'round') {
    warnings.push(
      'Round seating is a geometric estimate; chairs, legs, and place settings may reduce practical capacity.'
    );
  }
  if (venue) {
    warnings.push(
      'Footprint sums are preliminary area estimates only—they do not prove a safe or compliant venue layout.'
    );
  }

  let explanation = '';
  if (input.mode === 'seating-capacity') {
    explanation = `${SHAPE_LABELS[input.shape]} table seats about ${seatsPerTable} people at ${roundCm(space)} cm/person.`;
  } else if (input.mode === 'tables-needed') {
    explanation = `${tablesNeeded} ${SHAPE_LABELS[input.shape].toLowerCase()} tables for ${guests} guests (${seatsPerTable}/table → ${totalSeats} seats, ${emptySeats} unused).`;
  } else if (input.mode === 'required-table-size') {
    explanation =
      input.shape === 'round'
        ? `For ${parseNonNeg(input.requiredSeats)} seats, estimated diameter ≈ ${roundCm(requiredDiameterCm ?? 0)} cm.`
        : `For ${parseNonNeg(input.requiredSeats)} seats, estimated length ≈ ${roundCm(requiredLengthCm ?? 0)} cm.`;
  } else {
    explanation = `Mixed plan: ${mixedAgg.totalTables} tables · ${mixedAgg.totalSeats} seats` +
      (guests > 0
        ? ` · ${additionalSeatsNeeded > 0 ? `${additionalSeatsNeeded} more seats needed` : 'guest demand covered'}`
        : '');
  }

  return {
    mode: input.mode,
    shape: input.shape,
    currency: input.currency,
    breakdown,
    explanation,
    warnings,
    formulaSteps: [
      `${MODE_LABELS[input.mode]} · ${SHAPE_LABELS[input.shape]}`,
      ...formulaSteps,
    ],
  };
}

export type { TableShape };
