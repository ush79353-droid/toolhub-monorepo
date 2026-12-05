import { presetById } from './presets';
import {
  DISCLAIMER,
  LENGTH_UNITS,
  MASS_UNITS,
  MODEL_NOTE,
  type LayerPlan,
  type LengthUnit,
  type MassUnit,
  type PalletResult,
} from './types';

export function convertLength(
  value: number,
  from: LengthUnit,
  to: LengthUnit
): number {
  const fromRow = LENGTH_UNITS.find((u) => u.value === from);
  const toRow = LENGTH_UNITS.find((u) => u.value === to);
  if (!fromRow || !toRow) throw new Error('Unknown length unit');
  return (value * fromRow.toMeters) / toRow.toMeters;
}

export function convertWeight(
  value: number,
  from: MassUnit,
  to: MassUnit
): number {
  const fromRow = MASS_UNITS.find((u) => u.value === from);
  const toRow = MASS_UNITS.find((u) => u.value === to);
  if (!fromRow || !toRow) throw new Error('Unknown mass unit');
  return (value * fromRow.toKg) / toRow.toKg;
}

export function lengthToMeters(value: number, unit: LengthUnit): number {
  return convertLength(value, unit, 'm');
}

export function massToKg(value: number, unit: MassUnit): number {
  return convertWeight(value, unit, 'kg');
}

export function calculatePalletVolume(
  lengthM: number,
  widthM: number,
  maxLoadHeightM: number
): number {
  return lengthM * widthM * maxLoadHeightM;
}

export function calculatePackageVolume(
  a: number,
  b: number,
  c: number
): number {
  return a * b * c;
}

export interface Orientation {
  footprintL: number;
  footprintW: number;
  height: number;
  label: string;
}

