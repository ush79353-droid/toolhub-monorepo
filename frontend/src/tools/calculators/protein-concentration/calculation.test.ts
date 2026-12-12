import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateProteinConcentration } from './calculation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('protein concentration', () => {
  it('IgG defaults A=1 → 0.714286 mg/mL', () => {
    const r = calculateProteinConcentration(createDefaultInput());
    assert.equal(r.concentrationMgPerMl, 0.714286);
    assert.equal(r.molarConcentrationUM, 4.762);
  });

  it('scales with dilution factor', () => {
    const r = calculateProteinConcentration({
      ...createDefaultInput(),
      dilutionFactor: '5',
    });
    assert.equal(r.concentrationMgPerMl, 3.571429);
  });

  it('rejects zero pathlength', () => {
    assert.throws(() =>
      calculateProteinConcentration({
        ...createDefaultInput(),
        pathlengthCm: '0',
      }),
    );
  });

  it('WORKED_EXAMPLE lock', () => {
    const example = calculateProteinConcentration({ ...WORKED_EXAMPLE.inputs });
    assert.equal(
      example.concentrationMgPerMl,
      WORKED_EXAMPLE.outputs.concentrationMgPerMl,
    );
    assert.equal(
      example.molarConcentrationUM,
      WORKED_EXAMPLE.outputs.molarConcentrationUM,
    );
  });
});
