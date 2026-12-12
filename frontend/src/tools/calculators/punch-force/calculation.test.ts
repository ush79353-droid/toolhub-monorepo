import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculatePunchForce } from './calculation';
import { MATERIAL_SHEAR_MPA } from './types';
import { validatePunchForceInput } from './validation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('punch-force', () => {
  it('defaults Al6061-O shear to 82.7 MPa', () => {
    assert.equal(MATERIAL_SHEAR_MPA['Al6061-O'], 82.7);
  });

  it('computes F = P*t*S for circular hole example', () => {
    // Independent: 31.42 × 1.5 × 82.7 = 3897.651 → 3897.65 N
    const r = calculatePunchForce({
      perimeterMm: 31.42,
      thicknessMm: 1.5,
      shearMpa: 82.7,
    });
    assert.equal(r.forceN, 3897.65);
  });

  it('matches Omni Al7075-T6 walkthrough 15×5×331', () => {
    const r = calculatePunchForce({
      perimeterMm: 15,
      thicknessMm: 5,
      shearMpa: 331,
    });
    assert.equal(r.forceN, 24825);
  });

  it('fills preset shear and rejects blank perimeter', () => {
    const blank = validatePunchForceInput(createDefaultInput());
    assert.equal(blank.isValid, false);

    const ok = validatePunchForceInput({
      ...createDefaultInput(),
      perimeterMm: '10',
      thicknessMm: '2',
      material: 'Al7075-T6',
      shearMpa: '',
    });
    assert.equal(ok.isValid, true);
    assert.equal(ok.result?.shearMpa, 331);
    assert.equal(ok.result?.forceN, 6620);
  });

  it('worked example matches engine', () => {
    const example = calculatePunchForce(WORKED_EXAMPLE.inputs);
    assert.equal(example.forceN, WORKED_EXAMPLE.outputs.forceN);
    assert.equal(example.forceKN, WORKED_EXAMPLE.outputs.forceKN);
    assert.equal(example.shearedAreaMm2, WORKED_EXAMPLE.outputs.shearedAreaMm2);
  });
});
