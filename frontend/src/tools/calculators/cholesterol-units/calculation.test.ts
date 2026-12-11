import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  cholMgToMmol,
  cholMmolToMg,
  formatConcentration,
  trigMgToMmol,
  trigMmolToMg,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('Cholesterol unit conversion', () => {
  it('matches screenshot 200 mg/dL → ~5.172 mmol/L', () => {
    const mmol = cholMgToMmol(200);
    assert.ok(Math.abs(mmol - 5.172) < 0.001);
    assert.equal(formatConcentration(mmol), '5.172');
  });

  it('round-trips cholesterol', () => {
    const mg = 185;
    assert.ok(Math.abs(cholMmolToMg(cholMgToMmol(mg)) - mg) < 1e-9);
  });

  it('uses distinct triglyceride factor 88.57', () => {
    const mmol = trigMgToMmol(885.7);
    assert.ok(Math.abs(mmol - 10) < 1e-9);
    assert.ok(Math.abs(trigMmolToMg(2) - 177.14) < 1e-9);
  });

  it('zero maps to zero', () => {
    assert.equal(cholMgToMmol(0), 0);
    assert.equal(trigMgToMmol(0), 0);
  });
});

{
  const mmol = cholMgToMmol(WORKED_EXAMPLE.inputs.mgDl);
  assert.ok(Math.abs(mmol - WORKED_EXAMPLE.outputs.mmol) < 1e-6);
  assert.equal(formatConcentration(mmol), WORKED_EXAMPLE.outputs.display);
}
