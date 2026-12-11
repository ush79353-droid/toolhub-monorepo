/**
 * Dilution Ratio Calculator — assert-based self-check.
 * Run: npx tsx src/tools/calculators/dilution-ratio/calculation.test.ts
 */

import nodeAssert from 'node:assert/strict';
import {
  calculateDilution,
  calculateDilutionFactor,
  convertRatioConvention,
  convertVolume,
  parseDilutionRatio,
  simplifyDilutionRatio,
  validateDilutionRatio,
} from './calculation';
import { createBlankInput, createEmptyInput } from './types';
import { evaluateDilution, validateDilutionInputs } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function assert(cond: boolean, msg: string): void {
  if (!cond) throw new Error(msg);
}

function approx(a: number, b: number, eps = 1e-9): boolean {
  return Math.abs(a - b) <= eps * Math.max(1, Math.abs(b));
}

// Test F — volume conversion
assert(
  approx(convertVolume(1, 'us-gal', 'L'), 3.785411784),
  '1 US gallon → liters',
);
assert(approx(convertVolume(1000, 'mL', 'L'), 1), '1000 mL → 1 L');
assert(approx(convertVolume(1, 'imp-gal', 'L'), 4.54609), '1 Imp gal → L');

// Test A — 1:4 concentrate-to-solvent @ 1000 mL
{
  const input = {
    ...createEmptyInput(),
    convention: 'concentrate-to-solvent' as const,
    mode: 'from-final' as const,
    ratioPreset: '1:4',
    volumeUnit: 'mL' as const,
    finalVolume: '1000',
  };
  const r = calculateDilution(input)!;
  assert(approx(r.concentrateVolumeLiters, 0.2), 'A: Vc = 200 mL');
  assert(approx(r.solventVolumeLiters, 0.8), 'A: Vs = 800 mL');
  assert(approx(r.finalVolumeLiters, 1), 'A: Vf = 1000 mL');
}

// Test B — 1:5 concentrate-to-final @ 1000 mL
{
  const input = {
    ...createEmptyInput(),
    convention: 'concentrate-to-final' as const,
    mode: 'from-final' as const,
    ratioPreset: '1:5',
    volumeUnit: 'mL' as const,
    finalVolume: '1000',
  };
  const r = calculateDilution(input)!;
  assert(approx(r.concentrateVolumeLiters, 0.2), 'B: Vc = 200 mL');
  assert(approx(r.solventVolumeLiters, 0.8), 'B: Vs = 800 mL');
}

// Test C — reverse from concentrate 500 mL @ 1:4 c:s
{
  const input = {
    ...createEmptyInput(),
    convention: 'concentrate-to-solvent' as const,
    mode: 'from-concentrate' as const,
    ratioPreset: '1:4',
    volumeUnit: 'mL' as const,
    concentrateVolume: '500',
    finalVolume: '',
  };
  const r = calculateDilution(input)!;
  assert(approx(r.finalVolumeLiters, 2.5), 'C: Vf = 2500 mL');
  assert(approx(r.solventVolumeLiters, 2), 'C: Vs = 2000 mL');
}

// Test D — from volumes 250 / 750
{
  const input = {
    ...createEmptyInput(),
    mode: 'from-volumes' as const,
    volumeUnit: 'mL' as const,
    concentrateVolume: '250',
    solventVolume: '750',
    finalVolume: '',
  };
  const r = calculateDilution(input)!;
  assert(approx(r.finalVolumeLiters, 1), 'D: Vf = 1000 mL');
  assert(approx(r.concentratePercentage, 25), 'D: 25% concentrate');
  assert(approx(r.solventPercentage, 75), 'D: 75% solvent');
  assert(r.concentrateToSolventRatio === '1:3', `D: ratio 1:3 got ${r.concentrateToSolventRatio}`);
}

// Test E — dilution factor
{
  const input = {
    ...createEmptyInput(),
    mode: 'dilution-factor' as const,
    volumeUnit: 'mL' as const,
    concentrateVolume: '100',
    finalVolume: '1000',
  };
  const r = calculateDilution(input)!;
  assert(approx(r.dilutionFactor, 10), 'E: DF = 10');
  assert(approx(calculateDilutionFactor(1, 0.1), 10), 'E: helper DF');
}

