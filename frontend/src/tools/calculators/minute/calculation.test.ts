import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildAddResult,
  buildConvertResult,
  convertTime,
  secondsToTime,
  timeToSeconds,
} from './calculation';
import { TIME_UNITS, createEmptyInput, createEntry } from './types';
import { evaluateMinute } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('minute-calculator', () => {
  it('core conversions', () => {
    assert.equal(convertTime(1, 'minutes', 'seconds'), 60);
    assert.equal(convertTime(60, 'minutes', 'hours'), 1);
    assert.equal(convertTime(120, 'minutes', 'hours'), 2);
    assert.equal(convertTime(1440, 'minutes', 'days'), 1);
    assert.equal(convertTime(10_080, 'minutes', 'weeks'), 1);
    assert.equal(convertTime(60, 'seconds', 'minutes'), 1);
    assert.equal(convertTime(2, 'hours', 'minutes'), 120);
    assert.equal(convertTime(1, 'days', 'minutes'), 1440);
    assert.equal(convertTime(1, 'weeks', 'minutes'), 10_080);
  });

  it('average month/year constants', () => {
    assert.equal(TIME_UNITS.months, 2_629_746);
    assert.equal(TIME_UNITS.years, 31_556_952);
    assert.ok(
      Math.abs(convertTime(1, 'years', 'minutes') - 525_949.2) < 0.1
    );
  });

  it('composite HMS', () => {
    assert.equal(timeToSeconds({ hours: 1, minutes: 30, seconds: 0 }), 5400);
    assert.equal(timeToSeconds({ hours: 2, minutes: 15, seconds: 0 }), 8100);
    const parts = secondsToTime(14_700);
    assert.deepEqual(parts, { hours: 4, minutes: 5, seconds: 0 });
  });

  it('add multiple durations', () => {
    const result = buildAddResult([
      createEntry('1', '20', '0'),
      createEntry('2', '15', '0'),
      createEntry('0', '30', '0'),
    ]);
    assert.equal(result.add?.totalSeconds, 14_700);
    assert.equal(result.add?.hours, 4);
    assert.equal(result.add?.minutes, 5);
  });

  it('overflow normalization', () => {
    const t = secondsToTime(timeToSeconds({ hours: 0, minutes: 90, seconds: 75 }));
    assert.equal(t.hours, 1);
    assert.equal(t.minutes, 31);
    assert.equal(t.seconds, 15);
  });

  it('zero and decimal convert evaluation', () => {
    const input = createEmptyInput();
    input.minutes = '0';
    input.lastEdited = 'minutes';
    const z = evaluateMinute(input);
    assert.ok(z.result);
    assert.equal(z.result!.convert?.seconds, 0);

    input.minutes = '1.5';
    const d = evaluateMinute(input);
    assert.equal(d.result!.convert?.seconds, 90);
  });

  it('buildConvertResult for 120 minutes', () => {
    const r = buildConvertResult(120 * 60);
    assert.equal(r.convert?.hoursScalar, 2);
    assert.equal(r.convert?.days, 120 * 60 / 86_400);
  });

  it('empty add fails', () => {
    const input = createEmptyInput();
    input.mode = 'add';
    input.entries = [createEntry('', '', '')];
    const ev = evaluateMinute(input);
    assert.equal(ev.result, null);
    assert.ok(ev.errors.form);
  });
});

{
  const example = convertTime(
    WORKED_EXAMPLE.inputs.value,
    WORKED_EXAMPLE.inputs.fromUnit,
    WORKED_EXAMPLE.inputs.toUnit,
  );
  assert.equal(example, WORKED_EXAMPLE.outputs.result);
}
