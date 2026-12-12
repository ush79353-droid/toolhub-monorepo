import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateWhatGradeWasIInYear,
  classOfGradeInYear,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateWhatGradeWasIInYear } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('what-grade-was-i-in-year-calculator', () => {
  it('K 2016 → 2016 Kindergarten', () => {
    const r = calculateWhatGradeWasIInYear({
      startingGradeId: 'kindergarten',
      schoolYearBeginning: 2016,
      yearOfInterest: 2016,
    });
    assert.equal(r.gradeLabel, 'Kindergarten');
    assert.equal(r.status, 'in_grade');
  });

  it('K 2016 → 2017 = 1st Grade', () => {
    const r = calculateWhatGradeWasIInYear({
      startingGradeId: 'kindergarten',
      schoolYearBeginning: 2016,
      yearOfInterest: 2017,
    });
    assert.equal(r.gradeLabel, '1st Grade');
  });

  it('K 2016 → 2020 = 4th; 2024 = 8th (elapsed = year − start)', () => {
    // 2020 − 2016 = 4 → index 4 = 4th Grade (not inclusive off-by-one).
    assert.equal(
      calculateWhatGradeWasIInYear({
        startingGradeId: 'kindergarten',
        schoolYearBeginning: 2016,
        yearOfInterest: 2020,
      }).gradeLabel,
      '4th Grade'
    );
    assert.equal(
      calculateWhatGradeWasIInYear({
        startingGradeId: 'kindergarten',
        schoolYearBeginning: 2016,
        yearOfInterest: 2024,
      }).gradeLabel,
      '8th Grade'
    );
  });


  it('K 2016 → HS years Freshman–Senior', () => {
    const freshman = calculateWhatGradeWasIInYear({
      startingGradeId: 'kindergarten',
      schoolYearBeginning: 2016,
      yearOfInterest: 2025,
    });
    assert.equal(freshman.gradeLabel, '9th Grade');
    assert.equal(freshman.hsClassification, 'Freshman');

    assert.equal(
      calculateWhatGradeWasIInYear({
        startingGradeId: 'kindergarten',
        schoolYearBeginning: 2016,
        yearOfInterest: 2026,
      }).hsClassification,
      'Sophomore'
    );
    assert.equal(
      calculateWhatGradeWasIInYear({
        startingGradeId: 'kindergarten',
        schoolYearBeginning: 2016,
        yearOfInterest: 2027,
      }).hsClassification,
      'Junior'
    );
    assert.equal(
      calculateWhatGradeWasIInYear({
        startingGradeId: 'kindergarten',
        schoolYearBeginning: 2016,
        yearOfInterest: 2028,
      }).hsClassification,
      'Senior'
    );
  });

  it('1st Grade 2010 → 2015 = 6th Grade', () => {
    const r = calculateWhatGradeWasIInYear({
      startingGradeId: '1',
      schoolYearBeginning: 2010,
      yearOfInterest: 2015,
    });
    assert.equal(r.gradeLabel, '6th Grade');
  });

  it('before start → not started', () => {
    const r = calculateWhatGradeWasIInYear({
      startingGradeId: 'kindergarten',
      schoolYearBeginning: 2016,
      yearOfInterest: 2014,
    });
    assert.equal(r.status, 'not_started');
    assert.equal(r.primaryLabel, 'Not yet started school');
  });

  it('after 12th → completed', () => {
    const r = calculateWhatGradeWasIInYear({
      startingGradeId: 'kindergarten',
      schoolYearBeginning: 2016,
      yearOfInterest: 2030,
    });
    assert.equal(r.status, 'completed');
    assert.equal(r.gradeLabel, 'Completed 12th Grade');
  });

  it('evaluate requires year of interest', () => {
    const { errors, result } = evaluateWhatGradeWasIInYear(
      createEmptyInput(),
      2026
    );
    assert.ok(errors.yearOfInterest);
    assert.equal(result, null);
  });

  it('evaluate K 2016 → 2024', () => {
    const { result } = evaluateWhatGradeWasIInYear(
      {
        startingGradeId: 'kindergarten',
        schoolYearBeginning: '2016',
        yearOfInterest: '2024',
      },
      2026
    );
    assert.ok(result);
    assert.equal(result!.gradeLabel, '8th Grade');
  });

  it('class of helper: class of 2029 in 2025 = 9th', () => {
    const g = classOfGradeInYear(2029, 2025);
    assert.ok(g);
    assert.equal(g!.label, '9th Grade');
    assert.equal(classOfGradeInYear(2029, 2028)?.label, '12th Grade');
  });

  it('locks WORKED_EXAMPLE to calculateWhatGradeWasIInYear', () => {
    const r = calculateWhatGradeWasIInYear(WORKED_EXAMPLE.inputs);
    assert.equal(r.yearsElapsed, WORKED_EXAMPLE.outputs.yearsElapsed);
    assert.equal(r.gradeLabel, WORKED_EXAMPLE.outputs.gradeLabel);
    assert.equal(r.primaryLabel, WORKED_EXAMPLE.outputs.primaryLabel);
    assert.equal(r.status, WORKED_EXAMPLE.outputs.status);
  });
});

