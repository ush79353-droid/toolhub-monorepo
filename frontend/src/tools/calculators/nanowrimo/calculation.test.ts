import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateAverageWordsPerDay,
  calculateDaysLeft,
  calculateElapsedDays,
  calculateHoursRemaining,
  calculateProgressPercentage,
  calculateRequiredWordsPerDay,
  calculateTargetWordsPerDay,
  calculateTotalDays,
  calculateWordsRemaining,
  formatDuration,
  generateNanoResult,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateNano } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('nanowrimo-calculator', () => {
  it('Nov 1–30 inclusive = 30 days; Nov 10 elapsed = 10; left = 20', () => {
    assert.equal(calculateTotalDays('2024-11-01', '2024-11-30'), 30);
    assert.equal(
      calculateElapsedDays('2024-11-01', '2024-11-30', '2024-11-10'),
      10
    );
    assert.equal(calculateDaysLeft(30, 10), 20);
  });

  it('daily target ceil 50000/30 → 1667', () => {
    const raw = calculateTargetWordsPerDay(50000, 30);
    assert.ok(Math.abs(raw - 1666.666666) < 1e-6);
    assert.equal(Math.ceil(raw), 1667);
  });

  it('progress and remaining', () => {
    assert.equal(calculateProgressPercentage(25000, 50000), 50);
    assert.equal(calculateWordsRemaining(50000, 32000), 18000);
    assert.equal(calculateWordsRemaining(50000, 52000), 0);
  });

  it('standard scenario behind schedule', () => {
    const r = generateNanoResult({
      goal: 50000,
      startDate: '2024-11-01',
      endDate: '2024-11-30',
      todayDate: '2024-11-10',
      currentWords: 15000,
      wordsPerMinute: 15,
    });
    assert.equal(r.progressPercent, 30);
    assert.equal(r.wordsLeft, 35000);
    assert.equal(r.elapsedDays, 10);
    assert.equal(r.averagePerDay, 1500);
    assert.equal(r.daysLeft, 20);
    assert.equal(r.requiredDailyWordsDisplay, 1750);
    assert.equal(r.status, 'behind');
  });

  it('writing time 15000 @ 15 wpm ≈ 16h40m', () => {
    const hours = calculateHoursRemaining(15000, 15);
    assert.ok(Math.abs(hours - 16.666666) < 1e-6);
    assert.equal(formatDuration(hours), '16 hours 40 minutes');
  });

  it('daily time 1667 @ 15 wpm ≈ 1h51m', () => {
    const hours = 1667 / (15 * 60);
    assert.ok(Math.abs(hours - 1.852222) < 1e-4);
    assert.equal(formatDuration(hours), '1 hour 51 minutes');
  });

  it('completed goal', () => {
    const r = generateNanoResult({
      goal: 50000,
      startDate: '2024-11-01',
      endDate: '2024-11-30',
      todayDate: '2024-11-20',
      currentWords: 52000,
      wordsPerMinute: 15,
    });
    assert.equal(r.progressPercent, 104);
    assert.equal(r.wordsLeft, 0);
    assert.equal(r.status, 'completed');
    assert.equal(r.hoursRemaining, 0);
  });

  it('required daily words helper', () => {
    assert.equal(calculateRequiredWordsPerDay(35000, 20), 1750);
    assert.equal(calculateAverageWordsPerDay(15000, 10), 1500);
  });

  it('evaluate rejects bad dates / goal', () => {
    assert.ok(
      evaluateNano({ ...createEmptyInput(), goal: '0' }).errors.goal
    );
    assert.ok(
      evaluateNano({
        ...createEmptyInput(),
        startDate: '2024-11-30',
        endDate: '2024-11-01',
      }).errors.endDate
    );
  });
});

{
  const example = generateNanoResult(WORKED_EXAMPLE.inputs);
  assert.equal(example.progressPercent, WORKED_EXAMPLE.outputs.progressPercent);
  assert.equal(example.wordsLeft, WORKED_EXAMPLE.outputs.wordsLeft);
  assert.equal(example.elapsedDays, WORKED_EXAMPLE.outputs.elapsedDays);
  assert.equal(example.daysLeft, WORKED_EXAMPLE.outputs.daysLeft);
  assert.equal(example.averagePerDay, WORKED_EXAMPLE.outputs.averagePerDay);
  assert.equal(
    example.requiredDailyWordsDisplay,
    WORKED_EXAMPLE.outputs.requiredDailyWordsDisplay,
  );
  assert.equal(example.status, WORKED_EXAMPLE.outputs.status);
  assert.equal(example.statusLabel, WORKED_EXAMPLE.outputs.statusLabel);
}

console.log('nanowrimo calculation.test.ts: ok');
