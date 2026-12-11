import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateAgeOnOtherPlanets,
  earthAgeFromDates,
  formatAgeYears,
  getPlanetAge,
  planetaryAgeYears,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateAgeOnOtherPlanets } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function approx(actual: number, expected: number, eps = 0.005) {
  assert.ok(
    Math.abs(actual - expected) <= eps,
    `expected ~${expected}, got ${actual}`
  );
}

describe('age-on-other-planets-calculator', () => {
  it('Earth age 30 → planetary ages match brief fixtures', () => {
    const earth = 30;
    approx(getPlanetAge(earth, 'mercury'), 124.56);
    approx(getPlanetAge(earth, 'venus'), 48.76);
    approx(getPlanetAge(earth, 'earth'), 30);
    approx(getPlanetAge(earth, 'mars'), 15.95);
    approx(getPlanetAge(earth, 'jupiter'), 2.53);
    approx(getPlanetAge(earth, 'saturn'), 1.02);
    approx(getPlanetAge(earth, 'uranus'), 0.36);
    approx(getPlanetAge(earth, 'neptune'), 0.18);
  });

  it('zero Earth age → zero planetary ages', () => {
    for (const id of [
      'mercury',
      'venus',
      'earth',
      'mars',
      'jupiter',
      'saturn',
      'uranus',
      'neptune',
    ] as const) {
      assert.equal(getPlanetAge(0, id), 0);
    }
  });

  it('Earth age 1 and decimal ages are finite', () => {
    assert.ok(Number.isFinite(getPlanetAge(1, 'mercury')));
    assert.ok(Number.isFinite(getPlanetAge(5.5, 'mars')));
    assert.ok(Number.isFinite(getPlanetAge(100, 'neptune')));
  });

  it('rejects invalid orbital period / negative age', () => {
    assert.throws(() => planetaryAgeYears(-1, 1));
    assert.throws(() => planetaryAgeYears(10, 0));
  });

  it('calculateAgeOnOtherPlanets builds eight planet rows', () => {
    const r = calculateAgeOnOtherPlanets({
      mode: 'earth-age',
      earthAgeYears: '30',
      dateOfBirth: '',
      referenceDate: '2026-12-05',
    });
    assert.equal(r.planets.length, 8);
    assert.equal(r.earthAgeLabel, formatAgeYears(30));
    assert.equal(r.planets[0]!.name, 'Mercury');
    assert.equal(r.planets[7]!.name, 'Neptune');
    assert.equal(r.earthDaysExact, null);
    assert.ok(r.earthDaysApproximate != null);
  });

  it('DOB leap-year path uses exclusive calendar days', () => {
    // 2020-02-29 → 2024-02-29 = 1461 exclusive days (includes 2020 leap day span).
    const { earthDaysExact, earthAgeYears } = earthAgeFromDates(
      '2020-02-29',
      '2024-02-29'
    );
    assert.equal(earthDaysExact, 1461);
    approx(earthAgeYears, 1461 / 365.2425, 1e-9);

    const r = calculateAgeOnOtherPlanets({
      mode: 'date-of-birth',
      earthAgeYears: '',
      dateOfBirth: '2020-02-29',
      referenceDate: '2024-02-29',
    });
    assert.equal(r.earthDaysExact, 1461);
    assert.equal(r.planets.length, 8);
  });

  it('validation rejects future DOB and negative age text', () => {
    const future = evaluateAgeOnOtherPlanets({
      mode: 'date-of-birth',
      earthAgeYears: '',
      dateOfBirth: '2099-01-01',
      referenceDate: '2026-12-05',
    });
    assert.equal(future.result, null);
    assert.ok(future.errors.dateOfBirth);

    const neg = evaluateAgeOnOtherPlanets({
      mode: 'earth-age',
      earthAgeYears: '-3',
      dateOfBirth: '',
      referenceDate: '2026-12-05',
    });
    assert.equal(neg.result, null);
    assert.ok(neg.errors.earthAgeYears);
  });

  it('default empty input evaluates to Earth age 30 results', () => {
    const evaluation = evaluateAgeOnOtherPlanets(createEmptyInput('2026-12-05'));
    assert.ok(evaluation.result);
    assert.equal(evaluation.result!.planets.length, 8);
    approx(evaluation.result!.planets.find((p) => p.id === 'mars')!.ageYears, 15.95);
  });

  it('WORKED_EXAMPLE matches engine', () => {
    const r = calculateAgeOnOtherPlanets({ ...WORKED_EXAMPLE.inputs });
    assert.equal(r.mode, WORKED_EXAMPLE.outputs.mode);
    assert.equal(r.earthAgeYears, WORKED_EXAMPLE.outputs.earthAgeYears);
    assert.equal(r.earthAgeLabel, WORKED_EXAMPLE.outputs.earthAgeLabel);
    assert.ok(
      Math.abs(
        (r.earthDaysApproximate ?? 0) - WORKED_EXAMPLE.outputs.earthDaysApproximate
      ) < 1e-6
    );
    assert.equal(r.earthDaysExact, WORKED_EXAMPLE.outputs.earthDaysExact);
    assert.equal(r.birthDateLabel, WORKED_EXAMPLE.outputs.birthDateLabel);
    assert.equal(r.referenceDateLabel, WORKED_EXAMPLE.outputs.referenceDateLabel);
    assert.equal(r.planets.length, WORKED_EXAMPLE.outputs.planets.length);
    for (let i = 0; i < WORKED_EXAMPLE.outputs.planets.length; i++) {
      const expected = WORKED_EXAMPLE.outputs.planets[i]!;
      const actual = r.planets[i]!;
      assert.equal(actual.id, expected.id);
      assert.equal(actual.name, expected.name);
      assert.ok(
        Math.abs(actual.orbitalPeriodEarthYears - expected.orbitalPeriodEarthYears) < 1e-6
      );
      assert.ok(Math.abs(actual.ageYears - expected.ageYears) < 1e-6);
      assert.equal(actual.ageYearsLabel, expected.ageYearsLabel);
      assert.equal(actual.orbitalPeriodLabel, expected.orbitalPeriodLabel);
    }
  });
});
