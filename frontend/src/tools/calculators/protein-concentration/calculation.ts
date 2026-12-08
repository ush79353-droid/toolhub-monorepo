import type {
  ProteinConcentrationInput,
  ProteinConcentrationResult,
} from './types';

function parseNum(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

/**
 * Omni: concentration(mg/mL) =
 * (absorbance / (ε × pathlength)) × MW × dilution_factor
 * with ε in M⁻¹·cm⁻¹ and MW in g/mol.
 * Molarity (M) = A/(ε·l)×DF; μM = M × 1e6.
 */
export function calculateProteinConcentration(
  input: ProteinConcentrationInput,
): ProteinConcentrationResult {
  const A = parseNum(input.absorbance);
  const eps = parseNum(input.extinctionMolar);
  const l = parseNum(input.pathlengthCm);
  const DF = parseNum(input.dilutionFactor);
  const MW = parseNum(input.molecularWeightGPerMol);

  if (A === null || A < 0) {
    throw new Error('Absorbance must be zero or a positive number.');
  }
  if (eps === null || eps <= 0) {
    throw new Error('Extinction coefficient must be positive.');
  }
  if (l === null || l <= 0) {
    throw new Error('Pathlength must be positive.');
  }
  if (DF === null || DF <= 0) {
    throw new Error('Dilution factor must be positive.');
  }
  if (MW === null || MW <= 0) {
    throw new Error('Molecular weight must be positive.');
  }

  const molarM = (A / (eps * l)) * DF;
  const concentrationMgPerMl =
    Math.round(molarM * MW * 1e6) / 1e6;
  const molarConcentrationUM = Math.round(molarM * 1e6 * 1000) / 1000;

  return {
    concentrationMgPerMl,
    molarConcentrationUM,
    interpretation: `${concentrationMgPerMl} mg/mL (${molarConcentrationUM} μM) at A=${A}.`,
    sourceNote:
      'Beer–Lambert per Omni Protein Concentration: C(mg/mL) = A/(ε·l)×MW×DF with ε in M⁻¹·cm⁻¹.',
    disclaimer:
      'A280 estimate only — buffer blanks, scattering, and nucleic acids can bias readings.',
  };
}
