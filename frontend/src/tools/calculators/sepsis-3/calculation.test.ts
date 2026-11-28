import assert from 'node:assert/strict';
import { calculateSepsis3 } from './calculation';
import { validateSepsis3Input } from './validation';
import { createDefaultInput } from './types';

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

console.log('sepsis-3 calculation.test.ts: ok');
