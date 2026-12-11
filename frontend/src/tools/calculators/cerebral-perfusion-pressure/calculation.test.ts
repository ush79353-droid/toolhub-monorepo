/**
 * Cerebral Perfusion Pressure — assert-based engine check (no test framework).
 * Run: npx tsx src/tools/calculators/cerebral-perfusion-pressure/calculation.test.ts
 */
import assert from 'node:assert/strict';
import {
  AGE_REFERENCE_BANDS,
  approximateMapFromBloodPressure,
  calculateCerebralPerfusionPressure,
  formatPressureMmHg,
} from './calculation';
import { createExampleInput, createEmptyInput } from './types';
import { validateCerebralPerfusionPressureInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function check(cond: unknown, msg: string): asserts cond {
  if (!cond) throw new Error(msg);
}

// Prompt fixture: 90 − 15 = 75
{
  const v = validateCerebralPerfusionPressureInput(createExampleInput());
  check(v.isValid && v.result != null, 'example valid');
  check(v.result!.cppMmHg === 75, `expected 75 got ${v.result!.cppMmHg}`);
  check(v.result!.mapSource === 'measured', 'measured MAP');
  check(v.result!.ageGroup === '18+', 'adult default');
  check(v.result!.referenceLowMmHg === 60, 'adult low band');
  check(v.result!.referenceHighMmHg === 80, 'adult high band');
}

// Blank / missing ICP → inactive
{
  const v = validateCerebralPerfusionPressureInput({
    ...createExampleInput(),
    icpMmHg: '',
  });
  check(!v.isValid && v.result == null, 'missing ICP inactive');
}

// Empty defaults inactive
{
  const v = validateCerebralPerfusionPressureInput(createEmptyInput());
  check(!v.isValid && v.result == null, 'empty inactive');
}

// MAP from SBP/DBP: (120 + 2×80)/3 = 280/3 ≈ 93.333…
{
  const map = approximateMapFromBloodPressure(120, 80);
  check(map != null && Math.abs(map - 280 / 3) < 1e-9, 'MAP formula');
  const v = validateCerebralPerfusionPressureInput({
    ageGroup: '18+',
    calculateMap: true,
    mapMmHg: '',
    sbpMmHg: '120',
    dbpMmHg: '80',
    icpMmHg: '10',
  });
  check(v.isValid && v.result != null, 'calculated MAP valid');
  check(v.result!.mapSource === 'calculated', 'calculated source');
  check(
    Math.abs(v.result!.cppMmHg - (280 / 3 - 10)) < 1e-9,
    `cpp from calculated MAP got ${v.result!.cppMmHg}`
  );
}

// SBP < DBP rejected
{
  const v = validateCerebralPerfusionPressureInput({
    ageGroup: '18+',
    calculateMap: true,
    mapMmHg: '',
    sbpMmHg: '80',
    dbpMmHg: '120',
    icpMmHg: '10',
  });
  check(!v.isValid && v.errors.form, 'SBP < DBP error');
}

// Pediatric age band changes interpretation only
{
  const r = calculateCerebralPerfusionPressure({
    ageGroup: '0-5',
    mapMmHg: 90,
    icpMmHg: 15,
    mapSource: 'measured',
  });
  check(r.cppMmHg === 75, 'same arithmetic');
  check(r.referenceLowMmHg === 30 && r.referenceHighMmHg === 40, '0-5 band');
  check(AGE_REFERENCE_BANDS['6-11'].low === 35, '6-11 low');
  check(AGE_REFERENCE_BANDS['12-17'].high === 60, '12-17 high');
}

// Formatting
check(formatPressureMmHg(75) === '75', 'int format');
check(formatPressureMmHg(93.333333) === '93.33', '2dp format');

// Non-finite rejected
{
  const v = validateCerebralPerfusionPressureInput({
    ...createExampleInput(),
    mapMmHg: 'NaN',
  });
  check(!v.isValid && v.errors.mapMmHg, 'NaN MAP');
}

{
  const r = calculateCerebralPerfusionPressure(WORKED_EXAMPLE.inputs);
  assert.equal(r.mapMmHg, WORKED_EXAMPLE.outputs.mapMmHg);
  assert.equal(r.icpMmHg, WORKED_EXAMPLE.outputs.icpMmHg);
  assert.equal(r.cppMmHg, WORKED_EXAMPLE.outputs.cppMmHg);
  assert.equal(r.mapSource, WORKED_EXAMPLE.outputs.mapSource);
  assert.equal(r.formattedMap, WORKED_EXAMPLE.outputs.formattedMap);
  assert.equal(r.formattedIcp, WORKED_EXAMPLE.outputs.formattedIcp);
  assert.equal(r.formattedCpp, WORKED_EXAMPLE.outputs.formattedCpp);
  assert.equal(r.ageGroup, WORKED_EXAMPLE.outputs.ageGroup);
  assert.equal(r.referenceBandLabel, WORKED_EXAMPLE.outputs.referenceBandLabel);
  assert.equal(r.referenceLowMmHg, WORKED_EXAMPLE.outputs.referenceLowMmHg);
  assert.equal(r.referenceHighMmHg, WORKED_EXAMPLE.outputs.referenceHighMmHg);
}

console.log('cerebral-perfusion-pressure calculation.test.ts: ok');
