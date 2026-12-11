import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateCigaretteButts } from './calculation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('calculateCigaretteButts', () => {
  it('default regular cleanup → ~6522 butts/year and ~38.4 L containers', () => {
    const r = calculateCigaretteButts(createDefaultInput());
    assert.equal(r.buttsCollected, 6522);
    assert.equal(r.containersFilled, 38.4);
    assert.equal(r.waterSavedL, 5218);
    assert.equal(r.childrenHospitalizationProxy, 1087);
    assert.equal(r.dogsFatalProxy, 188);
  });

  it('once mode: 20 min × 375/h × 1 person → 125 butts', () => {
    const r = calculateCigaretteButts({
      ...createDefaultInput(),
      mode: 'once',
    });
    assert.equal(r.buttsCollected, 125);
  });
});

{
  const example = calculateCigaretteButts({ ...WORKED_EXAMPLE.inputs });
  assert.equal(example.buttsCollected, WORKED_EXAMPLE.outputs.buttsCollected);
  assert.ok(
    Math.abs(example.containersFilled - WORKED_EXAMPLE.outputs.containersFilled) < 1e-6,
  );
  assert.equal(example.waterSavedL, WORKED_EXAMPLE.outputs.waterSavedL);
  assert.ok(
    Math.abs(example.plasticPreventedKg - WORKED_EXAMPLE.outputs.plasticPreventedKg) < 1e-6,
  );
  assert.equal(
    example.childrenHospitalizationProxy,
    WORKED_EXAMPLE.outputs.childrenHospitalizationProxy,
  );
  assert.equal(example.dogsFatalProxy, WORKED_EXAMPLE.outputs.dogsFatalProxy);
  assert.equal(example.periodLabel, WORKED_EXAMPLE.outputs.periodLabel);
}
