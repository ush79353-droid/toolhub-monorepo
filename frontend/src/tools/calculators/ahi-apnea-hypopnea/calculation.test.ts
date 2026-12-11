import assert from 'node:assert/strict';
import {
  calculateAhi,
  categorizeAhi,
  formatAhi,
  sleepDurationHours,
} from './calculation';
import { validateAhiInput } from './validation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

// Prompt fixture: 20 apneas + 10 hypopneas over 6 hours = 5 events/hour
assert.equal(sleepDurationHours(6, 0), 6);
const fixture = calculateAhi({
  apneas: 20,
  hypopneas: 10,
  sleepHours: 6,
  sleepMinutes: 0,
});
assert.equal(fixture.ahi, 5);
assert.equal(fixture.severity, 'mild');
assert.equal(formatAhi(5), '5');

// Fractional duration: 15 + 15 over 4h30 = 30 / 4.5 = 6.666… → mild
const frac = calculateAhi({
  apneas: 15,
  hypopneas: 15,
  sleepHours: 4,
  sleepMinutes: 30,
});
assert.ok(Math.abs(frac.ahi - 30 / 4.5) < 1e-12);
assert.equal(frac.severity, 'mild');

// Band edges
assert.equal(categorizeAhi(0).severity, 'normal');
assert.equal(categorizeAhi(4.9).severity, 'normal');
assert.equal(categorizeAhi(5).severity, 'mild');
assert.equal(categorizeAhi(14.9).severity, 'mild');
assert.equal(categorizeAhi(15).severity, 'moderate');
assert.equal(categorizeAhi(29.9).severity, 'moderate');
assert.equal(categorizeAhi(30).severity, 'severe');

const valid = validateAhiInput({
  apneas: '20',
  hypopneas: '10',
  sleepHours: '6',
  sleepMinutes: '0',
});
assert.equal(valid.isValid, true);
assert.equal(valid.result?.formattedAhi, '5');

const zeroDuration = validateAhiInput({
  apneas: '1',
  hypopneas: '0',
  sleepHours: '0',
  sleepMinutes: '0',
});
assert.equal(zeroDuration.isValid, false);
assert.ok(zeroDuration.errors.sleepDuration);

const badMinutes = validateAhiInput({
  apneas: '1',
  hypopneas: '0',
  sleepHours: '6',
  sleepMinutes: '60',
});
assert.equal(badMinutes.isValid, false);
assert.ok(badMinutes.errors.sleepMinutes);

const nonInteger = validateAhiInput({
  apneas: '1.5',
  hypopneas: '0',
  sleepHours: '6',
  sleepMinutes: '0',
});
assert.equal(nonInteger.isValid, false);
assert.ok(nonInteger.errors.apneas);

const blank = validateAhiInput(createDefaultInput());
assert.equal(blank.result, null);

const worked = calculateAhi(WORKED_EXAMPLE.inputs);
assert.equal(worked.ahi, WORKED_EXAMPLE.outputs.ahi);
assert.equal(worked.totalEvents, WORKED_EXAMPLE.outputs.totalEvents);
assert.equal(worked.sleepHoursExact, WORKED_EXAMPLE.outputs.sleepHoursExact);
assert.equal(worked.severity, WORKED_EXAMPLE.outputs.severity);
assert.equal(worked.severityLabel, WORKED_EXAMPLE.outputs.severityLabel);
assert.equal(worked.formattedAhi, WORKED_EXAMPLE.outputs.formattedAhi);

console.log('ahi-apnea-hypopnea calculation.test.ts: ok');
