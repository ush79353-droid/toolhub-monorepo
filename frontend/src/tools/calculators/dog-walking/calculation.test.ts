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
});