// Test G — convention conversion 1:4 c:s → 1:5 c:final
{
  const c = convertRatioConvention(1, 4, 'concentrate-to-solvent');
  assert(c.convention === 'concentrate-to-final', 'G: convention');
  assert(c.concentrateParts === 1 && c.otherParts === 5, 'G: 1:5');
  const back = convertRatioConvention(1, 5, 'concentrate-to-final');
  assert(back.otherParts === 4, 'G: back to solvent parts 4');
}

// Test H — invalid 0:0
assert(
  validateDilutionRatio(0, 0, 'concentrate-to-solvent') != null,
  'H: 0:0 rejected',
);
{
  const input = {
    ...createEmptyInput(),
    ratioPreset: 'custom',
    concentrateParts: '0',
    otherParts: '0',
  };
  const { errors, result } = evaluateDilution(input);
  assert(result === null, 'H: no result');
  assert(Object.keys(errors).length > 0, 'H: has errors');
}

// Test I — impossible 5:1 concentrate-to-final
assert(
  validateDilutionRatio(5, 1, 'concentrate-to-final') != null,
  'I: 5:1 c:final rejected',
);
{
  const input = {
    ...createEmptyInput(),
    convention: 'concentrate-to-final' as const,
    ratioPreset: 'custom',
    concentrateParts: '5',
    otherParts: '1',
    finalVolume: '1000',
  };
  const errors = validateDilutionInputs(input);
  assert(Object.keys(errors).length > 0, 'I: validation errors');
  assert(calculateDilution(input) === null, 'I: no calculation');
}

// Test J — reset defaults
{
  const d = createEmptyInput();
  assert(d.convention === 'concentrate-to-solvent', 'J: convention');
  assert(d.mode === 'from-final', 'J: mode');
  assert(d.ratioPreset === '1:4', 'J: preset');
  assert(d.volumeUnit === 'mL', 'J: unit');
  assert(d.finalVolume === '1000', 'J: final');
  const blank = createBlankInput();
  assert(blank.finalVolume === '' && blank.ratioPreset === 'custom', 'J: blank');
}

// Parse + simplify extras
assert(parseDilutionRatio('1:10')?.otherParts === 10, 'parse 1:10');
assert(simplifyDilutionRatio(250, 750).label === '1:3', 'simplify 250:750');
assert(simplifyDilutionRatio(2.5, 7.5).label === '1:3', 'simplify decimals');

// From solvent reverse
{
  const input = {
    ...createEmptyInput(),
    mode: 'from-solvent' as const,
    ratioPreset: '1:4',
    volumeUnit: 'mL' as const,
    solventVolume: '800',
    finalVolume: '',
  };
  const r = calculateDilution(input)!;
  assert(approx(r.concentrateVolumeLiters, 0.2), 'solvent mode Vc');
  assert(approx(r.finalVolumeLiters, 1), 'solvent mode Vf');
}

// Worked example lock (SEO)
{
  const input = {
    ...createEmptyInput(),
    ...WORKED_EXAMPLE.inputs,
  };
  const example = calculateDilution(input);
  nodeAssert.ok(example);
  nodeAssert.equal(example.concentrateParts, WORKED_EXAMPLE.outputs.concentrateParts);
  nodeAssert.equal(example.otherParts, WORKED_EXAMPLE.outputs.otherParts);
  nodeAssert.ok(
    Math.abs(example.finalVolumeLiters - WORKED_EXAMPLE.outputs.finalVolumeLiters) < 1e-6,
  );
  nodeAssert.ok(
    Math.abs(example.concentrateVolumeLiters - WORKED_EXAMPLE.outputs.concentrateVolumeLiters) < 1e-6,
  );
  nodeAssert.ok(
    Math.abs(example.solventVolumeLiters - WORKED_EXAMPLE.outputs.solventVolumeLiters) < 1e-6,
  );
  nodeAssert.ok(
    Math.abs(example.concentratePercentage - WORKED_EXAMPLE.outputs.concentratePercentage) < 1e-6,
  );
  nodeAssert.ok(
    Math.abs(example.solventPercentage - WORKED_EXAMPLE.outputs.solventPercentage) < 1e-6,
  );
  nodeAssert.ok(
    Math.abs(example.dilutionFactor - WORKED_EXAMPLE.outputs.dilutionFactor) < 1e-6,
  );
  nodeAssert.equal(
    example.concentrateToSolventRatio,
    WORKED_EXAMPLE.outputs.concentrateToSolventRatio,
  );
  nodeAssert.equal(
    example.concentrateToFinalRatio,
    WORKED_EXAMPLE.outputs.concentrateToFinalRatio,
  );
}
