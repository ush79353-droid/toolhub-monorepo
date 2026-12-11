import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateLille,
  computeLinearPredictorR,
  lilleFromR,
  LILLE_POOR_RESPONSE_CUTOFF,
  renalInsufficiencyFlag,
} from './calculation';
import { validateLilleInput } from './validation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('Lille math', () => {
  it('matches independent fixture age50 PT20 Cr1 Alb25 bili200→150', () => {
    // Hand-computed R:
    // 3.19 - 0.101*50 + 0.147*25 + 0.0165*(200-150) - 0 - 0.0065*200 - 0.0096*20
    // = 3.19 - 5.05 + 3.675 + 0.825 - 1.3 - 0.192 = 1.148
    const r = computeLinearPredictorR({
      ageYears: 50,
      albuminGL: 25,
      bilirubinDay0Umol: 200,
      bilirubinDay7Umol: 150,
      renal: 0,
      ptSec: 20,
    });
    assert.ok(Math.abs(r - 1.148) < 1e-9);
    const score = lilleFromR(r);
    const expected = Math.exp(-1.148) / (1 + Math.exp(-1.148));
    assert.ok(Math.abs(score - expected) < 1e-12);

    const result = calculateLille({
      ageYears: 50,
      ptSec: 20,
      creatinine: 1,
      creatinineUnit: 'mg/dL',
      albumin: 25,
      albuminUnit: 'g/L',
      bilirubinDay0: 200,
      bilirubinDay7: 150,
      bilirubinUnit: 'umol/L',
    });
    assert.ok(result);
    assert.equal(result!.renalInsufficiency, 0);
    assert.ok(result!.score < LILLE_POOR_RESPONSE_CUTOFF);
  });

  it('flags renal insufficiency only when Cr > 1.3 mg/dL', () => {
    assert.equal(renalInsufficiencyFlag(1.3), 0);
    assert.equal(renalInsufficiencyFlag(1.3000001), 1);
    assert.equal(renalInsufficiencyFlag(1.29), 0);
  });

  it('unit equivalence for creatinine / albumin / bilirubin', () => {
    const base = calculateLille({
      ageYears: 50,
      ptSec: 20,
      creatinine: 1.5,
      creatinineUnit: 'mg/dL',
      albumin: 2.5,
      albuminUnit: 'g/dL',
      bilirubinDay0: 200 / 17.1,
      bilirubinDay7: 150 / 17.1,
      bilirubinUnit: 'mg/dL',
    });
    const alt = calculateLille({
      ageYears: 50,
      ptSec: 20,
      creatinine: 1.5 * 88.4,
      creatinineUnit: 'umol/L',
      albumin: 25,
      albuminUnit: 'g/L',
      bilirubinDay0: 200,
      bilirubinDay7: 150,
      bilirubinUnit: 'umol/L',
    });
    assert.ok(base && alt);
    assert.ok(Math.abs(base!.score - alt!.score) < 1e-9);
    assert.equal(base!.renalInsufficiency, 1);
  });

  it('handles zero bilirubin change', () => {
    const r = computeLinearPredictorR({
      ageYears: 40,
      albuminGL: 30,
      bilirubinDay0Umol: 100,
      bilirubinDay7Umol: 100,
      renal: 0,
      ptSec: 15,
    });
    assert.ok(Number.isFinite(lilleFromR(r)));
  });

  it('locks WORKED_EXAMPLE outputs', () => {
    const example = calculateLille({ ...WORKED_EXAMPLE.inputs });
    assert.ok(example);
    assert.ok(Math.abs(example!.score - WORKED_EXAMPLE.outputs.score) < 1e-6);
    assert.equal(example!.formattedScore, WORKED_EXAMPLE.outputs.formattedScore);
    assert.ok(
      Math.abs(example!.linearPredictorR - WORKED_EXAMPLE.outputs.linearPredictorR) < 1e-6,
    );
    assert.equal(example!.renalInsufficiency, WORKED_EXAMPLE.outputs.renalInsufficiency);
  });
});

describe('Lille validation', () => {
  it('blank → empty', () => {
    const v = validateLilleInput(createDefaultInput());
    assert.equal(v.result, null);
  });

  it('rejects incomplete sets', () => {
    const v = validateLilleInput({
      ...createDefaultInput(),
      ageYears: '50',
    });
    assert.equal(v.result, null);
    assert.ok(v.errors.ptSec);
  });
});
