import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateActivityCalories,
  calculateAlternativeVideos,
  calculateTikTokTimeAlternatives,
  convertToMinutes,
  normalizeDailyMinutes,
  toKg,
} from './calculation';
import { createEmptyInput, DAYS_PER_MONTH, DAYS_PER_YEAR } from './types';
import { evaluateTikTokTimeAlternatives } from './validation';

describe('tiktok-time-alternatives', () => {
  it('3×25 min daily → 75 min/day', () => {
    const d = normalizeDailyMinutes({
      sessions: 3,
      frequency: 'daily',
      sessionMinutes: 25,
    });
    assert.equal(d, 75);
  });

  it('weekly frequency divides by 7', () => {
    const d = normalizeDailyMinutes({
      sessions: 7,
      frequency: 'weekly',
      sessionMinutes: 30,
    });
    assert.equal(d, 30);
  });

  it('monthly frequency uses 30.4375', () => {
    const d = normalizeDailyMinutes({
      sessions: 30,
      frequency: 'monthly',
      sessionMinutes: 20,
    });
    assert.ok(Math.abs(d - (600 / DAYS_PER_MONTH)) < 1e-9);
  });

  it('duration unit conversions', () => {
    assert.equal(convertToMinutes(120, 'seconds'), 2);
    assert.equal(convertToMinutes(2, 'hours'), 120);
  });

  it('full engine default-like case', () => {
    const r = calculateTikTokTimeAlternatives({
      sessions: 3,
      frequency: 'daily',
      sessionDuration: 25,
      durationUnit: 'minutes',
      language: 'Spanish',
      difficulty: 'medium',
      activity: 'walking',
      weight: 70,
      weightUnit: 'kg',
      averageVideoMinutes: 20,
      averagePodcastMinutes: 45,
      readingPagesPerHour: 40,
    });
    assert.equal(r.dailyMinutes, 75);
    assert.equal(r.weeklyMinutes, 525);
    assert.ok(Math.abs(r.yearlyHours - (75 * DAYS_PER_YEAR) / 60) < 0.02);
    assert.equal(r.videosDaily, 3.75);
    assert.ok(r.caloriesDaily > 0);
    assert.equal(r.languageBenchmarkHours, 900);
  });

  it('MET calorie formula', () => {
    // walking MET 3.5, 70 kg, 60 min → 3.5*3.5*70/200*60 = 257.25
    const c = calculateActivityCalories(60, 70, 'walking');
    assert.ok(Math.abs(c.caloriesDaily - 257.25) < 1e-9);
  });

  it('lb to kg', () => {
    assert.ok(Math.abs(toKg(154.324, 'lb') - 70) < 0.01);
  });

  it('rejects zero video duration via evaluate', () => {
    const input = createEmptyInput();
    input.averageVideoMinutes = '0';
    const { result, errors } = evaluateTikTokTimeAlternatives(input);
    assert.equal(result, null);
    assert.ok(errors.averageVideoMinutes);
  });

  it('zero sessions ok', () => {
    const input = createEmptyInput();
    input.sessions = '0';
    const { result, errors } = evaluateTikTokTimeAlternatives(input);
    assert.deepEqual(errors, {});
    assert.ok(result);
    assert.equal(result!.dailyMinutes, 0);
  });

  it('videos division', () => {
    assert.equal(calculateAlternativeVideos(60, 20), 3);
  });
});
