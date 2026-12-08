/**
 * Omni Livestock Fence Cost Calculator (metric UI).
 * Height enters *12 wire/staple formulas as feet (Omni SI→ft); length/spacing stay metres.
 * https://www.omnicalculator.com/biology/livestock-fence
 */

import type {
  FenceType,
  LivestockFenceCostResult,
  LivestockFenceLineItem,
  PostMaterial,
  SpacingInches,
} from './types';

export const SOURCE_NOTE =
  'Omni livestock fence: posts = floor(L/S)+1; rolls = ceil(L/roll); staples use height in feet × 12 / spacing.';

export const DISCLAIMER =
  'Educational material/labor estimate only — not a contractor bid. Prices in PKR as entered; no FX.';

const M_PER_FT = 0.3048;

/** Omni fence-type “Required 8-in” wood end/brace posts. */
export function wood8RequiredForType(fenceType: FenceType): number {
  switch (fenceType) {
    case 'woven':
    case 'barbed':
      return 4;
    case 'ht':
    case 'htElectric':
      return 6;
    default:
      return 0;
  }
}

function flags(fenceType: FenceType): {
  m1: number;
  m2: number;
  m3: number;
  m4: number;
  m5: number;
  m6: number;
} {
  switch (fenceType) {
    case 'woven':
      return { m1: 1, m2: 0, m3: 0, m4: 0, m5: 0, m6: 0 };
    case 'barbed':
      return { m1: 0, m2: 1, m3: 0, m4: 0, m5: 0, m6: 0 };
    case 'ht':
      return { m1: 0, m2: 0, m3: 1, m4: 0, m5: 0, m6: 0 };
    case 'htElectric':
      return { m1: 0, m2: 0, m3: 0, m4: 1, m5: 0, m6: 0 };
    case 'polywire':
      return { m1: 0, m2: 0, m3: 0, m4: 0, m5: 1, m6: 0 };
    case 'custom':
      return { m1: 0, m2: 0, m3: 0, m4: 0, m5: 0, m6: 1 };
  }
}

function materialFlags(material: PostMaterial): { p1: number; p2: number } {
  return material === 'wood' ? { p1: 1, p2: 0 } : { p1: 0, p2: 1 };
}

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

function money(qty: number, unit: number | null): number | null {
  if (unit === null) return null;
  return round(qty * unit, 2);
}

function addItem(
  items: LivestockFenceLineItem[],
  label: string,
  quantity: number,
  unitPrice: number | null,
): number {
  const total = money(quantity, unitPrice);
  items.push({ label, quantity, unitPrice, total });
  return total ?? 0;
}

