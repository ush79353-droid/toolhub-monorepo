import {
  CANDY_SIZE_PRESETS,
  DISCLAIMER,
  LENGTH_UNITS,
  MODEL_NOTE,
  VOLUME_UNITS,
  type CandySizePreset,
  type CandyType,
  type ContainerShape,
  type ContainerType,
  type Decoration,
  type LengthUnit,
  type NeedResult,
  type TrickOrTreatResult,
  type VolumeUnit,
  type WeatherStyle,
  type CalcMode,
  type ContainerResult,
} from './types';

export function toCm(value: number, unit: LengthUnit): number {
  return value * LENGTH_UNITS.find((u) => u.value === unit)!.toCm;
}

export function toCm3(value: number, unit: VolumeUnit): number {
  return value * VOLUME_UNITS.find((u) => u.value === unit)!.toCm3;
}

export function calculateCandyRequirement(
  visitors: number,
  piecesPerChild: number
): number {
  return visitors * piecesPerChild;
}

export function calculateReserveCandy(
  basePieces: number,
  reservePercent: number
): number {
  return (basePieces * reservePercent) / 100;
}

export function calculateFinalCandyQuantity(
  basePieces: number,
  reservePercent: number
): { reservePieces: number; finalPieces: number } {
  const reservePieces = calculateReserveCandy(basePieces, reservePercent);
  const finalPieces = Math.ceil(basePieces + reservePieces);
  return { reservePieces, finalPieces };
}

export function calculateRequiredPacks(
  finalPieces: number,
  piecesPerPack: number
): number {
  if (piecesPerPack <= 0) throw new Error('Pieces per pack must be > 0.');
  return Math.ceil(finalPieces / piecesPerPack);
}

export function calculatePurchasedCandy(
  packs: number,
  piecesPerPack: number
): number {
  return packs * piecesPerPack;
}

export function calculateRemainingCandy(
  purchased: number,
  finalPieces: number
): number {
  return purchased - finalPieces;
}

export function calculateCandyBudget(
  visitors: number,
  budgetPerChild: number
): number {
  return visitors * budgetPerChild;
}

export function calculateCostPerChild(
  totalCost: number,
  visitors: number
): number | null {
  if (visitors <= 0) return null;
  return totalCost / visitors;
}

export function calculateRectangularContainerVolume(
  lengthCm: number,
  widthCm: number,
  heightCm: number
): number {
  return lengthCm * widthCm * heightCm;
}

export function calculateCylindricalContainerVolume(
  radiusCm: number,
  heightCm: number
): number {
  return Math.PI * radiusCm ** 2 * heightCm;
}

export function calculateAverageCandyVolume(
  lengthCm: number,
  widthCm: number,
  heightCm: number
): number {
  return lengthCm * widthCm * heightCm;
}

export function estimateCandyCount(
  containerVolumeCm3: number,
  packingPercent: number,
  candyVolumeCm3: number
): number {
  if (candyVolumeCm3 <= 0) throw new Error('Candy volume must be > 0.');
  const usable = containerVolumeCm3 * (packingPercent / 100);
  return Math.floor(usable / candyVolumeCm3);
}

export function calculateChildrenServed(
  candyCount: number,
  piecesPerChild: number
): { children: number; leftover: number } {
  if (piecesPerChild <= 0) throw new Error('Pieces per child must be > 0.');
  const children = Math.floor(candyCount / piecesPerChild);
  return { children, leftover: candyCount - children * piecesPerChild };
}

export function resolveCandyDimsCm(
  preset: CandySizePreset,
  customL: number,
  customW: number,
  customH: number
): [number, number, number] {
  const row = CANDY_SIZE_PRESETS.find((p) => p.id === preset)!;
  if (row.dimsCm) return row.dimsCm;
  return [customL, customW, customH];
}

