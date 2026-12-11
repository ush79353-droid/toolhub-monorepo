import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateAchFromCfm,
  calculateAirChangesPerHour,
  roundAch,
} from './calculation';
import { createDefaultInput } from './types';
import { validateAchInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('ACH formulas', () => {
  it('CFM form: 100 CFM, 200 ft², 8 ft → 3.75', () => {
    assert.equal(calculateAchFromCfm(100, 200, 8), 3.75);
  });

  it('metric m³/min: 10 m³/min, 40 m², 2.5 m → 6', () => {
    const r = calculateAirChangesPerHour({
      area: 40,
      areaUnit: 'sqm',
      height: 2.5,
      heightUnit: 'm',
      airflow: 10,
      volumeUnit: 'm3',
      timeUnit: 'min',
    });
    assert.equal(r.ach, 6);
  });

  it('imperial via SI path matches CFM shortcut', () => {
    const r = calculateAirChangesPerHour({
      area: 200,
      areaUnit: 'sqft',
      height: 8,
      heightUnit: 'ft',
      airflow: 100,
      volumeUnit: 'ft3',
      timeUnit: 'min',
    });
    assert.equal(roundAch(r.ach), 3.75);
  });

  it('per-hour airflow needs no ×60', () => {
    const r = calculateAirChangesPerHour({
      area: 40,
      areaUnit: 'sqm',
      height: 2.5,
      heightUnit: 'm',
      airflow: 600,
      volumeUnit: 'm3',
      timeUnit: 'h',
    });
    assert.equal(r.ach, 6);
  });
});

describe('validation', () => {
  it('blank → no result', () => {
    assert.equal(validateAchInput(createDefaultInput()).result, null);
  });

  it('valid metric input', () => {
    const v = validateAchInput({
      ...createDefaultInput(),
      area: '40',
      height: '2.5',
      airflow: '10',
    });
    assert.ok(v.result);
    assert.equal(v.result!.ach, 6);
  });
});

const worked = calculateAirChangesPerHour(WORKED_EXAMPLE.inputs);
assert.equal(worked.volumeCubicMeters, WORKED_EXAMPLE.outputs.volumeCubicMeters);
assert.equal(worked.airflowM3PerHour, WORKED_EXAMPLE.outputs.airflowM3PerHour);
assert.equal(worked.ach, WORKED_EXAMPLE.outputs.ach);
assert.equal(worked.formattedAch, WORKED_EXAMPLE.outputs.formattedAch);
