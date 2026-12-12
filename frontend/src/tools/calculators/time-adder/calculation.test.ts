import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  addTimes,
  calculateTotalTime,
  convertSecondsToTime,
  convertTimeToSeconds,
  formatTotalTime,
} from './calculation';
import {
  createClearedInput,
  createEmptyInput,
  resizeEntries,
} from './types';
import { evaluateTimeAdder, validateTimeEntry } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function entry(h: number, m: number, s: number) {
  return { hours: h, minutes: m, seconds: s };
}

describe('time-adder', () => {
  it('basic additions from table', () => {
    const cases: [number, number, number, number, number, number, string][] = [
      [1, 0, 0, 2, 0, 0, '3 hrs | 0 min | 0 sec'],
      [1, 30, 0, 0, 45, 0, '2 hrs | 15 min | 0 sec'],
      [0, 0, 45, 0, 0, 30, '0 hrs | 1 min | 15 sec'],
      [1, 59, 45, 0, 0, 30, '2 hrs | 0 min | 15 sec'],
      [2, 45, 30, 1, 30, 45, '4 hrs | 16 min | 15 sec'],
      [12, 30, 45, 15, 40, 30, '28 hrs | 11 min | 15 sec'],
    ];
    for (const [h1, m1, s1, h2, m2, s2, expected] of cases) {
      const r = calculateTotalTime([
        entry(h1, m1, s1),
        entry(h2, m2, s2),
      ]);
      assert.equal(r.formattedResult, expected);
    }
  });

  it('does not wrap at 24 hours; supports 100+ hours', () => {
    const over24 = calculateTotalTime([
      entry(12, 30, 45),
      entry(15, 40, 30),
    ]);
    assert.equal(over24.hours, 28);
    assert.equal(over24.minutes, 11);
    assert.equal(over24.seconds, 15);

    const big = calculateTotalTime([entry(60, 0, 0), entry(50, 0, 0)]);
    assert.equal(big.hours, 110);
    assert.equal(big.formattedResult, '110 hrs | 0 min | 0 sec');
  });

  it('overflows seconds and minutes', () => {
    assert.equal(
      calculateTotalTime([entry(0, 0, 59), entry(0, 0, 1)]).formattedResult,
      '0 hrs | 1 min | 0 sec'
    );
    assert.equal(
      calculateTotalTime([entry(0, 59, 0), entry(0, 1, 0)]).formattedResult,
      '1 hrs | 0 min | 0 sec'
    );
    // Input minutes/seconds stay 0–59 per row; 60 min as hours+0 is via conversion helpers
    assert.equal(convertTimeToSeconds(1, 0, 0) + convertTimeToSeconds(0, 0, 0), 3600);
    assert.deepEqual(convertSecondsToTime(3661), {
      hours: 1,
      minutes: 1,
      seconds: 1,
    });
  });

  it('all 20 entries + zeros + mixed empty', () => {
    const twenty = Array.from({ length: 20 }, () => entry(1, 0, 0));
    const r = calculateTotalTime(twenty);
    assert.equal(r.hours, 20);
    assert.equal(r.totalSeconds, 20 * 3600);

    const zero = calculateTotalTime([entry(0, 0, 0), entry(0, 0, 0)]);
    assert.equal(zero.formattedResult, '0 hrs | 0 min | 0 sec');
    assert.equal(formatTotalTime(0), '0 hrs | 0 min | 0 sec');

    assert.equal(addTimes([entry(5, 0, 0), entry(0, 0, 0)]), 5 * 3600);
  });

  it('validateTimeEntry rejects negatives, decimals, >59', () => {
    const badHour = validateTimeEntry(
      { id: '1', hours: '-1', minutes: '', seconds: '' },
      0
    );
    assert.equal(badHour.ok, false);

    const badMin = validateTimeEntry(
      { id: '1', hours: '', minutes: '60', seconds: '' },
      0
    );
    assert.equal(badMin.ok, false);
    if (!badMin.ok) assert.match(badMin.message, /Minutes must be between/);

    const badSec = validateTimeEntry(
      { id: '1', hours: '', minutes: '', seconds: '60' },
      0
    );
    assert.equal(badSec.ok, false);

    const decimal = validateTimeEntry(
      { id: '1', hours: '1.5', minutes: '', seconds: '' },
      0
    );
    assert.equal(decimal.ok, false);

    const ok = validateTimeEntry(
      { id: '1', hours: '2', minutes: '59', seconds: '59' },
      0
    );
    assert.equal(ok.ok, true);
  });

  it('evaluate + resize preserves values and recalculates', () => {
    const empty = evaluateTimeAdder(createEmptyInput());
    assert.ok(empty.result);
    assert.equal(empty.result!.formattedResult, '0 hrs | 0 min | 0 sec');

    let input = {
      numberOfEntries: '2',
      entries: [
        { id: 'a', hours: '12', minutes: '30', seconds: '45' },
        { id: 'b', hours: '15', minutes: '40', seconds: '30' },
      ],
    };
    let ev = evaluateTimeAdder(input);
    assert.equal(ev.result?.formattedResult, '28 hrs | 11 min | 15 sec');

    const grown = resizeEntries(input.entries, 5);
    assert.equal(grown.length, 5);
    assert.equal(grown[0]!.hours, '12');
    assert.equal(grown[4]!.hours, '');

    const shrunk = resizeEntries(grown, 3);
    assert.equal(shrunk.length, 3);
    assert.equal(shrunk[0]!.hours, '12');

    input = {
      numberOfEntries: '5',
      entries: grown.map((e, i) =>
        i === 2 ? { ...e, hours: '1', minutes: '0', seconds: '0' } : e
      ),
    };
    ev = evaluateTimeAdder(input);
    assert.equal(ev.result?.hours, 29);

    const cleared = createClearedInput(5);
    assert.equal(cleared.entries.length, 5);
    assert.equal(evaluateTimeAdder(cleared).result?.totalSeconds, 0);
  });
});

{
  const r = calculateTotalTime([...WORKED_EXAMPLE.inputs.entries]);
  assert.equal(r.totalSeconds, WORKED_EXAMPLE.outputs.totalSeconds);
  assert.equal(r.hours, WORKED_EXAMPLE.outputs.hours);
  assert.equal(r.minutes, WORKED_EXAMPLE.outputs.minutes);
  assert.equal(r.seconds, WORKED_EXAMPLE.outputs.seconds);
  assert.equal(r.formattedResult, WORKED_EXAMPLE.outputs.formattedResult);
  assert.equal(r.formattedCompact, WORKED_EXAMPLE.outputs.formattedCompact);
}

console.log('time-adder calculation.test.ts: ok');