export function calculateLivestockFenceCost(input: {
  fenceType: FenceType;
  lengthM: number;
  heightM: number;
  postSpacingM: number;
  material: PostMaterial;
  wovenRollLengthM: number;
  wovenUnitPrice: number | null;
  wood8UnitPrice: number | null;
  linePostUnitPrice: number | null;
  stapleSpacingIn: SpacingInches;
  stapleUnitPrice: number | null;
  installAdditionalBarbed: boolean;
  additionalBarbedRuns: number;
  barbedRollLengthM: number;
  barbedUnitPrice: number | null;
  barbedSpacingIn: SpacingInches;
  htSpacingIn: SpacingInches;
  htUnitPrice: number | null;
  springsUnitPrice: number | null;
  strainerUnitPrice: number | null;
  polywireSpacingIn: SpacingInches;
  polywireUnitPrice: number | null;
  fiberglassUnitPrice: number | null;
  energizerUnitPrice: number | null;
  rodsRequired: number;
  rodsUnitPrice: number | null;
  switchUnitPrice: number | null;
  includeLabor: boolean;
  laborHours: number;
  laborHourlyRate: number | null;
  useStays: boolean;
  staysSpacingCm: number;
  staysUnitPrice: number | null;
  useHingeJoint: boolean;
  hingeJointRollLengthM: number;
  hingeJointUnitPrice: number | null;
  addConcrete: boolean;
  concreteUnitPrice: number | null;
}): LivestockFenceCostResult {
  const {
    fenceType,
    lengthM,
    heightM,
    postSpacingM,
    material,
    wovenRollLengthM,
    stapleSpacingIn,
    barbedSpacingIn,
    htSpacingIn,
    polywireSpacingIn,
  } = input;

  if (!(lengthM > 0) || !Number.isFinite(lengthM)) {
    throw new Error('Fence length must be a positive number of metres.');
  }
  if (!(heightM > 0) || !Number.isFinite(heightM)) {
    throw new Error('Fence height must be a positive number of metres.');
  }
  if (!(postSpacingM > 0) || !Number.isFinite(postSpacingM)) {
    throw new Error('Post spacing must be a positive number of metres.');
  }

  const { m1, m2, m3, m4, m5, m6 } = flags(fenceType);
  const { p1, p2 } = materialFlags(material);
  const heightFt = heightM / M_PER_FT;
  const totalSlots = Math.floor(lengthM / postSpacingM) + 1;

  const wood8Posts =
    material === 'wood' &&
    (fenceType === 'woven' ||
      fenceType === 'barbed' ||
      fenceType === 'ht' ||
      fenceType === 'htElectric')
      ? wood8RequiredForType(fenceType)
      : 0;

  // Omni fencePostsNeeded (line / steel posts shown in “4-inch / steel posts”)
  const linePosts = Math.round(
    (1 - m6) *
      (p1 *
        ((totalSlots - wood8Posts) * (1 - m5) + m5 * 2) +
        p2 * (totalSlots * (1 - m5) + m5 * 2)) +
      m6 * totalSlots,
  );

  const fiberglassPosts =
    fenceType === 'polywire' ? Math.floor(lengthM / postSpacingM) - 1 : 0;

  const wovenRolls =
    fenceType === 'woven' || fenceType === 'custom'
      ? Math.ceil(lengthM / wovenRollLengthM)
      : 0;

  const barbedRuns = Math.floor((heightFt * 12) / barbedSpacingIn);
  const barbedRolls =
    fenceType === 'barbed'
      ? Math.ceil((lengthM * barbedRuns) / input.barbedRollLengthM)
      : 0;

  const additionalBarbedRolls =
    (fenceType === 'woven' || fenceType === 'custom') &&
    input.installAdditionalBarbed
      ? Math.ceil(
          (input.additionalBarbedRuns * lengthM) / input.barbedRollLengthM,
        )
      : 0;

  const htRuns = Math.floor((heightFt * 12) / htSpacingIn) + 1;
  const htWireLengthM =
    fenceType === 'ht' || fenceType === 'htElectric' ? htRuns * lengthM : 0;

  const polyRuns = Math.floor((heightFt * 12) / polywireSpacingIn) + 1;
  const polywireLengthM = fenceType === 'polywire' ? lengthM * polyRuns : 0;

  const staplesOrClips = Math.round(
    m1 * (totalSlots * (Math.floor((heightFt * 12) / stapleSpacingIn) + 1)) +
      m2 * (totalSlots * Math.floor((heightFt * 12) / barbedSpacingIn)) +
      m3 * (totalSlots * (Math.floor((heightFt * 12) / htSpacingIn) + 1)) +
      m4 * (totalSlots * (Math.floor((heightFt * 12) / htSpacingIn) + 1)) +
      m5 * (2 * (Math.floor((heightFt * 12) / polywireSpacingIn) + 1)) +
      m6 * (totalSlots * (Math.floor((heightFt * 12) / stapleSpacingIn) + 1)),
  );

  const springs =
    fenceType === 'ht' || fenceType === 'htElectric' ? htRuns : 0;
  const strainers =
    fenceType === 'ht' || fenceType === 'htElectric' || fenceType === 'custom'
      ? fenceType === 'custom'
        ? Math.floor((heightFt * 12) / htSpacingIn) + 1
        : htRuns
      : 0;

  const stays =
    fenceType === 'custom' && input.useStays
      ? Math.ceil(postSpacingM / (input.staysSpacingCm / 100))
      : 0;

  const hingeJointRolls =
    fenceType === 'custom' && input.useHingeJoint
      ? Math.ceil(lengthM / input.hingeJointRollLengthM)
      : 0;

  const energizers =
    fenceType === 'htElectric' || fenceType === 'polywire' ? 1 : 0;
  const groundingRods =
    fenceType === 'htElectric' || fenceType === 'polywire'
      ? input.rodsRequired
      : 0;
  const switches =
    fenceType === 'htElectric' || fenceType === 'polywire' ? 1 : 0;

  const items: LivestockFenceLineItem[] = [];
  let total = 0;

  if (wood8Posts > 0) {
    total += addItem(
      items,
      '8″ wood end posts',
      wood8Posts,
      input.wood8UnitPrice,
    );
  }
  if (linePosts > 0 && fenceType !== 'polywire') {
    total += addItem(
      items,
      material === 'wood' ? '4″ wood line posts' : 'Steel posts',
      linePosts,
      input.linePostUnitPrice,
    );
  }
  if (fenceType === 'polywire') {
    // steel/wood brace posts (Omni fencePostsNeeded with m5) + fiberglass
    if (linePosts > 0) {
      total += addItem(
        items,
        material === 'wood' ? 'Wood brace posts' : 'Steel brace posts',
        linePosts,
        input.linePostUnitPrice,
      );
    }
    if (fiberglassPosts > 0) {
      total += addItem(
        items,
        'Fiberglass posts',
        fiberglassPosts,
        input.fiberglassUnitPrice,
      );
    }
  }

  if (wovenRolls > 0) {
    total += addItem(
      items,
      'Woven wire rolls',
      wovenRolls,
      input.wovenUnitPrice,
    );
  }
  if (barbedRolls > 0) {
    total += addItem(
      items,
      'Barbed wire rolls',
      barbedRolls,
      input.barbedUnitPrice,
    );
  }
  if (additionalBarbedRolls > 0) {
    total += addItem(
      items,
      'Additional barbed wire rolls',
      additionalBarbedRolls,
      input.barbedUnitPrice,
    );
  }
  if (htWireLengthM > 0) {
    total += addItem(
      items,
      'High-tensile wire (m)',
      round(htWireLengthM, 2),
      input.htUnitPrice,
    );
  }
  if (polywireLengthM > 0) {
    total += addItem(
      items,
      'Polywire (m)',
      round(polywireLengthM, 2),
      input.polywireUnitPrice,
    );
  }
  if (staplesOrClips > 0) {
    total += addItem(
      items,
      fenceType === 'polywire' ? 'Clips / fasteners' : 'Staples / clips',
      staplesOrClips,
      input.stapleUnitPrice,
    );
  }
  if (springs > 0) {
    total += addItem(items, 'Springs', springs, input.springsUnitPrice);
  }
  if (strainers > 0 && (fenceType === 'ht' || fenceType === 'htElectric')) {
    total += addItem(items, 'Strainers', strainers, input.strainerUnitPrice);
  }
  if (fenceType === 'custom' && strainers > 0) {
    total += addItem(items, 'Strainers', strainers, input.strainerUnitPrice);
  }
  if (stays > 0) {
    total += addItem(items, 'Fence stays', stays, input.staysUnitPrice);
  }
  if (hingeJointRolls > 0) {
    total += addItem(
      items,
      'Hinge-joint rolls',
      hingeJointRolls,
      input.hingeJointUnitPrice,
    );
  }
  if (energizers > 0) {
    total += addItem(items, 'Energizer', energizers, input.energizerUnitPrice);
  }
  if (groundingRods > 0) {
    total += addItem(
      items,
      'Grounding rods',
      groundingRods,
      input.rodsUnitPrice,
    );
  }
  if (switches > 0) {
    total += addItem(items, 'Cutoff switch', switches, input.switchUnitPrice);
  }
  if (fenceType === 'custom' && input.addConcrete) {
    // Omni exposes concreteRequired as user/dependent — treat as 1 m³ unit qty when enabled
    total += addItem(items, 'Concrete footing', 1, input.concreteUnitPrice);
  }

  if (input.includeLabor) {
    const labor =
      input.laborHourlyRate === null
        ? null
        : round(input.laborHours * input.laborHourlyRate, 2);
    items.push({
      label: 'Labor',
      quantity: input.laborHours,
      unitPrice: input.laborHourlyRate,
      total: labor,
    });
    total += labor ?? 0;
  }

  total = round(total, 2);
  const costPerMeter = round(total / lengthM, 2);

  return {
    wood8Posts,
    linePosts,
    fiberglassPosts,
    wovenRolls,
    barbedRolls,
    additionalBarbedRolls,
    htWireLengthM: round(htWireLengthM, 2),
    polywireLengthM: round(polywireLengthM, 2),
    staplesOrClips,
    springs,
    strainers,
    stays,
    hingeJointRolls,
    energizers,
    groundingRods,
    switches,
    lineItems: items,
    totalCost: total,
    costPerMeter,
    interpretation: `Materials/labor total ${total.toFixed(2)} PKR (${costPerMeter.toFixed(2)} PKR/m).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
