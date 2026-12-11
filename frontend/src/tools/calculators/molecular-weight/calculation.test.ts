import assert from 'node:assert/strict';
import { calculateMolecularWeight } from './calculation';
import { parseChemicalFormula } from './formulaParser';
import { PERIODIC_ELEMENTS, ELEMENT_BY_SYMBOL } from './periodicTableData';
import { evaluateMolecularWeight } from './validation';
import { createBlankInput, createDefaultInput } from './types';
import { COMMON_COMPOUNDS } from './commonCompounds';
import { WORKED_EXAMPLE } from './worked-example';

function nearly(a: number, b: number, eps = 1e-9) {
  assert.ok(Math.abs(a - b) <= eps, `${a} ≈ ${b}`);
}

// TEST 1 — Water
{
  const r = calculateMolecularWeight('H2O');
  nearly(r.molecularWeight, 18.015);
}

// TEST 2 — CO2
{
  nearly(calculateMolecularWeight('CO2').molecularWeight, 44.009);
}

// TEST 3 — Glucose
{
  nearly(calculateMolecularWeight('C6H12O6').molecularWeight, 180.156);
}

// TEST 4 — NaCl
{
  nearly(calculateMolecularWeight('NaCl').molecularWeight, 58.44);
}

// TEST 5 — Ca(OH)2
{
  nearly(calculateMolecularWeight('Ca(OH)2').molecularWeight, 74.092);
}

// TEST 6 — nested K4[Fe(CN)6]
{
  const p = parseChemicalFormula('K4[Fe(CN)6]');
  assert.equal(p.atoms.K, 4);
  assert.equal(p.atoms.Fe, 1);
  assert.equal(p.atoms.C, 6);
  assert.equal(p.atoms.N, 6);
}

// TEST 7 — hydrate
{
  const p = parseChemicalFormula('CuSO4·5H2O');
  assert.equal(p.atoms.Cu, 1);
  assert.equal(p.atoms.S, 1);
  assert.equal(p.atoms.O, 9);
  assert.equal(p.atoms.H, 10);
}

// TEST 8 — validation
{
  assert.throws(() => parseChemicalFormula('H2O)'), /Unmatched|closing/i);
  assert.throws(() => parseChemicalFormula('Xx2'), /Unknown/);
  assert.throws(() => parseChemicalFormula('Ca(OH'), /Unclosed/);
  assert.throws(() => parseChemicalFormula(''), /required/i);
}

// TEST 9 — element database
{
  assert.equal(PERIODIC_ELEMENTS.length, 118);
  const zs = new Set(PERIODIC_ELEMENTS.map((e) => e.atomicNumber));
  const syms = new Set(PERIODIC_ELEMENTS.map((e) => e.symbol));
  assert.equal(zs.size, 118);
  assert.equal(syms.size, 118);
  assert.equal(ELEMENT_BY_SYMBOL.H?.name, 'Hydrogen');
  assert.equal(ELEMENT_BY_SYMBOL.Og?.atomicNumber, 118);
}

// TEST 10 — common chemicals formulas parse
{
  for (const c of COMMON_COMPOUNDS) {
    const r = calculateMolecularWeight(c.formula);
    assert.ok(r.molecularWeight > 0, c.formula);
  }
}

// Default / blank
{
  const e = evaluateMolecularWeight(createDefaultInput());
  assert.ok(e.result);
  nearly(e.result!.molecularWeight, 18.015);
  assert.equal(evaluateMolecularWeight(createBlankInput()).result, null);
}

// Leading coefficient
{
  const p = parseChemicalFormula('2H2O');
  assert.equal(p.atoms.H, 4);
  assert.equal(p.atoms.O, 2);
  nearly(calculateMolecularWeight('2H2O').molecularWeight, 36.03);
}

{
  const example = calculateMolecularWeight(WORKED_EXAMPLE.inputs.formula);
  assert.ok(
    Math.abs(example.molecularWeight - WORKED_EXAMPLE.outputs.molecularWeight) < 1e-6,
  );
  assert.ok(Math.abs(example.molarMass - WORKED_EXAMPLE.outputs.molarMass) < 1e-6);
  assert.ok(
    Math.abs(example.molecularMassU - WORKED_EXAMPLE.outputs.molecularMassU) < 1e-6,
  );
  assert.equal(example.totalAtoms, WORKED_EXAMPLE.outputs.totalAtoms);
  assert.equal(example.uniqueElements, WORKED_EXAMPLE.outputs.uniqueElements);
  assert.equal(example.summaryText, WORKED_EXAMPLE.outputs.summaryText);
  assert.equal(example.formulaText, WORKED_EXAMPLE.outputs.formulaText);
}

console.log('molecular-weight calculation.test.ts: ok');
