import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateActivityAllocation,
  calculateCustomActivitySessions,
  calculateDailySocialMediaMinutes,
  calculateFitnessEstimate,
  calculateGuitarPracticeTime,
  calculateLanguageStudyTime,
  calculateProjectTime,
  calculateReadingPotential,
  calculateReclaimedTime,
  calculateSocialMediaTimeAlternatives,
  calculateTotalSocialMediaTime,
  durationToDays,
  round2,
  toMinutes,
} from './calculation';
import { createEmptyInput, EXAMPLE_PATCH } from './types';
import { evaluateSocialMediaTimeAlternatives } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('social-media-time-alternatives', () => {
  it('duration conversions', () => {
    assert.equal(durationToDays(1, 'days'), 1);
    assert.equal(durationToDays(1, 'weeks'), 7);
    assert.ok(Math.abs(durationToDays(1, 'months') - 365.2425 / 12) < 1e-9);
    assert.equal(durationToDays(1, 'years'), 365.2425);
    assert.throws(() => durationToDays(0, 'days'));
    assert.throws(() => durationToDays(-1, 'weeks'));
  });

  it('check time unit conversion', () => {
    assert.equal(toMinutes(120, 'seconds'), 2);
    assert.equal(toMinutes(7, 'minutes'), 7);
    assert.equal(toMinutes(1, 'hours'), 60);
  });

  it('daily usage from check-ins', () => {
    assert.equal(calculateDailySocialMediaMinutes(0, 7), 0);
    assert.equal(calculateDailySocialMediaMinutes(1, 7), 7);
    assert.equal(calculateDailySocialMediaMinutes(8, 7), 56);
    assert.equal(calculateDailySocialMediaMinutes(8, 0), 0);
    assert.throws(() => calculateDailySocialMediaMinutes(-1, 7));
  });

  it('total usage for 365 days', () => {
    const t = calculateTotalSocialMediaTime(56, 365);
    assert.equal(t.totalMinutes, 20440);
    assert.ok(Math.abs(t.totalHours - 340.666666) < 0.01);
    assert.ok(Math.abs(t.totalDays - 14.19444) < 0.01);
    assert.ok(Math.abs(t.hoursPerWeek - 6.53333) < 0.01);
  });

  it('reduction and remaining', () => {
    assert.deepEqual(calculateReclaimedTime(1680, 0), {
      reclaimedMinutes: 0,
      remainingMinutes: 1680,
    });
    assert.deepEqual(calculateReclaimedTime(1680, 25), {
      reclaimedMinutes: 420,
      remainingMinutes: 1260,
    });
    assert.deepEqual(calculateReclaimedTime(1680, 50), {
      reclaimedMinutes: 840,
      remainingMinutes: 840,
    });
    assert.deepEqual(calculateReclaimedTime(1680, 100), {
      reclaimedMinutes: 1680,
      remainingMinutes: 0,
    });
    assert.throws(() => calculateReclaimedTime(100, 101));
    assert.throws(() => calculateReclaimedTime(100, -1));
  });

  it('reading potential for example allocation', () => {
    const readingMinutes = calculateActivityAllocation(840, 50);
    assert.equal(readingMinutes, 420);
    const r = calculateReadingPotential(420, 200, 250, 250);
    assert.equal(r.totalWords, 84000);
    assert.equal(r.estimatedPages, 336);
    assert.ok(Math.abs(r.estimatedBooks - 1.344) < 1e-9);
  });

  it('project, fitness, language, guitar, custom', () => {
    const project = calculateProjectTime(600, 40);
    assert.equal(project.projectHours, 10);
    assert.equal(project.projectEquivalents, 0.25);

    const fit = calculateFitnessEstimate(120, 70, 3.5, 30);
    assert.equal(fit.fitnessHours, 2);
    assert.equal(fit.fitnessSessions, 4);
    assert.equal(fit.fitnessCalories, 3.5 * 70 * 2);

    const lang = calculateLanguageStudyTime(300, 100, 30);
    assert.equal(lang.languageHours, 5);
    assert.equal(lang.languageProgressPercent, 5);
    assert.equal(lang.languageSessions, 10);

    const guitar = calculateGuitarPracticeTime(180, 50, 30);
    assert.equal(guitar.guitarHours, 3);
    assert.equal(guitar.guitarProgressPercent, 6);
    assert.equal(guitar.guitarSessions, 6);

    const custom = calculateCustomActivitySessions(100, 20);
    assert.equal(custom.customHours, 100 / 60);
    assert.equal(custom.customSessions, 5);
  });

  it('allocation edge cases', () => {
    assert.equal(calculateActivityAllocation(1000, 0), 0);
    assert.equal(calculateActivityAllocation(1000, 100), 1000);
    assert.equal(calculateActivityAllocation(1000, 12.5), 125);
  });

  it('example scenario via evaluate (8×7, 30 days, 50%)', () => {
    const input = { ...createEmptyInput(), ...EXAMPLE_PATCH };
    const { errors, result } = evaluateSocialMediaTimeAlternatives(input);
    assert.deepEqual(errors, {});
    assert.ok(result);
    assert.equal(result.dailyMinutes, 56);
    assert.equal(result.totalMinutes, 1680);
    assert.equal(result.totalHours, 28);
    assert.equal(result.reclaimedMinutes, 840);
    assert.equal(result.reclaimedHours, 14);
    assert.equal(result.readingMinutes, 420);
    assert.equal(result.readingHours, 7);
    assert.equal(result.readingPages, 336);
    assert.equal(result.readingBooks, round2(1.344));
    assert.equal(result.allocationTotal, 50);
    assert.equal(result.unallocatedPercent, 50);
    assert.equal(result.allocationOverLimit, false);
  });

  it('rejects allocation over 100%', () => {
    const input = {
      ...createEmptyInput(),
      allocReading: '60',
      allocProject: '60',
      allocFitness: '0',
      allocLanguage: '0',
      allocGuitar: '0',
      allocCustom: '0',
    };
    const { errors, result } = evaluateSocialMediaTimeAlternatives(input);
    assert.ok(errors.allocation);
    assert.equal(result, null);
  });

  it('engine marks over-limit when sum > 100 without blocking math path', () => {
    const r = calculateSocialMediaTimeAlternatives({
      dailyMinutes: 56,
      periodDays: 30,
      reductionPercent: 50,
      allocReading: 60,
      allocProject: 50,
      allocFitness: 0,
      allocLanguage: 0,
      allocGuitar: 0,
      allocCustom: 0,
      readingWpm: 200,
      wordsPerPage: 250,
      pagesPerBook: 250,
      projectHoursRequired: 40,
      fitnessActivity: 'walking',
      bodyWeightKg: 70,
      customMet: 4,
      sessionMinutes: 30,
      languageGoalHours: 100,
      guitarGoalHours: 50,
      guitarSessionMinutes: 30,
      customName: 'Meditation',
      customSessionMinutes: 20,
    });
    assert.equal(r.allocationOverLimit, true);
  });

  it('direct mode and blank period fail validation', () => {
    const direct = evaluateSocialMediaTimeAlternatives({
      ...createEmptyInput(),
      usageMode: 'direct',
      directDailyMinutes: '56',
      periodValue: '30',
      periodUnit: 'days',
    });
    assert.ok(direct.result);
    assert.equal(direct.result!.dailyMinutes, 56);

    const blank = evaluateSocialMediaTimeAlternatives({
      ...createEmptyInput(),
      periodValue: '',
    });
    assert.ok(blank.errors.periodValue);
    assert.equal(blank.result, null);
  });
});

{
  const r = calculateSocialMediaTimeAlternatives({ ...WORKED_EXAMPLE.inputs });
  assert.equal(r.totalMinutes, WORKED_EXAMPLE.outputs.totalMinutes);
  assert.equal(r.totalHours, WORKED_EXAMPLE.outputs.totalHours);
  assert.equal(r.reclaimedMinutes, WORKED_EXAMPLE.outputs.reclaimedMinutes);
  assert.equal(r.reclaimedHours, WORKED_EXAMPLE.outputs.reclaimedHours);
  assert.equal(r.readingMinutes, WORKED_EXAMPLE.outputs.readingMinutes);
  assert.equal(r.readingHours, WORKED_EXAMPLE.outputs.readingHours);
  assert.equal(r.readingPages, WORKED_EXAMPLE.outputs.readingPages);
  assert.ok(
    Math.abs(r.readingBooks - WORKED_EXAMPLE.outputs.readingBooks) < 1e-6,
  );
}

console.log('social-media-time-alternatives calculation.test.ts: ok');
