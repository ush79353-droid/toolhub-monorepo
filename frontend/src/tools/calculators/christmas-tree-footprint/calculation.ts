import {
  BOOK_SIZES,
  END_OF_LIFE_FACTOR,
  ENGINE_CO2,
  NATURAL_SIZES,
  SHIP_DISTANCES,
  TREE_PROD_AREA_KG_PER_HA_DAY,
  type AltTreeType,
  type BoughtTreeType,
  type BuildTreeType,
  type ChristmasTreeFootprintInput,
  type ChristmasTreeFootprintResult,
  type DriveMode,
  type EndOfLife,
  type EngineKind,
  type EngineYearKey,
  type EquivalencyLine,
  type PlasticSource,
  type ShipLocation,
  type TreeSizeKey,
} from './types';

/**
 * Omni Zero Waste Christmas Tree (ecology/zero-waste-christmas-tree).
 * Natural raw CO₂ from canopy growth model; lifecycle via get_CO2_natural /
 * get_CO2_plastic. DIY alternatives (book/can/…) count as 0 kg when materials
 * are already owned. Width presets are Omni “Area” column values in feet.
 * https://www.omnicalculator.com/ecology/zero-waste-christmas-tree
 */

export const SOURCE_NOTE =
  'Omni Zero Waste Christmas Tree lifecycle model (natural growth CO₂, vehicle g/km by year, landfill CH₄ factor, plastic PVC factors).';

export const DISCLAIMER =
  'Educational LCA-style estimate with Omni’s published factors and system boundary — not a certified product footprint.';

export const SYSTEM_BOUNDARY =
  'Boundary: tree production (or PVC manufacture + freight), shop pickup trips, and end-of-life. Decorations and indoor electricity are excluded.';

const IN_TO_M = 0.0254;
const FT_TO_M = 0.3048;
const HA_TO_M2 = 10_000;

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

function parseNonNeg(raw: string, label: string): number {
  const t = raw.trim();
  if (!t) throw new Error(`Enter ${label}.`);
  const n = Number(t);
  if (!Number.isFinite(n) || n < 0) {
    throw new Error(`${label} must be zero or greater.`);
  }
  return n;
}

function parsePositive(raw: string, label: string): number {
  const n = parseNonNeg(raw, label);
  if (n <= 0) throw new Error(`${label} must be greater than zero.`);
  return n;
}

export function naturalRawCo2Kg(heightM: number, widthM: number): number {
  const yearGrowth = heightM / 9;
  const prodPerM2 = TREE_PROD_AREA_KG_PER_HA_DAY / HA_TO_M2;
  return (heightM * (365.25 * prodPerM2 * (widthM * 1.5) ** 2)) / yearGrowth;
}

export function getCo2Natural(opts: {
  drive: 0 | 1;
  distanceKm: number;
  co2GPerKm: number;
  recycle: number;
  treeDistanceKm: number;
  rawCo2Kg: number;
  landfillDistKm: number;
}): number {
  const {
    drive,
    distanceKm,
    co2GPerKm,
    recycle,
    treeDistanceKm,
    rawCo2Kg,
    landfillDistKm,
  } = opts;
  const farm =
    0.032 * (rawCo2Kg / 1000) * treeDistanceKm + rawCo2Kg * recycle;
  const trip = drive === 1 ? (2 * distanceKm * co2GPerKm) / 1000 : 0;
  const landfillExtra =
    recycle === 2.35 || recycle === 0.35
      ? (rawCo2Kg / 907.185) * landfillDistKm
      : 0;
  return round(trip + farm + landfillExtra, 3);
}

export function getCo2Plastic(opts: {
  drive: 0 | 1;
  distanceKm: number;
  co2GPerKm: number;
  plasticWeightKg: number;
  landfillDistKm: number;
  nextYear: 0 | 1;
  plasticLocal: boolean;
  oceanKm: number;
  trainKm: number;
}): number {
  const {
    drive,
    distanceKm,
    co2GPerKm,
    plasticWeightKg,
    landfillDistKm,
    nextYear,
    plasticLocal,
    oceanKm,
    trainKm,
  } = opts;
  const trip = drive === 1 ? (2 * distanceKm * co2GPerKm) / 1000 : 0;
  const make = plasticWeightKg * 2.08596;
  const eol =
    nextYear * plasticWeightKg * 0.411019 +
    nextYear * (plasticWeightKg / 907.185) * landfillDistKm;
  const freight = plasticLocal
    ? 0
    : 4.3 * (plasticWeightKg / 100_000) * oceanKm +
      22 * (plasticWeightKg / 100_000) * trainKm;
  return round(trip + make + eol + freight, 3);
}

function engineGPerKm(type: EngineKind, year: EngineYearKey): number {
  const row = ENGINE_CO2[year];
  return type === 'petrol' ? row.petrol : row.diesel;
}

