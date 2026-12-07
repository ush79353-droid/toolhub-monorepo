/**
 * Pure speaker-box engine (no React / HTTP / Mongo).
 * Base length unit: millimeters. Base volume: mm³.
 */

import {
  ASSEMBLY_TYPES,
  DISCLAIMER,
  LENGTH_UNITS,
  MODEL_NOTE,
  VOLUME_UNITS,
  type AssemblyType,
  type LengthUnit,
  type PanelCut,
  type SpeakerBoxInput,
  type SpeakerBoxResult,
  type VolumeUnit,
} from './types';

export const MM_PER_IN = 25.4;
export const MM3_PER_CM3 = 1000;
export const MM3_PER_L = 1_000_000;
export const CM3_PER_IN3 = 16.387064;
export const MM3_PER_IN3 = CM3_PER_IN3 * MM3_PER_CM3;

export function lengthToMm(value: number, unit: LengthUnit): number {
  if (unit === 'cm') return value * 10;
  if (unit === 'in') return value * MM_PER_IN;
  return value;
}

export function mmToLength(mm: number, unit: LengthUnit): number {
  if (unit === 'cm') return mm / 10;
  if (unit === 'in') return mm / MM_PER_IN;
  return mm;
}

export function volumeToMm3(value: number, unit: VolumeUnit): number {
  if (unit === 'L') return value * MM3_PER_L;
  if (unit === 'cm3') return value * MM3_PER_CM3;
  return value * MM3_PER_IN3;
}

export function mm3ToVolume(mm3: number, unit: VolumeUnit): number {
  if (unit === 'L') return mm3 / MM3_PER_L;
  if (unit === 'cm3') return mm3 / MM3_PER_CM3;
  return mm3 / MM3_PER_IN3;
}

export function formatTrimmed(value: number, maxDecimals: number): string {
  if (!Number.isFinite(value)) return '—';
  if (Object.is(value, -0) || Math.abs(value) < 1e-12) return '0';
  const fixed = value.toFixed(maxDecimals);
  return fixed.replace(/\.?0+$/, '') || '0';
}

export function formatLength(mm: number, unit: LengthUnit): string {
  const short = LENGTH_UNITS.find((u) => u.id === unit)?.short ?? unit;
  const decimals = unit === 'in' ? 3 : unit === 'cm' ? 2 : 1;
  return `${formatTrimmed(mmToLength(mm, unit), decimals)} ${short}`;
}

export function formatVolume(mm3: number, unit: VolumeUnit): string {
  const short = VOLUME_UNITS.find((u) => u.id === unit)?.short ?? unit;
  const decimals = unit === 'L' ? 3 : unit === 'in3' ? 2 : 0;
  return `${formatTrimmed(mm3ToVolume(mm3, unit), decimals)} ${short}`;
}

export function internalFromExternal(
  he: number,
  we: number,
  de: number,
  t: number,
): { h: number; w: number; d: number } {
  return { h: he - 2 * t, w: we - 2 * t, d: de - 2 * t };
}

export function externalFromInternal(
  hi: number,
  wi: number,
  di: number,
  t: number,
): { h: number; w: number; d: number } {
  return { h: hi + 2 * t, w: wi + 2 * t, d: di + 2 * t };
}

export function grossVolumeMm3(hi: number, wi: number, di: number): number {
  return hi * wi * di;
}

/**
 * Assembly-aware butt-joint cut list from external overall sizes.
 * He/We/De are external; t is wall thickness — all in mm.
 */
export function panelCutsMm(
  assembly: AssemblyType,
  he: number,
  we: number,
  de: number,
  t: number,
  lengthUnit: LengthUnit,
): PanelCut[] {
  const hi = he - 2 * t;
  const wi = we - 2 * t;
  const di = de - 2 * t;

  const pack = (
    id: string,
    label: string,
    count: number,
    dimA: number,
    dimB: number,
    role: PanelCut['role'],
  ): PanelCut => ({
    id,
    label,
    count,
    dimA,
    dimB,
    dimALabel: formatLength(dimA, lengthUnit),
    dimBLabel: formatLength(dimB, lengthUnit),
    role,
  });

  if (assembly === 'sides-outer') {
    return [
      pack('sides', 'Side panels', 2, he, de, 'sides'),
      pack('front-rear', 'Front & rear panels', 2, he, wi, 'front-rear'),
      pack('top-bottom', 'Top & bottom panels', 2, wi, di, 'top-bottom'),
    ];
  }

  if (assembly === 'front-rear-outer') {
    return [
      pack('front-rear', 'Front & rear panels', 2, he, we, 'front-rear'),
      pack('sides', 'Side panels', 2, he, di, 'sides'),
      pack('top-bottom', 'Top & bottom panels', 2, wi, di, 'top-bottom'),
    ];
  }

  // top-bottom-outer
  return [
    pack('top-bottom', 'Top & bottom panels', 2, we, de, 'top-bottom'),
    pack('front-rear', 'Front & rear panels', 2, hi, we, 'front-rear'),
    pack('sides', 'Side panels', 2, hi, di, 'sides'),
  ];
}

