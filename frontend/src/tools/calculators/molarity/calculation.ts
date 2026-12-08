/**
 * Molarity — unit conversion and four missing-variable modes.
 * M = m / (MW × V) with m in g, MW in g/mol, V in L, M in mol/L.
 */

import {
  CONC_UNIT_SHORT,
  DISCLAIMER,
  MASS_UNIT_SHORT,
  MODEL_NOTE,
  MW_UNIT_SHORT,
  VARIABLE_LABEL,
  VOLUME_UNIT_SHORT,
  type ConcentrationUnit,
  type MassUnit,
  type MolarityBase,
  type MolarityInput,
  type MolarityResult,
  type MolarityVariable,
  type MolecularWeightUnit,
  type VolumeUnit,
} from './types';

export { DISCLAIMER, MODEL_NOTE };

const MASS_TO_G: Record<MassUnit, number> = {
  g: 1,
  mg: 1e-3,
  kg: 1e3,
  ug: 1e-6,
};

const MW_TO_G_PER_MOL: Record<MolecularWeightUnit, number> = {
  g_per_mol: 1,
  kg_per_mol: 1e3,
  mg_per_mmol: 1, // 1 mg/mmol = 1 g/mol
};

const VOLUME_TO_L: Record<VolumeUnit, number> = {
  L: 1,
  mL: 1e-3,
  uL: 1e-6,
  m3: 1e3,
};

const CONC_TO_M: Record<ConcentrationUnit, number> = {
  M: 1,
  mM: 1e-3,
  uM: 1e-6,
  nM: 1e-9,
};

export function convertMassToGrams(value: number, unit: MassUnit): number {
  return value * MASS_TO_G[unit];
}

export function convertMolecularWeightToBase(
  value: number,
  unit: MolecularWeightUnit,
): number {
  return value * MW_TO_G_PER_MOL[unit];
}

export function convertVolumeToLiters(value: number, unit: VolumeUnit): number {
  return value * VOLUME_TO_L[unit];
}

export function convertConcentrationToMolar(
  value: number,
  unit: ConcentrationUnit,
): number {
  return value * CONC_TO_M[unit];
}

export function convertMassFromGrams(value: number, unit: MassUnit): number {
  return value / MASS_TO_G[unit];
}

export function convertMolecularWeightFromBase(
  value: number,
  unit: MolecularWeightUnit,
): number {
  return value / MW_TO_G_PER_MOL[unit];
}

export function convertVolumeFromLiters(
  value: number,
  unit: VolumeUnit,
): number {
  return value / VOLUME_TO_L[unit];
}

export function convertConcentrationFromMolar(
  value: number,
  unit: ConcentrationUnit,
): number {
  return value / CONC_TO_M[unit];
}

export function formatMolarityValue(value: number, digits = 6): string {
  if (!Number.isFinite(value)) return '—';
  if (Object.is(value, -0)) return '0';
  const abs = Math.abs(value);
  if (abs !== 0 && (abs < 1e-4 || abs >= 1e7)) {
    return value.toExponential(4);
  }
  const rounded = Number(value.toPrecision(digits));
  return String(rounded);
}

function assertFinite(n: number, label: string): number {
  if (!Number.isFinite(n)) {
    throw new Error(`${label} is not a finite value.`);
  }
  return n;
}

function assertPositive(n: number, label: string): number {
  if (!(n > 0)) {
    throw new Error(`${label} must be greater than zero.`);
  }
  return n;
}

export interface KnownFlags {
  mass: boolean;
  molecularWeight: boolean;
  volume: boolean;
  concentration: boolean;
}

export function detectMissingVariable(
  filled: KnownFlags,
):
  | {
      ok: true;
      calculated: MolarityVariable;
      known: MolarityVariable[];
    }
  | { ok: false; error: string } {
  const known = (
    ['mass', 'molecularWeight', 'volume', 'concentration'] as const
  ).filter((k) => filled[k]);
  if (known.length < 3) {
    if (known.length === 0) {
      return { ok: false, error: EMPTY_THREE };
    }
    return {
      ok: false,
      error:
        'Please provide exactly three values to calculate the fourth variable.',
    };
  }
  if (known.length > 3) {
    return {
      ok: false,
      error: 'Please leave exactly one field empty.',
    };
  }
  const calculated = (
    ['mass', 'molecularWeight', 'volume', 'concentration'] as const
  ).find((k) => !filled[k]);
  if (!calculated) {
    return { ok: false, error: 'Please leave exactly one field empty.' };
  }
  return { ok: true, calculated, known: [...known] };
}

const EMPTY_THREE =
  'Please provide exactly three values to calculate the fourth variable.';

const FORMULA: Record<MolarityVariable, string> = {
  concentration: 'M = m / (MW × V)',
  mass: 'm = M × MW × V',
  molecularWeight: 'MW = m / (M × V)',
  volume: 'V = m / (M × MW)',
};