function resolveNaturalDims(
  size: TreeSizeKey,
  customHeightM: string,
  customWidthM: string,
): { heightM: number; widthM: number; plasticKg: number } {
  if (size === 'custom') {
    return {
      heightM: parsePositive(customHeightM, 'tree height'),
      widthM: parsePositive(customWidthM, 'tree width'),
      plasticKg: 0,
    };
  }
  const p = NATURAL_SIZES[size];
  return {
    heightM: p.heightIn * IN_TO_M,
    widthM: p.widthFt * FT_TO_M,
    plasticKg: p.plasticKg,
  };
}

function resolvePlasticKg(
  size: TreeSizeKey,
  customPlasticKg: string,
  presetKg: number,
): number {
  if (size === 'custom') {
    return parsePositive(customPlasticKg, 'plastic tree weight');
  }
  return presetKg;
}

function shipKm(
  source: PlasticSource,
  location: ShipLocation,
  customOceanKm: string,
  customTrainKm: string,
): { oceanKm: number; trainKm: number } {
  if (source === 'local') return { oceanKm: 0, trainKm: 0 };
  if (location === 'custom') {
    return {
      oceanKm: parseNonNeg(customOceanKm, 'ocean distance'),
      trainKm: parseNonNeg(customTrainKm, 'train distance'),
    };
  }
  return SHIP_DISTANCES[location];
}

function footprintBought(opts: {
  treeType: BoughtTreeType;
  treeSize: TreeSizeKey;
  customHeightM: string;
  customWidthM: string;
  customPlasticKg: string;
  treeDistanceKm: string;
  drive: DriveMode;
  pickupDistanceKm: string;
  engineType: EngineKind;
  engineYear: EngineYearKey;
  endOfLife: EndOfLife;
  landfillDistanceKm: string;
  plasticSource: PlasticSource;
  shipLocation: ShipLocation;
  customOceanKm: string;
  customTrainKm: string;
  reuseNextYear: boolean;
}): number {
  const driveFlag: 0 | 1 = opts.drive === 'drive' ? 1 : 0;
  const co2 = engineGPerKm(opts.engineType, opts.engineYear);
  const recycle = END_OF_LIFE_FACTOR[opts.endOfLife];
  const treeDistanceKm = parseNonNeg(opts.treeDistanceKm, 'source distance');
  const pickupKm = parseNonNeg(opts.pickupDistanceKm, 'pickup distance');
  const landfillKm = parseNonNeg(
    opts.landfillDistanceKm,
    'end-of-life distance',
  );

  if (opts.treeType === 'natural') {
    const dims = resolveNaturalDims(
      opts.treeSize,
      opts.customHeightM,
      opts.customWidthM,
    );
    const raw = naturalRawCo2Kg(dims.heightM, dims.widthM);
    return getCo2Natural({
      drive: driveFlag,
      distanceKm: pickupKm,
      co2GPerKm: co2,
      recycle,
      treeDistanceKm,
      rawCo2Kg: raw,
      landfillDistKm: landfillKm,
    });
  }

  const dims = resolveNaturalDims(
    opts.treeSize,
    opts.customHeightM,
    opts.customWidthM,
  );
  const plasticKg = resolvePlasticKg(
    opts.treeSize,
    opts.customPlasticKg,
    dims.plasticKg,
  );
  const ship = shipKm(
    opts.plasticSource,
    opts.shipLocation,
    opts.customOceanKm,
    opts.customTrainKm,
  );
  return getCo2Plastic({
    drive: driveFlag,
    distanceKm: pickupKm,
    co2GPerKm: co2,
    plasticWeightKg: plasticKg,
    landfillDistKm: landfillKm,
    nextYear: opts.reuseNextYear ? 0 : 1,
    plasticLocal: opts.plasticSource === 'local',
    oceanKm: ship.oceanKm,
    trainKm: ship.trainKm,
  });
}

function diyDims(
  size: TreeSizeKey,
  customHeightM: string,
  customWidthM: string,
): { heightM: number; widthM: number } {
  if (size === 'custom') {
    return {
      heightM: parsePositive(customHeightM, 'DIY tree height'),
      widthM: parsePositive(customWidthM, 'DIY tree width'),
    };
  }
  return BOOK_SIZES[size];
}

/** Omni book-tree count (hardback thickness 0.10795 m default). */
export function bookTreeCount(
  heightM: number,
  widthM: number,
  hardbackM: number,
): number {
  const bookbase = Math.max(
    Math.round((Math.PI * (widthM / 2 - hardbackM)) / 0.2032),
    1,
  );
  return Math.ceil((heightM / 0.025) * (bookbase / 2));
}

function isDiy(type: AltTreeType | BuildTreeType): boolean {
  return (
    type === 'book' ||
    type === 'can' ||
    type === 'floating' ||
    type === 'cardboard' ||
    type === 'succulent'
  );
}

function differenceNote(original: number, alt: number, saved: number): string {
  if (saved < 0) {
    return 'Bah humbug — this option looks higher-carbon than your current tree. Try a greener alternative.';
  }
  if (saved === 0) {
    return 'Your new tree produces about the same CO₂e — did anything change?';
  }
  if (Math.abs(saved - original) < 1e-9) {
    return 'Wow — with materials you already own, this DIY tree is treated as carbon-neutral in this model.';
  }
  if (saved < original * 0.2) {
    return 'Ho ho ho — a small cut still helps. Every kilogram counts.';
  }
  if (saved > original * 0.8) {
    return `Santa’s elves approve — you cut about ${round(saved, 2)} kg CO₂e.`;
  }
  return 'You’re doing your bit — this change is meaningful in this simplified lifecycle model.';
}

