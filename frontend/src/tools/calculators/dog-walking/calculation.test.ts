import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  MET_BRISK_WALK,
  MET_LEISURELY_WALK,
  MET_FETCH,
  caloriesFromMet,
  calculateDogWalkingBenefits,
  formatDurationLabel,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('Dog walking benefits', () => {
  it('Compendium MET formula: leisurely 3.0, 70 kg, 90 min', () => {
    const kcal = caloriesFromMet(MET_LEISURELY_WALK, 70, 90);
    assert.ok(kcal);
    assert.ok(Math.abs(kcal! - (3 * 3.5 * 70 * 90) / 200) < 1e-9);
    assert.equal(Math.round(kcal!), 331);
  });

  it('brisk walk burns more than leisurely at same duration', () => {
    const leisurely = caloriesFromMet(MET_LEISURELY_WALK, 65, 60);
    const brisk = caloriesFromMet(MET_BRISK_WALK, 65, 60);
    assert.ok(leisurely && brisk);
    assert.ok(brisk! > leisurely!);
  });

  it('daily projection scales to week, month, year', () => {
    const result = calculateDogWalkingBenefits({
      pace: 'leisurely',
      weightKg: 70,
      walkMinutes: 60,
      playActivity: 'none',
      playMinutes: 0,
    });
    assert.ok(result);
    assert.equal(result!.caloriesPerWeek, result!.caloriesPerDay * 7);
    assert.ok(
      Math.abs(
        result!.caloriesPerMonth - result!.caloriesPerDay * (365 / 12),
      ) < 1e-6,
    );
    assert.equal(result!.caloriesPerYear, result!.caloriesPerDay * 365);
    assert.equal(result!.annualHoursOutside, 365);
    assert.equal(result!.formattedAnnualHoursOutside, '365');
  });

  it('adds fetch play MET minutes on top of walk', () => {
    const walkOnly = calculateDogWalkingBenefits({
      pace: 'brisk',
      weightKg: 60,
      walkMinutes: 30,
      playActivity: 'none',
      playMinutes: 0,
    });
    const withFetch = calculateDogWalkingBenefits({
      pace: 'brisk',
      weightKg: 60,
      walkMinutes: 30,
      playActivity: 'fetch',
      playMinutes: 15,
    });
    assert.ok(walkOnly && withFetch);
    const playOnly = caloriesFromMet(MET_FETCH, 60, 15);
    assert.ok(playOnly);
    assert.ok(
      Math.abs(
        withFetch!.caloriesPerDay -
          (walkOnly!.caloriesPerDay + playOnly!),
      ) < 1e-6,
    );
    assert.equal(withFetch!.playMet, MET_FETCH);
    assert.equal(withFetch!.playMinutes, 15);
  });

  it('formats duration label for 1h30m', () => {
    assert.equal(formatDurationLabel(90), '1 hour and 30 minutes');
  });

  it('rejects non-positive weight or duration', () => {
    assert.equal(
      calculateDogWalkingBenefits({
        pace: 'leisurely',
        weightKg: 0,
        walkMinutes: 30,
        playActivity: 'none',
        playMinutes: 0,
      }),
      null,
    );
    assert.equal(
      calculateDogWalkingBenefits({
        pace: 'leisurely',
        weightKg: 70,
        walkMinutes: 0,
        playActivity: 'none',
        playMinutes: 0,
      }),
      null,
    );
  });

  it('locks WORKED_EXAMPLE to engine output', () => {
    const result = calculateDogWalkingBenefits(WORKED_EXAMPLE.inputs);
    assert.ok(result);
    assert.ok(
      Math.abs(result!.caloriesPerDay - WORKED_EXAMPLE.outputs.caloriesPerDay) <
        1e-6,
    );
    assert.ok(
      Math.abs(
        result!.caloriesPerWeek - WORKED_EXAMPLE.outputs.caloriesPerWeek,
      ) < 1e-6,
    );
    assert.ok(
      Math.abs(
        result!.caloriesPerMonth - WORKED_EXAMPLE.outputs.caloriesPerMonth,
      ) < 1e-6,
    );
    assert.ok(
      Math.abs(
        result!.caloriesPerYear - WORKED_EXAMPLE.outputs.caloriesPerYear,
      ) < 1e-6,
    );
    assert.equal(
      result!.formattedCaloriesPerDay,
      WORKED_EXAMPLE.outputs.formattedCaloriesPerDay,
    );
    assert.equal(
      result!.formattedCaloriesPerWeek,
      WORKED_EXAMPLE.outputs.formattedCaloriesPerWeek,
    );
    assert.equal(
      result!.formattedCaloriesPerMonth,
      WORKED_EXAMPLE.outputs.formattedCaloriesPerMonth,
    );
    assert.equal(
      result!.formattedCaloriesPerYear,
      WORKED_EXAMPLE.outputs.formattedCaloriesPerYear,
    );
    assert.equal(
      result!.walkMinutesPerDay,
      WORKED_EXAMPLE.outputs.walkMinutesPerDay,
    );
    assert.equal(
      result!.annualHoursOutside,
      WORKED_EXAMPLE.outputs.annualHoursOutside,
    );
    assert.equal(
      result!.formattedAnnualHoursOutside,
      WORKED_EXAMPLE.outputs.formattedAnnualHoursOutside,
    );
    assert.equal(
      result!.dailyDurationLabel,
      WORKED_EXAMPLE.outputs.dailyDurationLabel,
    );
    assert.equal(result!.walkMet, WORKED_EXAMPLE.outputs.walkMet);
    assert.equal(result!.playMet, WORKED_EXAMPLE.outputs.playMet);
    assert.equal(result!.playMinutes, WORKED_EXAMPLE.outputs.playMinutes);
  });
});