/** Three face-up axes; each with both in-plane rotations (deduped). */
export function generatePackageOrientations(
  a: number,
  b: number,
  c: number
): Orientation[] {
  const candidates: Orientation[] = [
    {
      footprintL: a,
      footprintW: b,
      height: c,
      label: `${fmt(a)}×${fmt(b)} footprint, ${fmt(c)} high`,
    },
    {
      footprintL: b,
      footprintW: a,
      height: c,
      label: `${fmt(b)}×${fmt(a)} footprint, ${fmt(c)} high`,
    },
    {
      footprintL: a,
      footprintW: c,
      height: b,
      label: `${fmt(a)}×${fmt(c)} footprint, ${fmt(b)} high`,
    },
    {
      footprintL: c,
      footprintW: a,
      height: b,
      label: `${fmt(c)}×${fmt(a)} footprint, ${fmt(b)} high`,
    },
    {
      footprintL: b,
      footprintW: c,
      height: a,
      label: `${fmt(b)}×${fmt(c)} footprint, ${fmt(a)} high`,
    },
    {
      footprintL: c,
      footprintW: b,
      height: a,
      label: `${fmt(c)}×${fmt(b)} footprint, ${fmt(a)} high`,
    },
  ];
  const seen = new Set<string>();
  const out: Orientation[] = [];
  for (const o of candidates) {
    const key = `${o.footprintL}|${o.footprintW}|${o.height}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(o);
  }
  return out;
}

function fmt(n: number): string {
  if (n >= 1) return Number(n.toFixed(4)).toString();
  return n.toPrecision(4);
}

export function calculatePackagesPerLayer(
  palletL: number,
  palletW: number,
  footprintL: number,
  footprintW: number
): { alongL: number; alongW: number; count: number } {
  const alongL =
    footprintL > 0 ? Math.floor(palletL / footprintL + 1e-12) : 0;
  const alongW =
    footprintW > 0 ? Math.floor(palletW / footprintW + 1e-12) : 0;
  return { alongL, alongW, count: alongL * alongW };
}

export function calculateStackingLayers(
  maxLoadHeight: number,
  packageHeight: number
): number {
  if (!(packageHeight > 0) || !(maxLoadHeight > 0)) return 0;
  return Math.floor(maxLoadHeight / packageHeight + 1e-12);
}

/** Uniform grid + leftover strip fill (same height, rotated footprint). */
export function packLayerWithStrip(
  palletL: number,
  palletW: number,
  footprintL: number,
  footprintW: number
): {
  alongL: number;
  alongW: number;
  main: number;
  extra: number;
  total: number;
} {
  const base = calculatePackagesPerLayer(
    palletL,
    palletW,
    footprintL,
    footprintW
  );
  const remL = palletL - base.alongL * footprintL;
  const remW = palletW - base.alongW * footprintW;

  // total = main + remnant strip (avoid double-counting the corner)
  let totalWithL = base.count;
  if (remL + 1e-12 >= Math.min(footprintL, footprintW)) {
    const strip = Math.max(
      calculatePackagesPerLayer(remL, palletW, footprintL, footprintW).count,
      calculatePackagesPerLayer(remL, palletW, footprintW, footprintL).count
    );
    totalWithL = base.count + strip;
  }
  let totalWithW = base.count;
  if (remW + 1e-12 >= Math.min(footprintL, footprintW)) {
    const strip = Math.max(
      calculatePackagesPerLayer(palletL, remW, footprintL, footprintW).count,
      calculatePackagesPerLayer(palletL, remW, footprintW, footprintL).count
    );
    totalWithW = base.count + strip;
  }

  const bestTotal = Math.max(base.count, totalWithL, totalWithW);
  return {
    alongL: base.alongL,
    alongW: base.alongW,
    main: base.count,
    extra: bestTotal - base.count,
    total: bestTotal,
  };
}

export interface PlacementPlan {
  packages: number;
  packagesPerLayer: number;
  layers: number;
  method: PalletResult['packingMethod'];
  orientationLabel: string;
  layerPlans: LayerPlan[];
  vizAlongL: number;
  vizAlongW: number;
  vizFootprintL: number;
  vizFootprintW: number;
  note: string;
}

export function optimizePackagePlacement(
  palletL: number,
  palletW: number,
  maxH: number,
  sideA: number,
  sideB: number,
  sideC: number
): PlacementPlan {
  const orients = generatePackageOrientations(sideA, sideB, sideC).filter(
    (o) => o.height <= maxH + 1e-12
  );

  let bestUniform: PlacementPlan = {
    packages: 0,
    packagesPerLayer: 0,
    layers: 0,
    method: 'uniform-grid',
    orientationLabel: '—',
    layerPlans: [],
    vizAlongL: 0,
    vizAlongW: 0,
    vizFootprintL: sideA,
    vizFootprintW: sideB,
    note: 'No orientation fits within max load height.',
  };

  for (const o of orients) {
    const layers = calculateStackingLayers(maxH, o.height);
    if (layers <= 0) continue;
    const grid = calculatePackagesPerLayer(
      palletL,
      palletW,
      o.footprintL,
      o.footprintW
    );
    const total = grid.count * layers;
    if (total > bestUniform.packages) {
      const plan: LayerPlan = {
        alongL: grid.alongL,
        alongW: grid.alongW,
        footprintL: o.footprintL,
        footprintW: o.footprintW,
        height: o.height,
        packagesInLayer: grid.count,
        extraFromStrip: 0,
        orientationLabel: o.label,
      };
      bestUniform = {
        packages: total,
        packagesPerLayer: grid.count,
        layers,
        method: 'uniform-grid',
        orientationLabel: o.label,
        layerPlans: Array.from({ length: layers }, () => ({ ...plan })),
        vizAlongL: grid.alongL,
        vizAlongW: grid.alongW,
        vizFootprintL: o.footprintL,
        vizFootprintW: o.footprintW,
        note: 'Best uniform axis-aligned grid across orientations.',
      };
    }
  }

  let bestStrip = { ...bestUniform, method: 'strip-heuristic' as const };
  for (const o of orients) {
    const layers = calculateStackingLayers(maxH, o.height);
    if (layers <= 0) continue;
    const packed = packLayerWithStrip(
      palletL,
      palletW,
      o.footprintL,
      o.footprintW
    );
    const total = packed.total * layers;
    if (total > bestStrip.packages) {
      const plan: LayerPlan = {
        alongL: packed.alongL,
        alongW: packed.alongW,
        footprintL: o.footprintL,
        footprintW: o.footprintW,
        height: o.height,
        packagesInLayer: packed.total,
        extraFromStrip: packed.extra,
        orientationLabel: o.label,
      };
      bestStrip = {
        packages: total,
        packagesPerLayer: packed.total,
        layers,
        method: 'strip-heuristic',
        orientationLabel: o.label,
        layerPlans: Array.from({ length: layers }, () => ({ ...plan })),
        vizAlongL: packed.alongL,
        vizAlongW: packed.alongW,
        vizFootprintL: o.footprintL,
        vizFootprintW: o.footprintW,
        note:
          packed.extra > 0
            ? 'Uniform grid plus leftover-strip heuristic (same layer height). Not a proven global optimum.'
            : 'Uniform grid (strip fill added no packages).',
      };
    }
  }

  // Greedy layers: each layer picks best orientation that fits remaining height
  const greedyLayers: LayerPlan[] = [];
  let remainingH = maxH;
  let greedyTotal = 0;
  let safety = 0;
  while (remainingH > 1e-12 && safety++ < 500) {
    let best: {
      o: Orientation;
      packed: ReturnType<typeof packLayerWithStrip>;
    } | null = null;
    for (const o of orients) {
      if (o.height > remainingH + 1e-12) continue;
      const packed = packLayerWithStrip(
        palletL,
        palletW,
        o.footprintL,
        o.footprintW
      );
      if (packed.total <= 0) continue;
      if (
        !best ||
        packed.total > best.packed.total ||
        (packed.total === best.packed.total && o.height < best.o.height)
      ) {
        best = { o, packed };
      }
    }
    if (!best) break;
    greedyLayers.push({
      alongL: best.packed.alongL,
      alongW: best.packed.alongW,
      footprintL: best.o.footprintL,
      footprintW: best.o.footprintW,
      height: best.o.height,
      packagesInLayer: best.packed.total,
      extraFromStrip: best.packed.extra,
      orientationLabel: best.o.label,
    });
    greedyTotal += best.packed.total;
    remainingH -= best.o.height;
  }

  const greedy: PlacementPlan = {
    packages: greedyTotal,
    packagesPerLayer: greedyLayers[0]?.packagesInLayer ?? 0,
    layers: greedyLayers.length,
    method: 'greedy-layers',
    orientationLabel:
      greedyLayers.length === 0
        ? '—'
        : greedyLayers.every(
              (l) => l.orientationLabel === greedyLayers[0]!.orientationLabel
            )
          ? greedyLayers[0]!.orientationLabel
          : 'Mixed orientations by layer',
    layerPlans: greedyLayers,
    vizAlongL: greedyLayers[0]?.alongL ?? 0,
    vizAlongW: greedyLayers[0]?.alongW ?? 0,
    vizFootprintL: greedyLayers[0]?.footprintL ?? sideA,
    vizFootprintW: greedyLayers[0]?.footprintW ?? sideB,
    note: 'Greedy multi-layer heuristic (best layer orientation for remaining height). Not a proven global optimum.',
  };

  const candidates = [bestUniform, bestStrip, greedy];
  let best = candidates[0]!;
  for (const c of candidates) {
    if (c.packages > best.packages) best = c;
  }
  return best;
}

export function calculateMaxPackagesByWeight(
  maxLoadKg: number,
  tareKg: number,
  packageWeightKg: number
): number | null {
  if (!(packageWeightKg > 0) || !Number.isFinite(maxLoadKg) || !Number.isFinite(tareKg)) {
    return null;
  }
  const payload = maxLoadKg - tareKg;
  if (payload < 0) return 0;
  return Math.floor(payload / packageWeightKg + 1e-12);
}

export function formatNum(n: number, digits = 3): string {
  if (!Number.isFinite(n)) return '—';
  if (Math.abs(n) >= 100) return n.toFixed(1);
  if (Math.abs(n) >= 1) return n.toFixed(digits);
  return n.toPrecision(4);
}

export function generatePalletResult(args: {
  presetId: PalletResult['presetId'];
  palletLengthM: number;
  palletWidthM: number;
  maxLoadHeightM: number;
  sideAM: number;
  sideBM: number;
  sideCM: number;
  weightEnabled: boolean;
  packageWeightKg: number | null;
  palletTareKg: number | null;
  maxLoadKg: number | null;
}): PalletResult {
  const preset = presetById(args.presetId);
  const palletVolumeM3 = calculatePalletVolume(
    args.palletLengthM,
    args.palletWidthM,
    args.maxLoadHeightM
  );
  const packageVolumeM3 = calculatePackageVolume(
    args.sideAM,
    args.sideBM,
    args.sideCM
  );

  const place = optimizePackagePlacement(
    args.palletLengthM,
    args.palletWidthM,
    args.maxLoadHeightM,
    args.sideAM,
    args.sideBM,
    args.sideCM
  );

  let maxPackages = place.packages;
  let weightLimited = false;
  let maxPackagesByWeight: number | null = null;
  let weightStatus = 'Weight limits not applied.';

  if (
    args.weightEnabled &&
    args.packageWeightKg != null &&
    args.palletTareKg != null &&
    args.maxLoadKg != null
  ) {
    maxPackagesByWeight = calculateMaxPackagesByWeight(
      args.maxLoadKg,
      args.palletTareKg,
      args.packageWeightKg
    );
    if (maxPackagesByWeight != null && maxPackagesByWeight < maxPackages) {
      maxPackages = maxPackagesByWeight;
      weightLimited = true;
      weightStatus = `Weight limit caps packages at ${maxPackagesByWeight} (geometric capacity was ${place.packages}).`;
    } else {
      weightStatus = 'Within stated weight capacity for the geometric load.';
    }
  } else if (args.weightEnabled) {
    weightStatus =
      'Enter package weight, pallet tare, and max load to apply weight limits.';
  }

  const totalPackageVolumeM3 = maxPackages * packageVolumeM3;
  const remainingVolumeM3 = Math.max(0, palletVolumeM3 - totalPackageVolumeM3);

  const totalPackageWeightKg =
    args.packageWeightKg != null
      ? maxPackages * args.packageWeightKg
      : null;
  const totalLoadedWeightKg =
    totalPackageWeightKg != null && args.palletTareKg != null
      ? totalPackageWeightKg + args.palletTareKg
      : null;
  const remainingWeightKg =
    totalLoadedWeightKg != null && args.maxLoadKg != null
      ? args.maxLoadKg - totalLoadedWeightKg
      : null;

  const summaryText = [
    `${maxPackages} packages`,
    `${place.packagesPerLayer}/layer × ${place.layers} layers`,
    place.orientationLabel,
    weightLimited ? 'weight-limited' : null,
  ]
    .filter(Boolean)
    .join(' · ');

  return {
    presetId: args.presetId,
    presetLabel: preset.label,
    palletLengthM: args.palletLengthM,
    palletWidthM: args.palletWidthM,
    maxLoadHeightM: args.maxLoadHeightM,
    palletVolumeM3,
    packageVolumeM3,
    packagesPerLayer: place.packagesPerLayer,
    layers: place.layers,
    geometricPackages: place.packages,
    maxPackages,
    totalPackageVolumeM3,
    remainingVolumeM3,
    orientationLabel: place.orientationLabel,
    packingMethod: place.method,
    packingNote: place.note,
    layerPlans: place.layerPlans,
    vizAlongL: place.vizAlongL,
    vizAlongW: place.vizAlongW,
    vizFootprintL: place.vizFootprintL,
    vizFootprintW: place.vizFootprintW,
    vizPalletL: args.palletLengthM,
    vizPalletW: args.palletWidthM,
    weightEnabled: args.weightEnabled,
    packageWeightKg: args.packageWeightKg,
    palletTareKg: args.palletTareKg,
    maxLoadKg: args.maxLoadKg,
    totalPackageWeightKg,
    totalLoadedWeightKg,
    remainingWeightKg,
    maxPackagesByWeight,
    weightLimited,
    weightStatus,
    summaryText,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: PalletResult,
  pageUrl: string
): string {
  return `${result.summaryText}\n${result.packingNote}\n${pageUrl}`;
}
