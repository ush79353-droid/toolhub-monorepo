import assert from 'node:assert/strict';
import { calculateLrinec } from './calculation';
import { createDefaultInput } from './types';

// Screenshot-like: CRP ≥150 only → 4, low risk
{
  const r = calculateLrinec(createDefaultInput());
  assert.equal(r.totalScore, 4);
  assert.equal(r.risk, 'low');
}

// Boundaries: CRP 150 band is ge150
assert.equal(
  calculateLrinec({ ...createDefaultInput(), crp: 'lt150' }).totalScore,
  0,
);

// WBC bands
assert.equal(
  calculateLrinec({ ...createDefaultInput(), crp: 'lt150', wbc: '15to25' })
    .totalScore,
  1,
);
assert.equal(
  calculateLrinec({ ...createDefaultInput(), crp: 'lt150', wbc: 'gt25' })
    .totalScore,
  2,
);

// Max score path
{
  const r = calculateLrinec({
    crp: 'ge150',
    wbc: 'gt25',
    hemoglobin: 'lt11',
    sodium: 'lt135',
    creatinine: 'gt16',
    glucose: 'gt180',
  });
  assert.equal(r.totalScore, 4 + 2 + 2 + 2 + 2 + 1);
  assert.equal(r.risk, 'high');
}

// Risk cut points
assert.equal(calculateLrinec(createDefaultInput()).risk, 'low'); // 4
assert.equal(
  calculateLrinec({
    ...createDefaultInput(),
    sodium: 'lt135',
  }).totalScore,
  6,
);

console.log('lrinec calculation.test.ts: ok');
