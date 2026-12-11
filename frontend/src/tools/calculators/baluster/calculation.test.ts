import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateBaluster,
  calculateBalustersNeeded,
  lengthToMeters,
} from './calculation';
import { createDefaultInput } from './types';
import { validateBalusterInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('Omni baluster fixture', () => {
  it('20 ft · 5 posts × 2 in · bal 2 in · gap 3 in → 46', () => {
    const railing = lengthToMeters(20, 'ft');
    const postW = lengthToMeters(2, 'in');
    const balW = lengthToMeters(2, 'in');
    const gap = lengthToMeters(3, 'in');
    assert.equal(calculateBalustersNeeded(railing, 5, postW, balW, gap), 46);

    const r = calculateBaluster({
      railingLength: 20,
      railingUnit: 'ft',
      postCount: 5,
      postWidth: 2,
      postUnit: 'in',
      balusterWidth: 2,
      balusterUnit: 'in',
      spacing: 3,
      spacingUnit: 'in',
    });
    assert.equal(r.balustersNeeded, 46);
    assert.equal(r.spacingWarning, null);
  });

  it('warns when spacing > 4 in', () => {
    const r = calculateBaluster({
      railingLength: 10,
      railingUnit: 'ft',
      postCount: 2,
      postWidth: 4,
      postUnit: 'in',
      balusterWidth: 2,
      balusterUnit: 'in',
      spacing: 5,
      spacingUnit: 'in',
    });
    assert.ok(r.spacingWarning);
  });
});

describe('validation', () => {
  it('blank → no result', () => {
    assert.equal(validateBalusterInput(createDefaultInput()).result, null);
  });
});

const worked = calculateBaluster(WORKED_EXAMPLE.inputs);
assert.ok(Math.abs(worked.clearLengthM - WORKED_EXAMPLE.outputs.clearLengthM) < 1e-6);
assert.ok(Math.abs(worked.unitPitchM - WORKED_EXAMPLE.outputs.unitPitchM) < 1e-6);
assert.equal(worked.balustersNeeded, WORKED_EXAMPLE.outputs.balustersNeeded);
assert.equal(worked.spacingWarning, WORKED_EXAMPLE.outputs.spacingWarning);
