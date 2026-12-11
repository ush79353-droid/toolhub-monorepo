import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  addHoursAndMinutes,
  calculateAddingHoursMinutes,
  formatDuration,
  formatDurationCompact,
  minutesToTime,
  timeToMinutes,
} from './calculation';
import { createEmptyInput, resizeEntries } from './types';
import { evaluateAddingHoursMinutes } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('adding-hours-and-minutes', () => {
  it('2h + 3h = 5h', () => {
    const r = calculateAddingHoursMinutes([
      { hours: 2, minutes: 0, sign: 1 },
      { hours: 3, minutes: 0, sign: 1 },
    ]);
    assert.equal(r.formattedCompact, '5h 0m');
    assert.equal(r.totalMinutes, 300);
  });

  it('2h 30m + 1h 45m = 4h 15m', () => {
    const r = calculateAddingHoursMinutes([
      { hours: 2, minutes: 30, sign: 1 },
      { hours: 1, minutes: 45, sign: 1 },
    ]);
    assert.equal(r.formattedCompact, '4h 15m');
    assert.equal(r.formattedTotal, '4 hours 15 minutes');
  });

  it('1h 45m + 2h 33m = 4h 18m', () => {
    const r = calculateAddingHoursMinutes([
      { hours: 1, minutes: 45, sign: 1 },
      { hours: 2, minutes: 33, sign: 1 },
    ]);
    assert.equal(r.formattedCompact, '4h 18m');
  });

  it('10h 50m + 5h 30m = 16h 20m', () => {
    const r = calculateAddingHoursMinutes([
      { hours: 10, minutes: 50, sign: 1 },
      { hours: 5, minutes: 30, sign: 1 },
    ]);
    assert.equal(r.formattedCompact, '16h 20m');
  });

  it('45m + 45m = 1h 30m', () => {
    const r = calculateAddingHoursMinutes([
      { hours: 0, minutes: 45, sign: 1 },
      { hours: 0, minutes: 45, sign: 1 },
    ]);
    assert.equal(r.formattedCompact, '1h 30m');
  });

  it('30m + 30m = 1h', () => {
    const r = calculateAddingHoursMinutes([
      { hours: 0, minutes: 30, sign: 1 },
      { hours: 0, minutes: 30, sign: 1 },
    ]);
    assert.equal(r.formattedCompact, '1h 0m');
    assert.equal(r.formattedTotal, '1 hour');
  });

  it('12h + 14h = 26h (no 24h wrap)', () => {
    const r = calculateAddingHoursMinutes([
      { hours: 12, minutes: 0, sign: 1 },
      { hours: 14, minutes: 0, sign: 1 },
    ]);
    assert.equal(r.totalHoursWhole, 26);
    assert.equal(r.formattedCompact, '26h 0m');
  });

  it('normalizes 90 / 120 / 135 / 210 minutes', () => {
    assert.equal(formatDurationCompact(90), '1h 30m');
    assert.equal(formatDurationCompact(120), '2h 0m');
    assert.equal(formatDurationCompact(135), '2h 15m');
    assert.equal(formatDurationCompact(210), '3h 30m');
    assert.equal(formatDuration(60), '1 hour');
  });

  it('negative row: 4h − 4h 15m = −15m', () => {
    const r = calculateAddingHoursMinutes([
      { hours: 4, minutes: 0, sign: 1 },
      { hours: 4, minutes: 15, sign: -1 },
    ]);
    assert.equal(r.totalMinutes, -15);
    assert.equal(r.isNegative, true);
    assert.equal(r.formattedCompact, '−0h 15m');
  });

  it('signed math helpers', () => {
    assert.equal(timeToMinutes(2, 30, 1), 150);
    assert.equal(timeToMinutes(1, 0, -1), -60);
    assert.equal(addHoursAndMinutes([{ hours: 5, minutes: 0, sign: 1 }, { hours: 2, minutes: 0, sign: -1 }]), 180);
    const parts = minutesToTime(-180);
    assert.equal(parts.totalHoursWhole, 3);
    assert.equal(parts.remainingMinutes, 0);
    assert.equal(parts.isNegative, true);
  });

  it('resizeEntries preserves then pads', () => {
    const base = createEmptyInput().entries;
    base[0]!.hours = '2';
    base[0]!.minutes = '30';
    const five = resizeEntries(base, 5);
    assert.equal(five.length, 5);
    assert.equal(five[0]!.hours, '2');
    assert.equal(five[0]!.minutes, '30');
    assert.equal(five[4]!.hours, '');
    const two = resizeEntries(five, 2);
    assert.equal(two.length, 2);
    assert.equal(two[0]!.hours, '2');
  });

  it('supports 20 entries', () => {
    const entries = Array.from({ length: 20 }, () => ({
      hours: 1,
      minutes: 0,
      sign: 1 as const,
    }));
    const r = calculateAddingHoursMinutes(entries);
    assert.equal(r.totalMinutes, 20 * 60);
    assert.equal(r.totalHoursWhole, 20);
  });

  it('evaluate empty rows totals zero', () => {
    const { result, errors } = evaluateAddingHoursMinutes(createEmptyInput());
    assert.deepEqual(errors, {});
    assert.equal(result!.totalMinutes, 0);
    assert.equal(result!.formattedTotal, '0 minutes');
  });

  it('evaluate rejects invalid text', () => {
    const input = createEmptyInput();
    input.entries[0]!.hours = 'abc';
    const { result, errors } = evaluateAddingHoursMinutes(input);
    assert.equal(result, null);
    assert.ok(Object.keys(errors).length > 0);
  });

  it('large totals', () => {
    const r = calculateAddingHoursMinutes([
      { hours: 100, minutes: 0, sign: 1 },
      { hours: 50, minutes: 0, sign: 1 },
    ]);
    assert.equal(r.totalHoursWhole, 150);
  });
});

{
  const example = calculateAddingHoursMinutes(WORKED_EXAMPLE.inputs.entries);
  assert.equal(example.totalMinutes, WORKED_EXAMPLE.outputs.totalMinutes);
  assert.equal(example.totalHoursWhole, WORKED_EXAMPLE.outputs.totalHoursWhole);
  assert.equal(example.remainingMinutes, WORKED_EXAMPLE.outputs.remainingMinutes);
  assert.equal(example.formattedTotal, WORKED_EXAMPLE.outputs.formattedTotal);
  assert.equal(example.formattedCompact, WORKED_EXAMPLE.outputs.formattedCompact);
}