function equivalencies(savedKg: number): EquivalencyLine[] {
  if (savedKg <= 0) return [];
  const lines: EquivalencyLine[] = [
    { label: 'phones charged', value: Math.ceil(128 * savedKg) },
    { label: 'kg of food waste', value: round(0.52 * savedKg, 2) },
    { label: 'gallons of gasoline', value: round(0.113 * savedKg, 2) },
    { label: 'kg waste to landfill', value: round(0.316 * savedKg, 2) },
    { label: 'miles driven (avg car)', value: round(2.4 * savedKg, 0) },
  ];
  return lines.filter((l) => l.value > 0);
}

export function calculateChristmasTreeFootprint(
  input: ChristmasTreeFootprintInput,
): ChristmasTreeFootprintResult {
  let currentKg = 0;
  let alternativeKg = 0;
  let bookCount: number | null = null;

  if (input.desire === 'buy') {
    currentKg = footprintBought({
      treeType: input.treeType,
      treeSize: input.treeSize,
      customHeightM: input.customHeightM,
      customWidthM: input.customWidthM,
      customPlasticKg: input.customPlasticKg,
      treeDistanceKm: input.treeDistanceKm,
      drive: input.drive,
      pickupDistanceKm: input.pickupDistanceKm,
      engineType: input.engineType,
      engineYear: input.engineYear,
      endOfLife: input.endOfLife,
      landfillDistanceKm: input.landfillDistanceKm,
      plasticSource: input.plasticSource,
      shipLocation: input.shipLocation,
      customOceanKm: input.customOceanKm,
      customTrainKm: input.customTrainKm,
      reuseNextYear: input.reuseNextYear,
    });

    if (isDiy(input.altType)) {
      alternativeKg = 0;
      if (input.altType === 'book') {
        const dims = diyDims(
          input.diySize,
          input.diyCustomHeightM,
          input.diyCustomWidthM,
        );
        const hardback = input.hardbacksWide ? 0.1524 : 0.10795;
        bookCount = bookTreeCount(dims.heightM, dims.widthM, hardback);
      }
    } else {
      alternativeKg = footprintBought({
        treeType: input.altType as BoughtTreeType,
        treeSize: input.altTreeSize,
        customHeightM: input.altCustomHeightM,
        customWidthM: input.altCustomWidthM,
        customPlasticKg: input.altCustomPlasticKg,
        treeDistanceKm: input.altTreeDistanceKm,
        drive: input.altDrive,
        pickupDistanceKm: input.altPickupDistanceKm,
        engineType: input.altEngineType,
        engineYear: input.altEngineYear,
        endOfLife: input.altEndOfLife,
        landfillDistanceKm: input.altLandfillDistanceKm,
        plasticSource: input.altPlasticSource,
        shipLocation: input.altShipLocation,
        customOceanKm: input.altCustomOceanKm,
        customTrainKm: input.altCustomTrainKm,
        reuseNextYear: input.altReuseNextYear,
      });
    }
  } else {
    currentKg = 0;
    alternativeKg = 0;
    if (input.buildType === 'book') {
      const dims = diyDims(
        input.diySize,
        input.diyCustomHeightM,
        input.diyCustomWidthM,
      );
      const hardback = input.hardbacksWide ? 0.1524 : 0.10795;
      bookCount = bookTreeCount(dims.heightM, dims.widthM, hardback);
    }
  }

  const savedKg = round(currentKg - alternativeKg, 4);
  const note = differenceNote(currentKg, alternativeKg, savedKg);
  const eqs = equivalencies(savedKg);

  const parts: string[] = [];
  if (input.desire === 'buy') {
    parts.push(
      `Current tree ≈ ${round(currentKg, 2)} kg CO₂e (cradle-to-grave estimate).`,
    );
    if (isDiy(input.altType)) {
      parts.push(
        `DIY ${input.altType} tree is modeled as 0 kg when you reuse what you already own.`,
      );
    } else {
      parts.push(`Alternative ≈ ${round(alternativeKg, 2)} kg CO₂e.`);
    }
    if (bookCount != null) {
      parts.push(`About ${bookCount} books for the book-tree geometry.`);
    }
    if (savedKg > 0) {
      parts.push(`Saved ≈ ${round(savedKg, 2)} kg CO₂e vs your current tree.`);
    }
  } else {
    parts.push(
      `Build mode: ${input.buildType} tree from owned materials (0 kg CO₂e in this model).`,
    );
    if (bookCount != null) {
      parts.push(`You’ll need about ${bookCount} books.`);
    }
  }

  return {
    currentKg: round(currentKg, 3),
    alternativeKg: round(alternativeKg, 3),
    savedKg,
    bookCount,
    differenceNote: note,
    equivalencies: eqs,
    interpretation: parts.join(' '),
    disclaimer: DISCLAIMER,
    systemBoundary: SYSTEM_BOUNDARY,
  };
}
