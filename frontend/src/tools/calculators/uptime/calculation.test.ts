import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateDailyAvailability,
  calculateDowntimeDuration,
  calculateDowntimePercentage,
  calculateMonthlyAvailability,
  calculateUptimeDuration,
  calculateWeeklyAvailability,
  calculateYearlyAvailability,
  formatDuration,
  generateUptimeResult,
  SECONDS_PER_DAY,
  SECONDS_PER_MONTH,
  SECONDS_PER_WEEK,
  SECONDS_PER_YEAR,
} from './calculation';
import { evaluateUptime } from './validation';
import { createEmptyInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('period constants', () => {
  it('matches standardized lengths', () => {
    assert.equal(SECONDS_PER_DAY, 86_400);
    assert.equal(SECONDS_PER_WEEK, 604_800);
    assert.equal(SECONDS_PER_MONTH, 2_592_000);
    assert.equal(SECONDS_PER_YEAR, 31_536_000);
  });
});

describe('99.9% fixture', () => {
  const u = 99.9;

  it('downtime percentage 0.1', () => {
    assert.equal(calculateDowntimePercentage(u), 0.1);
  });

  it('daily 86.4 downtime / 86313.6 uptime', () => {
    const d = calculateDailyAvailability(u);
    assert.equal(d.downtime, 86.4);
    assert.equal(d.uptime, 86_313.6);
  });

  it('weekly 604.8 / 604195.2', () => {
    const w = calculateWeeklyAvailability(u);
    assert.equal(w.downtime, 604.8);
    assert.equal(w.uptime, 604_195.2);
  });

  it('monthly 2592 / 2589408', () => {
    const m = calculateMonthlyAvailability(u);
    assert.equal(m.downtime, 2592);
    assert.equal(m.uptime, 2_589_408);
  });

  it('yearly 31536 / 31504464', () => {
    const y = calculateYearlyAvailability(u);
    assert.equal(y.downtime, 31_536);
    assert.equal(y.uptime, 31_504_464);
  });

  it('formats daily downtime as 1 minute, 26.4 seconds', () => {
    assert.equal(formatDuration(86.4), '1 minute, 26.4 seconds');
  });
});

describe('other SLAs and boundaries', () => {
  it('99% downtime periods', () => {
    assert.equal(calculateDowntimeDuration(SECONDS_PER_DAY, 99), 864);
    assert.equal(calculateDowntimeDuration(SECONDS_PER_WEEK, 99), 6048);
    assert.equal(calculateDowntimeDuration(SECONDS_PER_MONTH, 99), 25_920);
    assert.equal(calculateDowntimeDuration(SECONDS_PER_YEAR, 99), 315_360);
  });

  it('99.99% downtime periods', () => {
    assert.equal(calculateDowntimeDuration(SECONDS_PER_DAY, 99.99), 8.64);
    assert.equal(calculateDowntimeDuration(SECONDS_PER_WEEK, 99.99), 60.48);
    assert.equal(calculateDowntimeDuration(SECONDS_PER_MONTH, 99.99), 259.2);
    assert.equal(calculateDowntimeDuration(SECONDS_PER_YEAR, 99.99), 3153.6);
  });

  it('100% → zero downtime', () => {
    assert.equal(calculateDowntimeDuration(SECONDS_PER_DAY, 100), 0);
    assert.equal(calculateUptimeDuration(SECONDS_PER_DAY, 100), SECONDS_PER_DAY);
  });

  it('0% → zero uptime / full downtime', () => {
    assert.equal(calculateUptimeDuration(SECONDS_PER_WEEK, 0), 0);
    assert.equal(
      calculateDowntimeDuration(SECONDS_PER_WEEK, 0),
      SECONDS_PER_WEEK
    );
  });
});

describe('validation defaults', () => {
  it('default 99.9% downtime mode', () => {
    const { result, errors } = evaluateUptime(createEmptyInput());
    assert.equal(Object.keys(errors).length, 0);
    assert.ok(result);
    assert.equal(result!.uptimePercent, 99.9);
    assert.equal(result!.displayMode, 'downtime');
    assert.equal(result!.daily.downtimeSeconds, 86.4);
  });

  it('rejects >100', () => {
    const { result, errors } = evaluateUptime({
      uptimePercent: '100.1',
      displayMode: 'uptime',
    });
    assert.equal(result, null);
    assert.ok(errors.uptimePercent);
  });

  it('generateUptimeResult deterministic', () => {
    const a = generateUptimeResult({
      uptimePercent: 99.9,
      displayMode: 'downtime',
    });
    const b = generateUptimeResult({
      uptimePercent: 99.9,
      displayMode: 'downtime',
    });
    assert.deepEqual(a, b);
  });
});

describe('WORKED_EXAMPLE', () => {
  it('matches verified literals', () => {
    const worked = generateUptimeResult({ ...WORKED_EXAMPLE.inputs });
    assert.equal(worked.uptimePercent, WORKED_EXAMPLE.inputs.uptimePercent);
    assert.equal(worked.downtimePercent, WORKED_EXAMPLE.outputs.downtimePercent);
    assert.equal(
      worked.daily.downtimeSeconds,
      WORKED_EXAMPLE.outputs.dailyDowntimeSeconds,
    );
    assert.equal(
      worked.daily.displayCombined,
      WORKED_EXAMPLE.outputs.dailyDisplayCombined,
    );
    assert.equal(
      worked.weekly.downtimeSeconds,
      WORKED_EXAMPLE.outputs.weeklyDowntimeSeconds,
    );
    assert.equal(
      worked.monthly.downtimeSeconds,
      WORKED_EXAMPLE.outputs.monthlyDowntimeSeconds,
    );
    assert.equal(
      worked.yearly.downtimeSeconds,
      WORKED_EXAMPLE.outputs.yearlyDowntimeSeconds,
    );
  });
});
