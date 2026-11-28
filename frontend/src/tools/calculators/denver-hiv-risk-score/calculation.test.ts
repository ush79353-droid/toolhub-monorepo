import assert from 'node:assert/strict';
import { calculateDenverHivRiskScore } from './calculation';
import { createDefaultInput, createEmptyInput } from './types';

// Screenshot fixture → 37 moderate 0.99%
{
  const r = calculateDenverHivRiskScore(createDefaultInput());
  assert.equal(r.score, 37);
  assert.equal(r.riskLevel, 'moderate');
  assert.equal(r.prevalencePercent, 0.99);
}

// Neither / omitted race
{
  const r = calculateDenverHivRiskScore({
    ...createEmptyInput(),
    ageBand: 'a33to46',
    sex: 'male',
    sexualPractice: 'receptiveAnal',
    otherRisk: 'neither',
    race: '',
  });
  assert.equal(r.score, 12 + 21 + 8);
}

// Thresholds 20|30|40|50
{
  assert.equal(calculateDenverHivRiskScore({
    ageBand: 'lt22', sex: 'female', sexualPractice: 'none', otherRisk: 'neither', race: '',
  }).riskLevel, 'very low');
}

console.log('denver-hiv-risk-score calculation.test.ts: ok');
