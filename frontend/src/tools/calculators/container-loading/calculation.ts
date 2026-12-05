import {
  DISCLAIMER,
  LENGTH_UNITS,
  MODEL_NOTE,
  WEIGHT_UNITS,
  presetById,
  type ContainerLoadingResult,
  type ContainerPreset,
  type LengthUnit,
  type OrientationResult,
  type PackageLoadResult,
  type WeightUnit,
} from './types';

const M3_TO_FT3 = 35.3146667;

export function convertLengthToMeters(
  value: number,
  unit: LengthUnit
): number {
  const row = LENGTH_UNITS.find((u) => u.value === unit);
  if (!row) throw new Error(`Unknown length unit: ${unit}`);
  return value * row.toMeters;
}

export function convertWeightToKilograms(
  value: number,
  unit: WeightUnit
): number {
  const row = WEIGHT_UNITS.find((u) => u.value === unit);
  if (!row) throw new Error(`Unknown weight unit: ${unit}`);
  return value * row.toKg;
}

export function calculateContainerVolume(
  lengthM: number,
  widthM: number,
  heightM: number
): number {
  if (!(lengthM > 0) || !(widthM > 0) || !(heightM > 0)) return NaN;
  return lengthM * widthM * heightM;
}

export function calculatePackageVolume(
  lengthM: number,
  widthM: number,
  heightM: number
): number {
  return calculateContainerVolume(lengthM, widthM, heightM);
}

export function convertVolumeToCubicFeet(m3: number): number {
  if (!Number.isFinite(m3)) return NaN;
  return m3 * M3_TO_FT3;
}

