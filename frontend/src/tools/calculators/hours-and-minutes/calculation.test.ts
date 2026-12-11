import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateHoursAndMinutes,
  decimalToHoursAndMinutes,
  hoursAndMinutesToDecimal,
  hoursToMinutes,
  minutesToHours,
  minutesToSeconds,
  normalizeTimeTotal,
  runConverter,
} from './calculation';
import {
  createEmptyInput,
  createEntry,
  resizeEntries,
} from './types';
import { evaluateHoursAndMinutes } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('hours-and-minutes', () => {
  it('adds three example rows', () => {
    const t = calculateHoursAndMinutes([
      { hours: 2, minutes: 30 },
      { hours: 1, minutes: 45 },
      { hours: 3, minutes: 20 },
    ]);
    assert.equal(t.totalMinutes, 455);
    assert.equal(t.hours, 7);
    assert.equal(t.minutes, 35);
  });

  it('multiple carryovers', () => {
    const t = calculateHoursAndMinutes([
      { hours: 1, minutes: 50 },
      { hours: 2, minutes: 50 },
      { hours: 3, minutes: 50 },
    ]);
    assert.equal(t.hours, 8);
    assert.equal(t.minutes, 30);
  });

  it('example 2 totals', () => {
    const t = calculateHoursAndMinutes([
      { hours: 5, minutes: 50 },
      { hours: 4, minutes: 40 },
      { hours: 2, minutes: 35 },
    ]);
    assert.equal(t.totalMinutes, 785);
    assert.equal(t.hours, 13);
    assert.equal(t.minutes, 5);
  });

  it('zeros and empty treated as zero via evaluation', () => {
    const input = createEmptyInput(3);
    const ev = evaluateHoursAndMinutes(input);
    assert.ok(ev.result);
    assert.equal(ev.result!.total.totalMinutes, 0);
  });

  it('rejects minutes >= 60', () => {
    const input = createEmptyInput(1);
    input.entries[0] = createEntry('1', '60');
    const ev = evaluateHoursAndMinutes(input);
    assert.equal(ev.result, null);
    assert.ok(Object.values(ev.errors).some((e) => e?.includes('0 and 59')));
  });

  it('rejects negative hours', () => {
    const input = createEmptyInput(1);
    input.entries[0] = createEntry('-1', '0');
    const ev = evaluateHoursAndMinutes(input);
    assert.equal(ev.result, null);
  });

  it('conversions', () => {
    assert.equal(hoursToMinutes(2), 120);
    assert.equal(minutesToHours(180), 3);
    assert.equal(minutesToSeconds(150), 9000);
    assert.equal(hoursAndMinutesToDecimal(4, 15), 4.25);
    assert.deepEqual(decimalToHoursAndMinutes(2.5), {
      totalMinutes: 150,
      hours: 2,
      minutes: 30,
      decimalHours: 2.5,
    });
    assert.match(runConverter('hours-to-minutes', 2, 0, 0), /120/);
    assert.match(runConverter('hm-to-decimal', 0, 2, 30), /2\.5/);
  });

  it('normalize never leaves minutes >= 60', () => {
    const t = normalizeTimeTotal(125);
    assert.equal(t.hours, 2);
    assert.equal(t.minutes, 5);
  });

  it('resize preserves then truncates', () => {
    const a = [createEntry('1', '0'), createEntry('2', '0')];
    const up = resizeEntries(a, 4);
    assert.equal(up.length, 4);
    assert.equal(up[0]?.hours, '1');
    const down = resizeEntries(up, 2);
    assert.equal(down.length, 2);
    assert.equal(down[1]?.hours, '2');
  });

  it('ten rows sum', () => {
    const rows = Array.from({ length: 10 }, () => ({
      hours: 1,
      minutes: 6,
    }));
    const t = calculateHoursAndMinutes(rows);
    assert.equal(t.totalMinutes, 660);
    assert.equal(t.hours, 11);
    assert.equal(t.minutes, 0);
  });

  it('worked example matches engine', () => {
    const example = calculateHoursAndMinutes(WORKED_EXAMPLE.inputs.entries);
    assert.equal(example.totalMinutes, WORKED_EXAMPLE.outputs.totalMinutes);
    assert.equal(example.hours, WORKED_EXAMPLE.outputs.hours);
    assert.equal(example.minutes, WORKED_EXAMPLE.outputs.minutes);
    assert.ok(
      Math.abs(example.decimalHours - WORKED_EXAMPLE.outputs.decimalHours) < 1e-6
    );
  });
});
