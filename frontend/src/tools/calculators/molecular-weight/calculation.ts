/**
 * Molecular weight / molar mass from parsed formula + periodic table.
 */

import { parseChemicalFormula } from './formulaParser';
import {
  ELEMENT_BY_SYMBOL,
  getElementAtomicMass,
  hasStandardAtomicWeight,
} from './periodicTableData';
import {
  DISCLAIMER,
  MODEL_NOTE,
  type ElementCount,
  type MolecularWeightResult,
} from './types';

export { DISCLAIMER, MODEL_NOTE };
export { parseChemicalFormula } from './formulaParser';

export function formatMolecularWeight(n: number): string {
  if (!Number.isFinite(n)) return '—';
  return Number(n.toPrecision(8)).toString();
}

export function calculateElementContributions(
  atoms: Record<string, number>,
): ElementCount[] {
  const rows: ElementCount[] = [];
  for (const symbol of Object.keys(atoms).sort()) {
    const count = atoms[symbol]!;
    const el = ELEMENT_BY_SYMBOL[symbol];
    if (!el) throw new Error(`Unknown chemical element symbol: ${symbol}`);
    const atomicWeight = getElementAtomicMass(symbol);
    rows.push({
      symbol,
      name: el.name,
      count,
      atomicWeight,
      contribution: count * atomicWeight,
      usesRepresentativeMass: !hasStandardAtomicWeight(symbol),
    });
  }
  return rows;
}

export function calculateMolecularWeight(
  formula: string,
): MolecularWeightResult {
  const parsed = parseChemicalFormula(formula);
  const elementCounts = calculateElementContributions(parsed.atoms);
  const molecularWeight = elementCounts.reduce(
    (sum, row) => sum + row.contribution,
    0,
  );
  if (!Number.isFinite(molecularWeight)) {
    throw new Error('Calculation produced a non-finite result.');
  }

  const terms = elementCounts
    .map((r) => `(${r.count} × ${r.atomicWeight})`)
    .join(' + ');

  const formulaText = [
    `Formula: ${parsed.original}`,
    `MW = Σ(nᵢ × Aᵢ) = ${terms}`,
    `MW = ${formatMolecularWeight(molecularWeight)} g/mol`,
  ].join('\n');

  return {
    originalFormula: parsed.original,
    normalizedFormula: parsed.normalized,
    leadingCoefficient: parsed.leadingCoefficient,
    elementCounts,
    totalAtoms: parsed.totalAtoms,
    uniqueElements: parsed.uniqueElements,
    molecularWeight,
    molarMass: molecularWeight,
    molecularMassU: molecularWeight,
    formulaText,
    summaryText: `${parsed.original} = ${formatMolecularWeight(molecularWeight)} g/mol`,
  };
}

export function formatResultSummary(
  result: MolecularWeightResult,
  pageUrl: string,
): string {
  return [
    'Molecular Weight Calculator',
    result.summaryText,
    result.formulaText,
    pageUrl,
  ].join('\n');
}