export function calculateMolarityFromBase(
  calculated: MolarityVariable,
  partial: Partial<MolarityBase>,
): MolarityBase {
  let massG = partial.massG;
  let molecularWeightGPerMol = partial.molecularWeightGPerMol;
  let volumeL = partial.volumeL;
  let concentrationM = partial.concentrationM;

  switch (calculated) {
    case 'concentration': {
      const m = assertPositive(assertFinite(massG!, 'Mass'), 'Mass');
      const mw = assertPositive(
        assertFinite(molecularWeightGPerMol!, 'Molecular weight'),
        'Molecular weight',
      );
      const v = assertPositive(assertFinite(volumeL!, 'Volume'), 'Volume');
      concentrationM = assertFinite(m / (mw * v), 'Concentration');
      massG = m;
      molecularWeightGPerMol = mw;
      volumeL = v;
      break;
    }
    case 'mass': {
      const M = assertPositive(
        assertFinite(concentrationM!, 'Concentration'),
        'Concentration',
      );
      const mw = assertPositive(
        assertFinite(molecularWeightGPerMol!, 'Molecular weight'),
        'Molecular weight',
      );
      const v = assertPositive(assertFinite(volumeL!, 'Volume'), 'Volume');
      massG = assertFinite(M * mw * v, 'Mass');
      concentrationM = M;
      molecularWeightGPerMol = mw;
      volumeL = v;
      break;
    }
    case 'molecularWeight': {
      const m = assertPositive(assertFinite(massG!, 'Mass'), 'Mass');
      const M = assertPositive(
        assertFinite(concentrationM!, 'Concentration'),
        'Concentration',
      );
      const v = assertPositive(assertFinite(volumeL!, 'Volume'), 'Volume');
      molecularWeightGPerMol = assertFinite(m / (M * v), 'Molecular weight');
      massG = m;
      concentrationM = M;
      volumeL = v;
      break;
    }
    case 'volume': {
      const m = assertPositive(assertFinite(massG!, 'Mass'), 'Mass');
      const mw = assertPositive(
        assertFinite(molecularWeightGPerMol!, 'Molecular weight'),
        'Molecular weight',
      );
      const M = assertPositive(
        assertFinite(concentrationM!, 'Concentration'),
        'Concentration',
      );
      volumeL = assertFinite(m / (M * mw), 'Volume');
      massG = m;
      molecularWeightGPerMol = mw;
      concentrationM = M;
      break;
    }
    default: {
      const _exhaustive: never = calculated;
      throw new Error(`Unsupported mode: ${_exhaustive}`);
    }
  }

  return {
    massG: assertPositive(assertFinite(massG!, 'Mass'), 'Mass'),
    molecularWeightGPerMol: assertPositive(
      assertFinite(molecularWeightGPerMol!, 'Molecular weight'),
      'Molecular weight',
    ),
    volumeL: assertPositive(assertFinite(volumeL!, 'Volume'), 'Volume'),
    concentrationM: assertPositive(
      assertFinite(concentrationM!, 'Concentration'),
      'Concentration',
    ),
  };
}

function buildBreakdown(
  calculated: MolarityVariable,
  base: MolarityBase,
  display: MolarityResult['display'],
  units: {
    massUnit: MassUnit;
    molecularWeightUnit: MolecularWeightUnit;
    volumeUnit: VolumeUnit;
    concentrationUnit: ConcentrationUnit;
  },
): string {
  const mDisp = formatMolarityValue(display.mass);
  const mwDisp = formatMolarityValue(display.molecularWeight);
  const vDisp = formatMolarityValue(display.volume);
  const cDisp = formatMolarityValue(display.concentration);
  const mU = MASS_UNIT_SHORT[units.massUnit];
  const mwU = MW_UNIT_SHORT[units.molecularWeightUnit];
  const vU = VOLUME_UNIT_SHORT[units.volumeUnit];
  const cU = CONC_UNIT_SHORT[units.concentrationUnit];

  const lines: string[] = [
    FORMULA[calculated],
    `Normalized: m = ${formatMolarityValue(base.massG)} g, MW = ${formatMolarityValue(base.molecularWeightGPerMol)} g/mol, V = ${formatMolarityValue(base.volumeL)} L, M = ${formatMolarityValue(base.concentrationM)} mol/L`,
  ];

  switch (calculated) {
    case 'concentration':
      lines.push(
        `M = ${formatMolarityValue(base.massG)} / (${formatMolarityValue(base.molecularWeightGPerMol)} × ${formatMolarityValue(base.volumeL)})`,
        `M = ${formatMolarityValue(base.concentrationM)} mol/L = ${cDisp} ${cU}`,
      );
      break;
    case 'mass':
      lines.push(
        `m = ${formatMolarityValue(base.concentrationM)} × ${formatMolarityValue(base.molecularWeightGPerMol)} × ${formatMolarityValue(base.volumeL)}`,
        `m = ${formatMolarityValue(base.massG)} g = ${mDisp} ${mU}`,
      );
      break;
    case 'molecularWeight':
      lines.push(
        `MW = ${formatMolarityValue(base.massG)} / (${formatMolarityValue(base.concentrationM)} × ${formatMolarityValue(base.volumeL)})`,
        `MW = ${formatMolarityValue(base.molecularWeightGPerMol)} g/mol = ${mwDisp} ${mwU}`,
      );
      break;
    case 'volume':
      lines.push(
        `V = ${formatMolarityValue(base.massG)} / (${formatMolarityValue(base.concentrationM)} × ${formatMolarityValue(base.molecularWeightGPerMol)})`,
        `V = ${formatMolarityValue(base.volumeL)} L = ${vDisp} ${vU}`,
      );
      break;
  }

  return lines.join('\n');
}

