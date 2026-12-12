import assert from 'node:assert/strict';
import { calculateSepsis3 } from './calculation';
import { validateSepsis3Input } from './validation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(
  calculateSepsis3({
    qsofaHigh: true,
    sofaHigh: false,
    vasopressors: false,
    lactateHigh: false,
  }).classification,
  'not_sepsis',
);

assert.equal(
  calculateSepsis3({
    qsofaHigh: false,
    sofaHigh: true,
    vasopressors: false,
    lactateHigh: false,
  }).classification,
  'sepsis',
);

assert.equal(
  calculateSepsis3({
    qsofaHigh: true,
    sofaHigh: true,
    vasopressors: true,
    lactateHigh: true,
  }).classification,
  'septic_shock_possible',
);

// Lactate exactly 2 → ≤2 → not high
assert.equal(
  calculateSepsis3({
    qsofaHigh: true,
    sofaHigh: true,
    vasopressors: true,
    lactateHigh: false,
  }).classification,
  'sepsis',
);

assert.equal(validateSepsis3Input(createDefaultInput()).result, null);

{
  const example = calculateSepsis3({
    qsofaHigh: WORKED_EXAMPLE.inputs.qsofaHigh,
    sofaHigh: WORKED_EXAMPLE.inputs.sofaHigh,
    vasopressors: WORKED_EXAMPLE.inputs.vasopressors,
    lactateHigh: WORKED_EXAMPLE.inputs.lactateHigh,
  });
  assert.equal(example.classification, WORKED_EXAMPLE.outputs.classification);
  assert.equal(example.headline, WORKED_EXAMPLE.outputs.headline);
}

console.log('sepsis-3 calculation.test.ts: ok');
