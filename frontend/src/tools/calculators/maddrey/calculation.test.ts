import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  BILIRUBIN_UMOL_PER_MG_DL,
  bilirubinToMgDl,
  calculateMaddrey,
  computeMdf,
  MDF_SEVERE_THRESHOLD,
} from './calculation';
import { validateMaddreyInput } from './validation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('Maddrey MDF math', () => {
  it('matches screenshot fixture PT14 control12 bili2 → 11.2', () => {
    const mdf = computeMdf(14, 12, 2);
    assert.equal(mdf, 11.2);
    const result = calculateMaddrey({
      patientPtSec: 14,
      controlPtSec: 12,
      bilirubin: 2,
      bilirubinUnit: 'mg/dL',
    });
    assert.ok(result);
    assert.equal(result!.formattedMdf, '11.2');
    assert.equal(result!.aboveThreshold, false);
  });

  it('converts µmol/L bilirubin equivalently', () => {
    const umol = 2 * BILIRUBIN_UMOL_PER_MG_DL;
    assert.equal(bilirubinToMgDl(umol, 'umol/L'), 2);
    const a = calculateMaddrey({
      patientPtSec: 14,
      controlPtSec: 12,
      bilirubin: 2,
      bilirubinUnit: 'mg/dL',
    });
    const b = calculateMaddrey({
      patientPtSec: 14,
      controlPtSec: 12,
      bilirubin: umol,
      bilirubinUnit: 'umol/L',
    });
    assert.ok(a && b);
    assert.equal(a!.mdf, b!.mdf);
  });

  it('marks MDF > 32 as above threshold (not ≥)', () => {
    // 4.6*(20-12)+0 = 36.8
    const above = calculateMaddrey({
      patientPtSec: 20,
      controlPtSec: 12,
      bilirubin: 0,
      bilirubinUnit: 'mg/dL',
    });
    assert.ok(above);
    assert.equal(above!.aboveThreshold, true);
    assert.ok(above!.mdf > MDF_SEVERE_THRESHOLD);

    // Exactly 32: 4.6*(x-12)+b = 32 → use bili to hit exactly
    // 4.6*4 + 13.6 = 18.4+13.6 = 32 with PT 16 control 12
    const at = calculateMaddrey({
      patientPtSec: 16,
      controlPtSec: 12,
      bilirubin: 13.6,
      bilirubinUnit: 'mg/dL',
    });
    assert.ok(at);
    assert.equal(at!.mdf, 32);
    assert.equal(at!.aboveThreshold, false);
  });

  it('allows PT below control (negative PT delta)', () => {
    const result = calculateMaddrey({
      patientPtSec: 10,
      controlPtSec: 12,
      bilirubin: 2,
      bilirubinUnit: 'mg/dL',
    });
    assert.ok(result);
    assert.equal(result!.mdf, 4.6 * (10 - 12) + 2);
  });
});

describe('Maddrey validation', () => {
  it('blank defaults → empty', () => {
    const v = validateMaddreyInput(createDefaultInput());
    assert.equal(v.result, null);
    assert.deepEqual(v.errors, {});
  });

  it('rejects nonpositive control PT', () => {
    const v = validateMaddreyInput({
      patientPtSec: '14',
      controlPtSec: '0',
      bilirubin: '2',
      bilirubinUnit: 'mg/dL',
    });
    assert.equal(v.result, null);
    assert.ok(v.errors.controlPtSec);
  });
});

describe('WORKED_EXAMPLE lock', () => {
  it('matches engine outputs', () => {
    const worked = calculateMaddrey(WORKED_EXAMPLE.inputs);
    assert.ok(worked);
    assert.equal(worked!.mdf, WORKED_EXAMPLE.outputs.mdf);
    assert.equal(worked!.formattedMdf, WORKED_EXAMPLE.outputs.formattedMdf);
    assert.equal(worked!.aboveThreshold, WORKED_EXAMPLE.outputs.aboveThreshold);
  });
});
