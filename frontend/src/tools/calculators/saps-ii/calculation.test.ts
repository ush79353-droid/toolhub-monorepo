import assert from 'node:assert/strict';
import {
  agePoints,
  admissionPoints,
  bunMgDlToUreaMmol,
  calculateSapsIi,
  sapsIiMortalityPercent,
  ureaMmolPoints,
} from './calculation';
import { validateSapsIiInput } from './validation';
import { createDefaultInput } from './types';

assert.equal(agePoints(35), 0);
assert.equal(agePoints(45), 7);
assert.equal(admissionPoints('scheduled'), 0);
assert.equal(admissionPoints('medical'), 6);

assert.equal(ureaMmolPoints(9.9), 0);
assert.equal(ureaMmolPoints(10), 6);
assert.equal(ureaMmolPoints(30), 10);
assert.ok(Math.abs(bunMgDlToUreaMmol(28) - 10) < 0.05);
assert.equal(ureaMmolPoints(bunMgDlToUreaMmol(28)), 6);

// Positive score: age 80 (18) + medical (6) + rest zeros → 24
const scored = calculateSapsIi({
  age: 80,
  hr: 80,
  sbp: 120,
  tempC: 37,
  gcs: 15,
  ventilated: false,
  pao2Fio2: null,
  urineMlDay: 1500,
  ureaMmol: 5,
  sodium: 140,
  potassium: 4,
  bicarbonate: 24,
  bilirubinMgDl: 1,
  wbc: 8,
  chronic: 'none',
  admission: 'medical',
});
assert.equal(scored.totalScore, 24);
assert.ok(scored.mortalityPercent > 0);

const m0 = sapsIiMortalityPercent(0);
assert.ok(m0 >= 0 && m0 < 5);

assert.equal(createDefaultInput().admission, 'scheduled');
assert.equal(validateSapsIiInput(createDefaultInput()).result, null);

console.log('saps-ii calculation.test.ts: ok');
