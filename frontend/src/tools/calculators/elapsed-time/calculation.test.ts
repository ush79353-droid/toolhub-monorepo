import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateClockTimeDuration,
  calculateElapsedTime,
  convertInputFormat,
  timeToSeconds,
} from './calculation';
import {
  createEmptyClockInput,
  createEmptyDurationInput,
} from './types';
import { evaluateClock, evaluateDuration } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('elapsed-time-calculator', () => {
  it('table fixtures (HMS duration)', () => {
    const cases: Array<{
      s: [number, number, number];
      e: [number, number, number];
      h: number;
      m: number;
      sec: number;
      overnight?: boolean;
    }> = [
      { s: [8, 0, 0], e: [10, 0, 0], h: 2, m: 0, sec: 0 },
      { s: [8, 15, 20], e: [13, 45, 50], h: 5, m: 30, sec: 30 },
      { s: [9, 30, 0], e: [11, 45, 0], h: 2, m: 15, sec: 0 },
      { s: [22, 30, 0], e: [2, 15, 0], h: 3, m: 45, sec: 0, overnight: true },
      { s: [0, 0, 0], e: [23, 59, 59], h: 23, m: 59, sec: 59 },
    ];

    for (const c of cases) {
      const r = calculateElapsedTime(
        { hours: c.s[0], minutes: c.s[1], seconds: c.s[2] },
        { hours: c.e[0], minutes: c.e[1], seconds: c.e[2] }
      );
      assert.equal(r.hours, c.h, `${c.s}→${c.e} h`);
      assert.equal(r.minutes, c.m, `${c.s}→${c.e} m`);
      assert.equal(r.seconds, c.sec, `${c.s}→${c.e} s`);
      if (c.overnight) assert.equal(r.overnight, true);
    }
  });

  it('12-hour overnight and noon/midnight', () => {
    const overnight = calculateClockTimeDuration(
      { hours: 10, minutes: 30, seconds: 0, period: 'PM' },
      { hours: 2, minutes: 15, seconds: 0, period: 'AM' },
      '12-hour'
    );
    assert.equal(overnight.hours, 3);
    assert.equal(overnight.minutes, 45);
    assert.equal(overnight.seconds, 0);
    assert.equal(overnight.overnight, true);

    const almostMidnight = calculateClockTimeDuration(
      { hours: 11, minutes: 59, seconds: 59, period: 'PM' },
      { hours: 12, minutes: 0, seconds: 0, period: 'AM' },
      '12-hour'
    );
    assert.equal(almostMidnight.totalSeconds, 1);

    const amToPm = calculateClockTimeDuration(
      { hours: 12, minutes: 0, seconds: 0, period: 'AM' },
      { hours: 12, minutes: 0, seconds: 0, period: 'PM' },
      '12-hour'
    );
    assert.equal(amToPm.hours, 12);

    const pmToAm = calculateClockTimeDuration(
      { hours: 12, minutes: 0, seconds: 0, period: 'PM' },
      { hours: 12, minutes: 0, seconds: 0, period: 'AM' },
      '12-hour'
    );
    assert.equal(pmToAm.hours, 12);
    assert.equal(pmToAm.overnight, true);
  });

  it('24-hour mode and format conversion preserves absolute time', () => {
    const r = calculateClockTimeDuration(
      { hours: 8, minutes: 15, seconds: 20 },
      { hours: 13, minutes: 45, seconds: 50 },
      '24-hour'
    );
    assert.equal(r.hours, 5);
    assert.equal(r.minutes, 30);
    assert.equal(r.seconds, 30);

    const twelve = createEmptyClockInput();
    const twentyFour = convertInputFormat(twelve, '24-hour');
    assert.equal(twentyFour.format, '24-hour');
    assert.equal(twentyFour.startHour, '8');
    assert.equal(twentyFour.endHour, '13');
    const back = convertInputFormat(twentyFour, '12-hour');
    assert.equal(back.startHour, '8');
    assert.equal(back.startPeriod, 'AM');
    assert.equal(back.endHour, '1');
    assert.equal(back.endPeriod, 'PM');
  });

  it('same times → zero', () => {
    const r = calculateElapsedTime(
      { hours: 5, minutes: 0, seconds: 0 },
      { hours: 5, minutes: 0, seconds: 0 }
    );
    assert.equal(r.totalSeconds, 0);
    assert.equal(r.overnight, false);
  });

  it('FAQ 3:40 AM → 2:00 PM = 10h20m', () => {
    const r = calculateClockTimeDuration(
      { hours: 3, minutes: 40, seconds: 0, period: 'AM' },
      { hours: 2, minutes: 0, seconds: 0, period: 'PM' },
      '12-hour'
    );
    assert.equal(r.hours, 10);
    assert.equal(r.minutes, 20);
  });

  it('validation rejects bad ranges', () => {
    const badMin = evaluateDuration({
      ...createEmptyDurationInput(),
      startMinutes: '60',
    });
    assert.ok(badMin.errors.startMinutes);
    assert.equal(badMin.result, null);

    const badHour12 = evaluateClock({
      ...createEmptyClockInput(),
      startHour: '0',
    });
    assert.ok(badHour12.errors.startHour);

    const ok = evaluateDuration(createEmptyDurationInput());
    assert.equal(ok.result?.totalSeconds, 19830);

    assert.equal(
      timeToSeconds({ hours: 8, minutes: 15, seconds: 20 }),
      29720
    );
  });
});

{
  const r = calculateElapsedTime(
    WORKED_EXAMPLE.inputs.start,
    WORKED_EXAMPLE.inputs.end
  );
  assert.equal(r.isValid, WORKED_EXAMPLE.outputs.isValid);
  assert.equal(r.totalSeconds, WORKED_EXAMPLE.outputs.totalSeconds);
  assert.equal(r.hours, WORKED_EXAMPLE.outputs.hours);
  assert.equal(r.minutes, WORKED_EXAMPLE.outputs.minutes);
  assert.equal(r.seconds, WORKED_EXAMPLE.outputs.seconds);
  assert.equal(r.overnight, WORKED_EXAMPLE.outputs.overnight);
  assert.equal(r.primaryLabel, WORKED_EXAMPLE.outputs.primaryLabel);
}