function parseOptionalDisplacementMm3(
  raw: string,
  unit: VolumeUnit,
  enabled: boolean,
): number {
  if (!enabled) return 0;
  const t = raw.trim();
  if (!t) return 0;
  const n = Number(t);
  if (!Number.isFinite(n) || n < 0) {
    throw new Error('Displacement must be zero or a positive number.');
  }
  return volumeToMm3(n, unit);
}

export function calculateSpeakerBox(
  input: SpeakerBoxInput,
): SpeakerBoxResult {
  const hRaw = Number(input.height.trim());
  const wRaw = Number(input.width.trim());
  const dRaw = Number(input.depth.trim());
  const tRaw = Number(input.thickness.trim());

  const hMm = lengthToMm(hRaw, input.lengthUnit);
  const wMm = lengthToMm(wRaw, input.lengthUnit);
  const dMm = lengthToMm(dRaw, input.lengthUnit);
  const tMm = lengthToMm(tRaw, input.lengthUnit);

  if (!(hMm > 0 && wMm > 0 && dMm > 0 && tMm > 0)) {
    throw new Error('Height, width, depth, and thickness must be positive.');
  }

  let external: { h: number; w: number; d: number };
  let internal: { h: number; w: number; d: number };

  if (input.dimensionMode === 'external') {
    external = { h: hMm, w: wMm, d: dMm };
    internal = internalFromExternal(hMm, wMm, dMm, tMm);
  } else {
    internal = { h: hMm, w: wMm, d: dMm };
    external = externalFromInternal(hMm, wMm, dMm, tMm);
  }

  if (!(internal.h > 0 && internal.w > 0 && internal.d > 0)) {
    throw new Error(
      'Material thickness is too large for these dimensions — internal size would be zero or negative.',
    );
  }

  const gross = grossVolumeMm3(internal.h, internal.w, internal.d);
  const driverMm3 = parseOptionalDisplacementMm3(
    input.driverDisplacement,
    input.displacementUnit,
    input.hasDriver === 'yes',
  );
  const portMm3 = parseOptionalDisplacementMm3(
    input.portDisplacement,
    input.displacementUnit,
    input.ported === 'yes',
  );
  const bracingMm3 = parseOptionalDisplacementMm3(
    input.bracingDisplacement,
    input.displacementUnit,
    true,
  );

  const net = gross - driverMm3 - portMm3 - bracingMm3;
  if (!(net > 0)) {
    throw new Error(
      'Displacements meet or exceed gross internal volume — net volume must stay positive.',
    );
  }

  const assemblyMeta = ASSEMBLY_TYPES.find((a) => a.id === input.assembly);
  const panels = panelCutsMm(
    input.assembly,
    external.h,
    external.w,
    external.d,
    tMm,
    input.lengthUnit,
  );

  const grossLabel = formatVolume(gross, input.volumeUnit);
  const netLabel = formatVolume(net, input.volumeUnit);

  return {
    assembly: input.assembly,
    assemblyLabel: assemblyMeta?.label ?? input.assembly,
    dimensionMode: input.dimensionMode,
    lengthUnit: input.lengthUnit,
    volumeUnit: input.volumeUnit,
    thicknessMm: tMm,
    externalMm: external,
    internalMm: internal,
    externalLabel: {
      h: formatLength(external.h, input.lengthUnit),
      w: formatLength(external.w, input.lengthUnit),
      d: formatLength(external.d, input.lengthUnit),
    },
    internalLabel: {
      h: formatLength(internal.h, input.lengthUnit),
      w: formatLength(internal.w, input.lengthUnit),
      d: formatLength(internal.d, input.lengthUnit),
    },
    grossVolumeMm3: gross,
    grossVolumeLabel: grossLabel,
    driverMm3,
    portMm3,
    bracingMm3,
    netVolumeMm3: net,
    netVolumeLabel: netLabel,
    panels,
    interpretation: `Internal cavity ${formatLength(internal.h, input.lengthUnit)} × ${formatLength(internal.w, input.lengthUnit)} × ${formatLength(internal.d, input.lengthUnit)} → gross ${grossLabel}; net ${netLabel} after displacements.`,
    summaryText: `Speaker box: gross ${grossLabel}, net ${netLabel}; assembly ${assemblyMeta?.label ?? input.assembly}`,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: SpeakerBoxResult,
  pageUrl: string,
): string {
  const panelLines = result.panels
    .map(
      (p) =>
        `${p.label} ×${p.count}: ${p.dimALabel} × ${p.dimBLabel}`,
    )
    .join('\n');
  return [
    'Speaker Box Calculator',
    result.summaryText,
    `External: ${result.externalLabel.h} × ${result.externalLabel.w} × ${result.externalLabel.d}`,
    `Internal: ${result.internalLabel.h} × ${result.internalLabel.w} × ${result.internalLabel.d}`,
    panelLines,
    pageUrl,
  ].join('\n');
}
