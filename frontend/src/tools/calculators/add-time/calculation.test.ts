import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
  addTimeEntries,
  calculateTimeAddition,
  convertSecondsToTime,
  convertTimeToSeconds,
  formatDecimalHours,
  formatPrimaryResult,
  normalizeTimeEntry,
} from './calculation';
import { createEmptyInput, createTimeEntry } from './types';
import { evaluateAddTime } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('add-time', () => {
  it('1h + 2h = 3h', () => {
    const total = addTimeEntries([
      { hours: 1, minutes: 0, seconds: 0 },
      { hours: 2, minutes: 0, seconds: 0 },
    ]);
    assert.equal(total, 3 * 3600);
    assert.deepEqual(convertSecondsToTime(total), {
      hours: 3,
      minutes: 0,
      seconds: 0,
    });
  });

  it('1h 30m + 2h 15m = 3h 45m', () => {
    const total = addTimeEntries([
      { hours: 1, minutes: 30, seconds: 0 },
      { hours: 2, minutes: 15, seconds: 0 },
    ]);
    assert.deepEqual(convertSecondsToTime(total), {
      hours: 3,
      minutes: 45,
      seconds: 0,
    });
  });

  it('2h 35m 40s + 1h 45m 30s = 4h 21m 10s', () => {
    const total = addTimeEntries([
      { hours: 2, minutes: 35, seconds: 40 },
      { hours: 1, minutes: 45, seconds: 30 },
    ]);
    assert.equal(total, 15670);
    assert.deepEqual(convertSecondsToTime(total), {
      hours: 4,
      minutes: 21,
      seconds: 10,
    });
  });

  it('45m + 30m = 1h 15m; 50m + 25m = 1h 15m', () => {
    assert.deepEqual(
      convertSecondsToTime(
        addTimeEntries([
          { hours: 0, minutes: 45, seconds: 0 },
          { hours: 0, minutes: 30, seconds: 0 },
        ])
      ),
      { hours: 1, minutes: 15, seconds: 0 }
    );
    assert.deepEqual(
      convertSecondsToTime(
        addTimeEntries([
          { hours: 0, minutes: 50, seconds: 0 },
          { hours: 0, minutes: 25, seconds: 0 },
        ])
      ),
      { hours: 1, minutes: 15, seconds: 0 }
    );
  });

  it('50s + 20s = 1m 10s; 90m → 1h 30m; 120s → 2m', () => {
    assert.deepEqual(
      convertSecondsToTime(
        addTimeEntries([
          { hours: 0, minutes: 0, seconds: 50 },
          { hours: 0, minutes: 0, seconds: 20 },
        ])
      ),
      { hours: 0, minutes: 1, seconds: 10 }
    );
    assert.deepEqual(normalizeTimeEntry(0, 90, 0), {
      hours: 1,
      minutes: 30,
      seconds: 0,
    });
    assert.deepEqual(normalizeTimeEntry(0, 0, 120), {
      hours: 0,
      minutes: 2,
      seconds: 0,
    });
  });

  it('decimal hours 1.5 → 1h 30m; 2.25 → 2h 15m', () => {
    assert.equal(convertTimeToSeconds(1.5, 0, 0), 5400);
    assert.deepEqual(normalizeTimeEntry(1.5, 0, 0), {
      hours: 1,
      minutes: 30,
      seconds: 0,
    });
    assert.deepEqual(normalizeTimeEntry(2.25, 0, 0), {
      hours: 2,
      minutes: 15,
      seconds: 0,
    });
  });

  it('totals beyond 24h do not wrap', () => {
    assert.deepEqual(
      convertSecondsToTime(
        addTimeEntries([
          { hours: 10, minutes: 30, seconds: 0 },
          { hours: 15, minutes: 45, seconds: 0 },
        ])
      ),
      { hours: 26, minutes: 15, seconds: 0 }
    );
    assert.deepEqual(
      convertSecondsToTime(
        addTimeEntries([
          { hours: 23, minutes: 50, seconds: 0 },
          { hours: 1, minutes: 20, seconds: 0 },
        ])
      ),
      { hours: 25, minutes: 10, seconds: 0 }
    );
  });

  it('three and ten entries sum correctly', () => {
    const three = addTimeEntries([
      { hours: 1, minutes: 0, seconds: 0 },
      { hours: 1, minutes: 0, seconds: 0 },
      { hours: 1, minutes: 0, seconds: 0 },
    ]);
    assert.equal(three, 3 * 3600);
    const ten = Array.from({ length: 10 }, () => ({
      hours: 0,
      minutes: 6,
      seconds: 0,
    }));
    assert.deepEqual(convertSecondsToTime(addTimeEntries(ten)), {
      hours: 1,
      minutes: 0,
      seconds: 0,
    });
  });

  it('result formats: hours, minutes, seconds', () => {
    const total = 15670;
    assert.equal(formatPrimaryResult(total, 'seconds'), '15,670 seconds');
    assert.ok(formatPrimaryResult(total, 'hours').includes('hours'));
    assert.ok(formatPrimaryResult(total, 'minutes').includes('minutes'));
    assert.equal(formatDecimalHours(total), '4.3528');
  });

  it('evaluate default fixture → 4h 21m 10s', () => {
    const { result, errors } = evaluateAddTime(createEmptyInput());
    assert.equal(Object.keys(errors).length, 0);
    assert.ok(result);
    assert.equal(result.totalSeconds, 15670);
    assert.equal(result.hours, 4);
    assert.equal(result.minutes, 21);
    assert.equal(result.seconds, 10);
  });

  it('rejects negative and invalid values', () => {
    const bad = createEmptyInput();
    bad.entries[0] = createTimeEntry('-1', '0', '0');
    const neg = evaluateAddTime(bad);
    assert.equal(neg.result, null);
    assert.ok(Object.values(neg.errors).some(Boolean));

    const nan = createEmptyInput();
    nan.entries[0] = createTimeEntry('abc', '0', '0');
    const inv = evaluateAddTime(nan);
    assert.equal(inv.result, null);
  });

  it('calculateTimeAddition wires breakdown', () => {
    const r = calculateTimeAddition(
      [
        { hours: 1, minutes: 0, seconds: 0 },
        { hours: 2, minutes: 0, seconds: 0 },
      ],
      'hours-minutes-seconds',
      null
    );
    assert.equal(r.formattedHms, '3 hours, 0 minutes, 0 seconds');
    assert.ok(r.breakdown.length >= 3);
  });
});

{
  const example = calculateTimeAddition(
    WORKED_EXAMPLE.inputs.entries,
    WORKED_EXAMPLE.inputs.resultFormat,
    null,
  );
  assert.equal(example.totalSeconds, WORKED_EXAMPLE.outputs.totalSeconds);
  assert.equal(example.hours, WORKED_EXAMPLE.outputs.hours);
  assert.equal(example.minutes, WORKED_EXAMPLE.outputs.minutes);
  assert.equal(example.seconds, WORKED_EXAMPLE.outputs.seconds);
  assert.equal(example.formattedHms, WORKED_EXAMPLE.outputs.formattedHms);
}