export function generateNeedResult(args: {
  visitors: number;
  decoration: Decoration;
  weather: WeatherStyle;
  piecesPerChild: number;
  candyType: CandyType;
  reservePercent: number;
  budgetPerChild: number;
  packPrice: number;
  piecesPerPack: number;
  currency: string;
}): NeedResult {
  const basePieces = calculateCandyRequirement(
    args.visitors,
    args.piecesPerChild
  );
  const { reservePieces, finalPieces } = calculateFinalCandyQuantity(
    basePieces,
    args.reservePercent
  );
  const requiredPacks = calculateRequiredPacks(
    finalPieces,
    args.piecesPerPack
  );
  const purchasedPieces = calculatePurchasedCandy(
    requiredPacks,
    args.piecesPerPack
  );
  const remainingPieces = calculateRemainingCandy(
    purchasedPieces,
    finalPieces
  );
  const estimatedBudgetByChild = calculateCandyBudget(
    args.visitors,
    args.budgetPerChild
  );
  const totalPurchaseCost = requiredPacks * args.packPrice;
  return {
    visitors: args.visitors,
    decoration: args.decoration,
    weather: args.weather,
    piecesPerChild: args.piecesPerChild,
    candyType: args.candyType,
    basePieces,
    reservePieces,
    finalPieces,
    reservePercent: args.reservePercent,
    piecesPerPack: args.piecesPerPack,
    requiredPacks,
    purchasedPieces,
    remainingPieces,
    budgetPerChild: args.budgetPerChild,
    packPrice: args.packPrice,
    currency: args.currency,
    estimatedBudgetByChild,
    totalPurchaseCost,
    costPerVisitor: calculateCostPerChild(totalPurchaseCost, args.visitors),
  };
}

export function generateContainerResult(args: {
  containerType: ContainerType;
  containerShape: ContainerShape;
  volumeCm3: number;
  candyVolumeCm3: number;
  packingPercent: number;
  measuredCount: number | null;
  servePiecesPerChild: number;
}): ContainerResult {
  const estimatedCount = estimateCandyCount(
    args.volumeCm3,
    args.packingPercent,
    args.candyVolumeCm3
  );
  const measuredOverride =
    args.measuredCount != null && Number.isFinite(args.measuredCount);
  const usedCount = measuredOverride
    ? Math.floor(args.measuredCount!)
    : estimatedCount;
  const served = calculateChildrenServed(
    usedCount,
    args.servePiecesPerChild
  );
  return {
    containerType: args.containerType,
    containerShape: args.containerShape,
    volumeCm3: args.volumeCm3,
    candyVolumeCm3: args.candyVolumeCm3,
    packingPercent: args.packingPercent,
    estimatedCount,
    usedCount,
    measuredOverride,
    servePiecesPerChild: args.servePiecesPerChild,
    childrenServed: served.children,
    leftoverPieces: served.leftover,
  };
}

export function generateTrickOrTreatResult(args: {
  mode: CalcMode;
  need: NeedResult | null;
  container: ContainerResult | null;
}): TrickOrTreatResult {
  let summaryText: string;
  if (args.mode === 'need' && args.need) {
    const n = args.need;
    summaryText = [
      `${n.visitors} visitors × ${n.piecesPerChild} pieces = ${n.basePieces} base;`,
      `+${n.reservePercent}% reserve → ${n.finalPieces} pieces;`,
      `${n.requiredPacks} packs (${n.piecesPerPack}/pack) ≈ ${n.currency} ${n.totalPurchaseCost.toFixed(2)};`,
      `${n.remainingPieces} leftover after serving plan.`,
    ].join(' ');
  } else if (args.mode === 'container' && args.container) {
    const c = args.container;
    summaryText = [
      c.measuredOverride
        ? `Measured count ${c.usedCount} pieces (override).`
        : `Estimated ~${c.estimatedCount} pieces in container (${c.packingPercent}% packing).`,
      `Serves about ${c.childrenServed} children at ${c.servePiecesPerChild}/child`,
      `(${c.leftoverPieces} leftover).`,
    ].join(' ');
  } else {
    summaryText = 'Enter valid inputs to calculate.';
  }

  return {
    mode: args.mode,
    need: args.need,
    container: args.container,
    summaryText,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatMoney(amount: number, currency: string): string {
  return `${currency} ${amount.toFixed(2)}`;
}

export function formatResultSummary(
  result: TrickOrTreatResult,
  pageUrl: string
): string {
  return [
    'Trick-or-Treat Calculator — Omega Calculators',
    `Mode: ${result.mode}`,
    result.summaryText,
    MODEL_NOTE,
    DISCLAIMER,
    pageUrl,
  ].join('\n');
}
