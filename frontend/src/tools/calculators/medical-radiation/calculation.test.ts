import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  ANNUAL_US_AVERAGE_MSV,
  NATURAL_BACKGROUND_MSV,
  calculateMedicalRadiation,
  computeTotalDoseMSv,
  formatPercentDisplay,
  formatPercentOfReference,
} from './calculation';
import { validateMedicalRadiationInput } from './validation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('Medical radiation calculation', () => {
  it('chest x-ray default: 0.1 mSv × 1 → 1.61% / 3.23%', () => {
    const result = calculateMedicalRadiation({
      effectiveDosePerExamMSv: 0.1,
      examCount: 1,
      examLabel: 'Chest x-ray (2 views)',
      procedureLabel: 'X-ray',
    });
    assert.ok(result);
    assert.equal(result!.totalDoseMSv, 0.1);
    assert.equal(
      formatPercentDisplay(formatPercentOfReference(0.1, ANNUAL_US_AVERAGE_MSV)),
      '1.61',
    );
    assert.equal(
      formatPercentDisplay(
        formatPercentOfReference(0.1, NATURAL_BACKGROUND_MSV),
      ),
      '3.23',
    );
    assert.equal(result!.formattedPercentAnnual, '1.61');
    assert.equal(result!.formattedPercentBackground, '3.23');
  });

  it('Omni example: brain CT 2 mSv × 2 → 64.52% / 129.03%', () => {
    const total = computeTotalDoseMSv(2, 2);
    assert.equal(total, 4);
    const result = calculateMedicalRadiation({
      effectiveDosePerExamMSv: 2,
      examCount: 2,
      examLabel: 'Brain CT (Standard)',
      procedureLabel: 'CT scan',
    });
    assert.ok(result);
    assert.equal(result!.formattedPercentAnnual, '64.52');
    assert.equal(result!.formattedPercentBackground, '129.03');
  });

  it('validates default input with immediate result', () => {
    const v = validateMedicalRadiationInput(createDefaultInput());
    assert.equal(v.isValid, true);
    assert.ok(v.result);
    assert.equal(v.result!.formattedTotalDose, '0.1');
  });

  it('rejects negative exam count', () => {
    const v = validateMedicalRadiationInput({
      ...createDefaultInput(),
      examCount: '-1',
    });
    assert.equal(v.isValid, false);
    assert.ok(v.errors.examCount);
  });

  it('custom exam requires positive dose', () => {
    const v = validateMedicalRadiationInput({
      procedure: 'xray',
      examId: 'custom',
      examCount: '2',
      customEffectiveDoseMSv: '',
    });
    assert.equal(v.isValid, false);
    assert.ok(v.errors.customEffectiveDoseMSv);
  });

  it('custom dose multiplies by count', () => {
    const v = validateMedicalRadiationInput({
      procedure: 'fluoroscopy',
      examId: 'custom',
      examCount: '3',
      customEffectiveDoseMSv: '2',
    });
    assert.equal(v.isValid, true);
    assert.equal(v.result!.totalDoseMSv, 6);
  });

  it('worked example literals match engine', () => {
    const example = calculateMedicalRadiation(WORKED_EXAMPLE.inputs);
    assert.ok(example);
    assert.ok(Math.abs(example.totalDoseMSv - WORKED_EXAMPLE.outputs.totalDoseMSv) < 1e-6);
    assert.ok(
      Math.abs(example.percentOfAnnualUS - WORKED_EXAMPLE.outputs.percentOfAnnualUS) < 1e-6,
    );
    assert.ok(
      Math.abs(
        example.percentOfNaturalBackground -
          WORKED_EXAMPLE.outputs.percentOfNaturalBackground,
      ) < 1e-6,
    );
    assert.equal(example.formattedTotalDose, WORKED_EXAMPLE.outputs.formattedTotalDose);
    assert.equal(
      example.formattedPercentAnnual,
      WORKED_EXAMPLE.outputs.formattedPercentAnnual,
    );
    assert.equal(
      example.formattedPercentBackground,
      WORKED_EXAMPLE.outputs.formattedPercentBackground,
    );
  });
});