/** Unique axis-aligned orientations (up to 6). */
export function getPackageOrientations(
  lengthM: number,
  widthM: number,
  heightM: number,
  lockOrientation: boolean
): { L: number; W: number; H: number; label: string }[] {
  if (lockOrientation) {
    return [
      {
        L: lengthM,
        W: widthM,
        H: heightM,
        label: `${lengthM.toFixed(3)}×${widthM.toFixed(3)}×${heightM.toFixed(3)} m (locked)`,
      },
    ];
  }
  const perms: [number, number, number][] = [
    [lengthM, widthM, heightM],
    [lengthM, heightM, widthM],
    [widthM, lengthM, heightM],
    [widthM, heightM, lengthM],
    [heightM, lengthM, widthM],
    [heightM, widthM, lengthM],
  ];
  const seen = new Set<string>();
  const out: { L: number; W: number; H: number; label: string }[] = [];
  for (const [L, W, H] of perms) {
    const key = `${L}|${W}|${H}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({
      L,
      W,
      H,
      label: `${L.toFixed(3)}×${W.toFixed(3)}×${H.toFixed(3)} m`,
    });
  }
  return out;
}

export function countPackagesInBox(
  cL: number,
  cW: number,
  cH: number,
  pL: number,
  pW: number,
  pH: number
): OrientationResult {
  const alongL = pL > 0 ? Math.floor(cL / pL + 1e-12) : 0;
  const alongW = pW > 0 ? Math.floor(cW / pW + 1e-12) : 0;
  const alongH = pH > 0 ? Math.floor(cH / pH + 1e-12) : 0;
  return {
    label: `${pL.toFixed(3)}×${pW.toFixed(3)}×${pH.toFixed(3)} m`,
    alongL,
    alongW,
    alongH,
    total: alongL * alongW * alongH,
    pkgL: pL,
    pkgW: pW,
    pkgH: pH,
  };
}

/**
 * Best axis-aligned grid packing for one package type in a rectangular space.
 * Optional maxStackLayers caps alongH.
 */
export function calculateBestArrangement(
  cL: number,
  cW: number,
  cH: number,
  pL: number,
  pW: number,
  pH: number,
  opts?: { lockOrientation?: boolean; maxStackLayers?: number | null }
): OrientationResult {
  const orients = getPackageOrientations(
    pL,
    pW,
    pH,
    opts?.lockOrientation ?? false
  );
  let best: OrientationResult = {
    label: '—',
    alongL: 0,
    alongW: 0,
    alongH: 0,
    total: 0,
    pkgL: pL,
    pkgW: pW,
    pkgH: pH,
  };
  for (const o of orients) {
    let r = countPackagesInBox(cL, cW, cH, o.L, o.W, o.H);
    r = { ...r, label: o.label };
    if (
      opts?.maxStackLayers != null &&
      opts.maxStackLayers > 0 &&
      r.alongH > opts.maxStackLayers
    ) {
      r = {
        ...r,
        alongH: opts.maxStackLayers,
        total: r.alongL * r.alongW * opts.maxStackLayers,
      };
    }
    if (r.total > best.total) best = r;
  }
  return best;
}

export function calculateTheoreticalVolumeCapacity(
  containerM3: number,
  packageM3: number
): number | null {
  if (!(containerM3 > 0) || !(packageM3 > 0)) return null;
  return Math.floor(containerM3 / packageM3 + 1e-12);
}

export function calculateContainerUtilization(
  usedM3: number,
  containerM3: number
): number | null {
  if (!(containerM3 > 0) || !Number.isFinite(usedM3) || usedM3 < 0) return null;
  return (usedM3 / containerM3) * 100;
}

export function calculateRemainingVolume(
  containerM3: number,
  usedM3: number
): number {
  if (!Number.isFinite(containerM3) || !Number.isFinite(usedM3)) return 0;
  return Math.max(0, containerM3 - usedM3);
}

interface FreeBox {
  L: number;
  W: number;
  H: number;
}

interface PackItem {
  id: string;
  name: string;
  L: number;
  W: number;
  H: number;
  volumeM3: number;
  weightKg: number;
  quantity: number;
  lockOrientation: boolean;
  maxStackLayers: number | null;
}

/**
 * Greedy free-space heuristic for multiple SKUs.
 * Not optimal. Places the largest remaining volume item that fits.
 */
export function packGreedyMulti(
  container: FreeBox,
  items: PackItem[]
): {
  loads: { id: string; loaded: number; arrangement: OrientationResult | null }[];
  packingNote: string;
} {
  const remainingQty = new Map(items.map((i) => [i.id, i.quantity]));
  const loaded = new Map(items.map((i) => [i.id, 0]));
  const arrangements = new Map<string, OrientationResult | null>();
  let free: FreeBox[] = [{ ...container }];

  // Sort by volume descending for first-fit decreasing flavor
  const order = [...items].sort((a, b) => b.volumeM3 - a.volumeM3);

  let safety = 0;
  while (safety++ < 5000) {
    let placed = false;
    for (const item of order) {
      const left = remainingQty.get(item.id) ?? 0;
      if (left <= 0) continue;

      let best: {
        boxIdx: number;
        arr: OrientationResult;
        count: number;
      } | null = null;

      for (let bi = 0; bi < free.length; bi++) {
        const box = free[bi]!;
        const arr = calculateBestArrangement(
          box.L,
          box.W,
          box.H,
          item.L,
          item.W,
          item.H,
          {
            lockOrientation: item.lockOrientation,
            maxStackLayers: item.maxStackLayers,
          }
        );
        if (arr.total <= 0) continue;
        const count = Math.min(left, arr.total);
        if (!best || count > best.count) {
          best = { boxIdx: bi, arr, count };
        }
      }

      if (!best || best.count <= 0) continue;

      const box = free[best.boxIdx]!;
      const blockL = best.arr.alongL * best.arr.pkgL;
      const blockW = best.arr.alongW * best.arr.pkgW;
      const blockH =
        Math.min(
          best.arr.alongH,
          Math.ceil(best.count / Math.max(best.arr.alongL * best.arr.alongW, 1))
        ) * best.arr.pkgH;

      // Place as many as fit in a rectangular block ≤ best.count
      const layersNeeded = Math.ceil(
        best.count / Math.max(best.arr.alongL * best.arr.alongW, 1)
      );
      const alongH = Math.min(best.arr.alongH, layersNeeded);
      const count =
        Math.min(
          best.count,
          best.arr.alongL * best.arr.alongW * alongH
        );

      const usedL = best.arr.alongL * best.arr.pkgL;
      const usedW = best.arr.alongW * best.arr.pkgW;
      const usedH = alongH * best.arr.pkgH;

      // Guillotine leftovers from corner placement
      const leftovers: FreeBox[] = [];
      if (box.L - usedL > 1e-9) {
        leftovers.push({ L: box.L - usedL, W: box.W, H: box.H });
      }
      if (box.W - usedW > 1e-9) {
        leftovers.push({ L: usedL, W: box.W - usedW, H: box.H });
      }
      if (box.H - usedH > 1e-9) {
        leftovers.push({ L: usedL, W: usedW, H: box.H - usedH });
      }

      free = [
        ...free.slice(0, best.boxIdx),
        ...leftovers.filter((b) => b.L > 1e-6 && b.W > 1e-6 && b.H > 1e-6),
        ...free.slice(best.boxIdx + 1),
      ];

      loaded.set(item.id, (loaded.get(item.id) ?? 0) + count);
      remainingQty.set(item.id, left - count);
      if (!arrangements.has(item.id)) {
        arrangements.set(item.id, {
          ...best.arr,
          alongH,
          total: count,
        });
      }
      placed = true;
      void blockL;
      void blockW;
      void blockH;
      break;
    }
    if (!placed) break;
    if ([...remainingQty.values()].every((q) => q <= 0)) break;
  }

  return {
    loads: items.map((i) => ({
      id: i.id,
      loaded: loaded.get(i.id) ?? 0,
      arrangement: arrangements.get(i.id) ?? null,
    })),
    packingNote:
      'Multi-package result uses a greedy free-space heuristic (not proven optimal). Single-SKU orientation grid is exact for axis-aligned packing.',
  };
}

export function formatVol(n: number): string {
  if (!Number.isFinite(n)) return '—';
  if (n >= 100) return n.toFixed(2);
  if (n >= 1) return n.toFixed(3);
  if (n >= 0.001) return n.toFixed(4);
  return n.toExponential(2);
}

export function formatWeight(n: number): string {
  if (!Number.isFinite(n)) return '—';
  if (n >= 1000) return n.toFixed(0);
  if (n >= 10) return n.toFixed(1);
  return n.toFixed(2);
}

export function formatPct(n: number): string {
  if (!Number.isFinite(n)) return '—';
  return `${n.toFixed(1)}%`;
}

export interface PackageCalcIn {
  id: string;
  name: string;
  length: number;
  width: number;
  height: number;
  lengthUnit: LengthUnit;
  weight: number;
  weightUnit: WeightUnit;
  quantity: number;
  lockOrientation: boolean;
  stackable: boolean;
  maxStackLayers: number | null;
}

export function generateContainerLoadingResult(args: {
  containerPreset: ContainerPreset;
  containerLength: number;
  containerWidth: number;
  containerHeight: number;
  containerLengthUnit: LengthUnit;
  payloadKg: number | null;
  packages: PackageCalcIn[];
}): ContainerLoadingResult {
  const cL = convertLengthToMeters(
    args.containerLength,
    args.containerLengthUnit
  );
  const cW = convertLengthToMeters(
    args.containerWidth,
    args.containerLengthUnit
  );
  const cH = convertLengthToMeters(
    args.containerHeight,
    args.containerLengthUnit
  );
  const containerVolumeM3 = calculateContainerVolume(cL, cW, cH);
  const containerVolumeFt3 = convertVolumeToCubicFeet(containerVolumeM3);
  const preset = presetById(args.containerPreset);
  const containerLabel =
    args.containerPreset === 'custom' ? 'Custom Container' : preset.label;

  const packItems: PackItem[] = args.packages.map((p) => {
    const L = convertLengthToMeters(p.length, p.lengthUnit);
    const W = convertLengthToMeters(p.width, p.lengthUnit);
    const H = convertLengthToMeters(p.height, p.lengthUnit);
    return {
      id: p.id,
      name: p.name || 'Package',
      L,
      W,
      H,
      volumeM3: calculatePackageVolume(L, W, H),
      weightKg: convertWeightToKilograms(p.weight, p.weightUnit),
      quantity: Math.floor(p.quantity),
      lockOrientation: p.lockOrientation,
      maxStackLayers:
        !p.stackable
          ? 1
          : p.maxStackLayers != null && p.maxStackLayers > 0
            ? Math.floor(p.maxStackLayers)
            : null,
    };
  });

  let packingNote =
    'Physical capacity uses axis-aligned orientation search (up to 6). Theoretical volume capacity is an upper bound only.';
  const packageResults: PackageLoadResult[] = [];

  if (packItems.length === 1) {
    const item = packItems[0]!;
    const arrangement = calculateBestArrangement(
      cL,
      cW,
      cH,
      item.L,
      item.W,
      item.H,
      {
        lockOrientation: item.lockOrientation,
        maxStackLayers: item.maxStackLayers,
      }
    );
    const theoreticalMax =
      calculateTheoreticalVolumeCapacity(containerVolumeM3, item.volumeM3) ?? 0;
    const loaded = Math.min(item.quantity, arrangement.total);
    packageResults.push({
      id: item.id,
      name: item.name,
      volumeM3: item.volumeM3,
      requested: item.quantity,
      loaded,
      unloaded: Math.max(0, item.quantity - loaded),
      theoreticalMax,
      arrangement,
      weightKgEach: item.weightKg,
      totalWeightKg: item.weightKg * loaded,
    });
  } else {
    const packed = packGreedyMulti({ L: cL, W: cW, H: cH }, packItems);
    packingNote = packed.packingNote;
    for (const item of packItems) {
      const load = packed.loads.find((l) => l.id === item.id)!;
      const solo = calculateBestArrangement(
        cL,
        cW,
        cH,
        item.L,
        item.W,
        item.H,
        {
          lockOrientation: item.lockOrientation,
          maxStackLayers: item.maxStackLayers,
        }
      );
      const theoreticalMax =
        calculateTheoreticalVolumeCapacity(containerVolumeM3, item.volumeM3) ??
        0;
      packageResults.push({
        id: item.id,
        name: item.name,
        volumeM3: item.volumeM3,
        requested: item.quantity,
        loaded: load.loaded,
        unloaded: Math.max(0, item.quantity - load.loaded),
        theoreticalMax,
        arrangement: load.arrangement ?? solo,
        weightKgEach: item.weightKg,
        totalWeightKg: item.weightKg * load.loaded,
      });
    }
  }

  const totalLoaded = packageResults.reduce((s, p) => s + p.loaded, 0);
  const totalRequested = packageResults.reduce((s, p) => s + p.requested, 0);
  const totalUnloaded = packageResults.reduce((s, p) => s + p.unloaded, 0);
  const usedVolumeM3 = packageResults.reduce(
    (s, p) => s + p.volumeM3 * p.loaded,
    0
  );
  const remainingVolumeM3 = calculateRemainingVolume(
    containerVolumeM3,
    usedVolumeM3
  );
  const utilizationPct = calculateContainerUtilization(
    usedVolumeM3,
    containerVolumeM3
  );
  const totalCargoWeightKg = packageResults.reduce(
    (s, p) => s + p.totalWeightKg,
    0
  );
  const payloadLimitKg = args.payloadKg;
  const remainingPayloadKg =
    payloadLimitKg != null && Number.isFinite(payloadLimitKg)
      ? payloadLimitKg - totalCargoWeightKg
      : null;
  const overPayload =
    remainingPayloadKg != null && remainingPayloadKg < -1e-9;

  const theoreticalVolumeCap =
    packItems.length === 1
      ? packageResults[0]?.theoreticalMax ?? null
      : null;

  const primary = packageResults[0];
  const summaryText = [
    containerLabel,
    `${formatVol(containerVolumeM3)} m³`,
    `loaded ${totalLoaded}/${totalRequested}`,
    utilizationPct != null ? `util ${formatPct(utilizationPct)}` : null,
    primary?.arrangement
      ? `grid ${primary.arrangement.alongL}×${primary.arrangement.alongW}×${primary.arrangement.alongH}`
      : null,
    overPayload ? 'OVER PAYLOAD' : null,
  ]
    .filter(Boolean)
    .join(' · ');

  return {
    containerLabel,
    containerLengthM: cL,
    containerWidthM: cW,
    containerHeightM: cH,
    containerVolumeM3,
    containerVolumeFt3,
    payloadLimitKg,
    packages: packageResults,
    totalLoaded,
    totalRequested,
    totalUnloaded,
    usedVolumeM3,
    remainingVolumeM3,
    utilizationPct,
    theoreticalVolumeCap,
    totalCargoWeightKg,
    remainingPayloadKg,
    overPayload,
    packingNote,
    summaryText,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: ContainerLoadingResult,
  pageUrl: string
): string {
  return `${result.summaryText}\n${pageUrl}`;
}
