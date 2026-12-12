import assert from 'node:assert/strict';
import { calculatePeptide, toMcg } from './calculation';
import { createEmptyInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(toMcg(5, 'mg'), 5000);
assert.equal(toMcg(250, 'mcg'), 250);

// 5 mg in 1 mL; dose 250 mcg; U-100 → 5 units
{
  const input = createEmptyInput();
  input.vialMassText = '5';
  input.vialMassUnit = 'mg';
  input.diluentMlText = '1';
  input.doseText = '250';
  input.doseUnit = 'mcg';
  input.syringeUnitsPerMlText = '100';
  const r = calculatePeptide(input);
  assert.ok(r.concentrationMcgPerMl != null);
  assert.equal(r.concentrationMcgPerMl, 5000);
  assert.ok(r.drawVolumeMl != null);
  assert.ok(Math.abs(r.drawVolumeMl - 0.05) < 1e-9);
  assert.ok(r.syringeUnits != null);
  assert.ok(Math.abs(r.syringeUnits - 5) < 1e-9);
}

// Unknown / missing scale → no units
{
  const input = createEmptyInput();
  input.vialMassText = '5';
  input.diluentMlText = '1';
  input.doseText = '250';
  input.syringeUnitsPerMlText = '';
  const r = calculatePeptide(input);
  assert.equal(r.syringeUnits, null);
}

// Dose exceeds vial
{
  const input = createEmptyInput();
  input.vialMassText = '1';
  input.vialMassUnit = 'mg';
  input.diluentMlText = '1';
  input.doseText = '2000';
  input.doseUnit = 'mcg';
  input.syringeUnitsPerMlText = '100';
  const r = calculatePeptide(input);
  assert.equal(r.syringeUnits, null);
  assert.match(r.statusHeadline, /exceeds/i);
}

{
  const input = createEmptyInput();
  input.vialMassText = WORKED_EXAMPLE.inputs.vialMassText;
  input.vialMassUnit = WORKED_EXAMPLE.inputs.vialMassUnit;
  input.diluentMlText = WORKED_EXAMPLE.inputs.diluentMlText;
  input.doseText = WORKED_EXAMPLE.inputs.doseText;
  input.doseUnit = WORKED_EXAMPLE.inputs.doseUnit;
  input.syringeUnitsPerMlText = WORKED_EXAMPLE.inputs.syringeUnitsPerMlText;
  const r = calculatePeptide(input);
  assert.equal(
    r.concentrationMcgPerMl,
    WORKED_EXAMPLE.outputs.concentrationMcgPerMl,
  );
  assert.ok(r.drawVolumeMl != null);
  assert.ok(
    Math.abs(r.drawVolumeMl! - WORKED_EXAMPLE.outputs.drawVolumeMl) < 1e-6,
  );
  assert.ok(r.syringeUnits != null);
  assert.ok(
    Math.abs(r.syringeUnits! - WORKED_EXAMPLE.outputs.syringeUnits) < 1e-6,
  );
  assert.equal(r.formattedUnits, WORKED_EXAMPLE.outputs.formattedUnits);
}

console.log('peptide calculation.test.ts: ok');