export function calculateMolarity(args: {
  calculated: MolarityVariable;
  known: readonly MolarityVariable[];
  mass?: number;
  massUnit: MassUnit;
  molecularWeight?: number;
  molecularWeightUnit: MolecularWeightUnit;
  volume?: number;
  volumeUnit: VolumeUnit;
  concentration?: number;
  concentrationUnit: ConcentrationUnit;
}): MolarityResult {
  const partial: Partial<MolarityBase> = {};
  if (args.mass != null) {
    partial.massG = convertMassToGrams(args.mass, args.massUnit);
  }
  if (args.molecularWeight != null) {
    partial.molecularWeightGPerMol = convertMolecularWeightToBase(
      args.molecularWeight,
      args.molecularWeightUnit,
    );
  }
  if (args.volume != null) {
    partial.volumeL = convertVolumeToLiters(args.volume, args.volumeUnit);
  }
  if (args.concentration != null) {
    partial.concentrationM = convertConcentrationToMolar(
      args.concentration,
      args.concentrationUnit,
    );
  }

  const base = calculateMolarityFromBase(args.calculated, partial);
  const display = {
    mass: convertMassFromGrams(base.massG, args.massUnit),
    molecularWeight: convertMolecularWeightFromBase(
      base.molecularWeightGPerMol,
      args.molecularWeightUnit,
    ),
    volume: convertVolumeFromLiters(base.volumeL, args.volumeUnit),
    concentration: convertConcentrationFromMolar(
      base.concentrationM,
      args.concentrationUnit,
    ),
  };

  const units = {
    massUnit: args.massUnit,
    molecularWeightUnit: args.molecularWeightUnit,
    volumeUnit: args.volumeUnit,
    concentrationUnit: args.concentrationUnit,
  };

  const primaryMap: Record<
    MolarityVariable,
    { value: number; unit: string }
  > = {
    mass: { value: display.mass, unit: MASS_UNIT_SHORT[args.massUnit] },
    molecularWeight: {
      value: display.molecularWeight,
      unit: MW_UNIT_SHORT[args.molecularWeightUnit],
    },
    volume: {
      value: display.volume,
      unit: VOLUME_UNIT_SHORT[args.volumeUnit],
    },
    concentration: {
      value: display.concentration,
      unit: CONC_UNIT_SHORT[args.concentrationUnit],
    },
  };
  const primary = primaryMap[args.calculated];
  const primaryLabel = VARIABLE_LABEL[args.calculated];
  const breakdown = buildBreakdown(args.calculated, base, display, units);
  const summaryText = `${primaryLabel}: ${formatMolarityValue(primary.value)} ${primary.unit}`;

  return {
    calculated: args.calculated,
    known: args.known,
    base,
    display,
    massUnit: args.massUnit,
    molecularWeightUnit: args.molecularWeightUnit,
    volumeUnit: args.volumeUnit,
    concentrationUnit: args.concentrationUnit,
    formulaUsed: FORMULA[args.calculated],
    breakdown,
    primaryLabel,
    primaryValue: primary.value,
    primaryUnit: primary.unit,
    summaryText,
  };
}

export function formatResultSummary(
  result: MolarityResult,
  pageUrl: string,
): string {
  return [
    'Molarity Calculator',
    `Calculated: ${result.primaryLabel}`,
    `Formula: ${result.formulaUsed}`,
    result.breakdown,
    pageUrl,
  ].join('\n');
}

export function rescaleMass(value: number, from: MassUnit, to: MassUnit): number {
  return convertMassFromGrams(convertMassToGrams(value, from), to);
}

export function rescaleMolecularWeight(
  value: number,
  from: MolecularWeightUnit,
  to: MolecularWeightUnit,
): number {
  return convertMolecularWeightFromBase(
    convertMolecularWeightToBase(value, from),
    to,
  );
}

export function rescaleVolume(
  value: number,
  from: VolumeUnit,
  to: VolumeUnit,
): number {
  return convertVolumeFromLiters(convertVolumeToLiters(value, from), to);
}

export function rescaleConcentration(
  value: number,
  from: ConcentrationUnit,
  to: ConcentrationUnit,
): number {
  return convertConcentrationFromMolar(
    convertConcentrationToMolar(value, from),
    to,
  );
}

export function inputHasAnyValue(input: MolarityInput): boolean {
  return (
    input.mass.trim() !== '' ||
    input.molecularWeight.trim() !== '' ||
    input.volume.trim() !== '' ||
    input.concentration.trim() !== ''
  );
}
