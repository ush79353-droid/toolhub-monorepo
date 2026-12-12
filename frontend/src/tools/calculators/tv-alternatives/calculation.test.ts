import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateBooksCompleted,
  calculateIncrementalActivityCalories,
  calculateReadingPages,
  calculateReadingWords,
  calculateReclaimedDays,
  calculateReclaimedWeeklyHours,
  calculateReclaimedYearlyHours,
  calculateTheoreticalEnergyEquivalent,
  calculateTVAlternatives,
  calculateWeeklyTVHours,
  round2,
  validateTimeAllocations,
  weightToKg,
} from './calculation';
import { createEmptyInput, EXAMPLE_PATCH, TV_BASELINE_MET } from './types';
import { evaluateTVAlternatives } from './validation';
import { WORKED_EXAMPLE } from './worked-example';
import { WORKED_EXAMPLE } from './worked-example';

describe('tv-alternatives', () => {
  it('weekly / yearly TV and reclaim stop mode', () => {
    assert.equal(calculateWeeklyTVHours(3, 7), 21);
    assert.equal(calculateReclaimedYearlyHours(21), 1092);
    assert.equal(calculateReclaimedDays(1092), 45.5);
    assert.equal(
      calculateReclaimedWeeklyHours({
        weeklyTVHours: 21,
        reductionMode: 'stop',
        reductionHours: 0,
        reductionPercentage: 0,
        tvDaysPerWeek: 7,
      }),
      21
    );
  });

  it('hour and percentage reduction', () => {
    assert.equal(
      calculateReclaimedWeeklyHours({
        weeklyTVHours: 21,
        reductionMode: 'hours',
        reductionHours: 1,
        reductionPercentage: 0,
        tvDaysPerWeek: 7,
      }),
      7
    );
    assert.equal(
      calculateReclaimedWeeklyHours({
        weeklyTVHours: 21,
        reductionMode: 'percentage',
        reductionHours: 0,
        reductionPercentage: 50,
        tvDaysPerWeek: 7,
      }),
      10.5
    );
  });

  it('reading example: 1092 h/year → ~218.4 books', () => {
    const minutesYear = 1092 * 60;
    const words = minutesYear * 200;
    assert.equal(words, 13104000);
    const pages = words / 250;
    assert.equal(pages, 52416);
    assert.equal(pages / 240, 218.4);

    const weeklyHours = 21;
    const wordsWeek = calculateReadingWords(weeklyHours, 200);
    const pagesWeek = calculateReadingPages(wordsWeek, 250);
    const booksWeek = calculateBooksCompleted(pagesWeek, 240);
    assert.equal(round2(booksWeek * 52), 218.4);
  });

  it('calories and energy equivalent', () => {
    const inc = calculateIncrementalActivityCalories(6.8, 70, 1);
    assert.equal(inc, (6.8 - TV_BASELINE_MET) * 70 * 1);
    assert.equal(
      calculateTheoreticalEnergyEquivalent(7700),
      1
    );
  });

  it('weight conversion and allocations', () => {
    assert.ok(Math.abs(weightToKg(154.3236, 'lb') - 70) < 0.01);
    assert.deepEqual(validateTimeAllocations([25, 25, 30, 20, 0]), {
      total: 100,
      overLimit: false,
      unallocated: 0,
    });
    assert.equal(validateTimeAllocations([60, 50]).overLimit, true);
  });

  it('evaluate example stop-all reclaim', () => {
    const { errors, result } = evaluateTVAlternatives({
      ...createEmptyInput(),
      ...EXAMPLE_PATCH,
    });
    assert.deepEqual(errors, {});
    assert.ok(result);
    assert.equal(result.weeklyTVHours, 21);
    assert.equal(result.reclaimedWeeklyHours, 21);
    assert.equal(result.reclaimedYearlyHours, 1092);
    assert.equal(result.reclaimedFullDays, 45.5);
    assert.equal(result.booksPerYear, 218.4);
  });

  it('allocate mode splits hours; over-allocation rejected', () => {
    const ok = evaluateTVAlternatives({
      ...createEmptyInput(),
      ...EXAMPLE_PATCH,
      planMode: 'allocate',
      allocCycling: '50',
      allocWalkJog: '0',
      allocReading: '50',
      allocLearning: '0',
      allocCustom: '0',
    });
    assert.ok(ok.result);
    assert.equal(ok.result!.cyclingHoursWeek, 10.5);
    assert.equal(ok.result!.readingHoursWeek, 10.5);

    const bad = evaluateTVAlternatives({
      ...createEmptyInput(),
      planMode: 'allocate',
      allocCycling: '60',
      allocWalkJog: '60',
      allocReading: '0',
      allocLearning: '0',
      allocCustom: '0',
    });
    assert.ok(bad.errors.allocation);
    assert.equal(bad.result, null);
  });

  it('rejects invalid TV hours and zero words/page', () => {
    const over = evaluateTVAlternatives({
      ...createEmptyInput(),
      dailyTVHours: '25',
    });
    assert.ok(over.errors.dailyTVHours);

    const wpp = evaluateTVAlternatives({
      ...createEmptyInput(),
      wordsPerPage: '0',
    });
    assert.ok(wpp.errors.wordsPerPage);
  });

  it('engine explore uses full reclaim for each alternative', () => {
    const r = calculateTVAlternatives({
      dailyTVHours: 3,
      tvDaysPerWeek: 7,
      reductionMode: 'stop',
      reductionHours: 0,
      reductionPercentage: 0,
      planMode: 'explore',
      allocCycling: 0,
      allocWalkJog: 0,
      allocReading: 0,
      allocLearning: 0,
      allocCustom: 0,
      weightKg: 70,
      age: null,
      country: '',
      lifeExpectancy: null,
      cyclingIntensity: 'moderate',
      walkJogActivity: 'brisk-walk',
      readingWpm: 200,
      wordsPerPage: 250,
      pagesPerBook: 240,
      learningHoursPerProject: 40,
      customActivityName: 'Hobby',
    });
    assert.ok(r.exploreCycling);
    assert.equal(r.exploreCycling!.hoursPerWeek, 21);
    assert.equal(r.exploreReadingBooksYear, 218.4);
  });

  it('WORKED_EXAMPLE verified scenario', () => {
    const { result } = evaluateTVAlternatives({
      ...createEmptyInput(),
      ...WORKED_EXAMPLE.inputs,
    });
    assert.ok(result);
    assert.equal(result!.weeklyTVHours, WORKED_EXAMPLE.outputs.weeklyTVHours);
    assert.equal(result!.reclaimedWeeklyHours, WORKED_EXAMPLE.outputs.reclaimedWeeklyHours);
    assert.equal(result!.reclaimedYearlyHours, WORKED_EXAMPLE.outputs.reclaimedYearlyHours);
    assert.equal(result!.reclaimedFullDays, WORKED_EXAMPLE.outputs.reclaimedFullDays);
    assert.equal(result!.booksPerYear, WORKED_EXAMPLE.outputs.booksPerYear);
  });
});

console.log('tv-alternatives calculation.test.ts: ok');
