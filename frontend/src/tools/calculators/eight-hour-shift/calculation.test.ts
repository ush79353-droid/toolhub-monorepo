import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
  calculateOvernightShift,
  calculatePaidWorkingDuration,
  calculateShiftEndTime,
  calculateTotalElapsedDuration,
  calculateUnpaidBreakDuration,
  formatShiftTime,
  parseShiftTime,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateEightHourShift } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('eight-hour-shift', () => {
  it('8 AM + 8h unpaid 0 → 4 PM', () => {
    const start = parseShiftTime({
      hour: 8,
      minute: 0,
      period: 'AM',
      timeFormat: '12-hour',
    });
    const end = calculateShiftEndTime(start, 8 * 60);
    assert.equal(formatShiftTime(end, '12-hour'), '4:00 PM');
  });

  it('9 AM + 8h → 5 PM; +30m unpaid → 5:30 PM', () => {
    const start = parseShiftTime({
      hour: 9,
      minute: 0,
      period: 'AM',
      timeFormat: '12-hour',
    });
    assert.equal(
      formatShiftTime(calculateShiftEndTime(start, 8 * 60), '12-hour'),
      '5:00 PM'
    );
    const elapsed = calculateTotalElapsedDuration(
      'paid-working-hours',
      8 * 60,
      30
    );
    assert.equal(elapsed, 8 * 60 + 30);
    assert.equal(
      formatShiftTime(calculateShiftEndTime(start, elapsed), '12-hour'),
      '5:30 PM'
    );
  });

  it('9 AM + 8h + 1h unpaid → 6 PM', () => {
    const start = parseShiftTime({
      hour: 9,
      minute: 0,
      period: 'AM',
      timeFormat: '12-hour',
    });
    const elapsed = calculateTotalElapsedDuration(
      'paid-working-hours',
      480,
      60
    );
    assert.equal(
      formatShiftTime(calculateShiftEndTime(start, elapsed), '12-hour'),
      '6:00 PM'
    );
  });

  it('7 AM + 8h + 60m → 4 PM', () => {
    const start = parseShiftTime({
      hour: 7,
      minute: 0,
      period: 'AM',
      timeFormat: '12-hour',
    });
    const elapsed = calculateTotalElapsedDuration(
      'paid-working-hours',
      480,
      60
    );
    assert.equal(
      formatShiftTime(calculateShiftEndTime(start, elapsed), '12-hour'),
      '4:00 PM'
    );
  });

  it('10 PM + 8h + 30m → 6:30 AM next day', () => {
    const start = parseShiftTime({
      hour: 10,
      minute: 0,
      period: 'PM',
      timeFormat: '12-hour',
    });
    const overnight = calculateOvernightShift(start, 480 + 30);
    assert.equal(overnight.dayOffset, 1);
    assert.equal(formatShiftTime(overnight.endClockMinutes, '12-hour'), '6:30 AM');
  });

  it('11 PM + 8h + 30m → 7:30 AM next day', () => {
    const start = parseShiftTime({
      hour: 11,
      minute: 0,
      period: 'PM',
      timeFormat: '12-hour',
    });
    const overnight = calculateOvernightShift(start, 480 + 30);
    assert.equal(overnight.dayOffset, 1);
    assert.equal(formatShiftTime(overnight.endClockMinutes, '12-hour'), '7:30 AM');
  });

  it('elapsed mode: 8h − 30m unpaid = 7.5h paid', () => {
    assert.equal(
      calculatePaidWorkingDuration('total-elapsed-duration', 480, 30),
      450
    );
  });

  it('paid breaks do not extend end in paid-hours mode', () => {
    const unpaid = calculateUnpaidBreakDuration([
      { durationMinutes: 30, type: 'unpaid' },
      { durationMinutes: 15, type: 'paid' },
    ]);
    assert.equal(unpaid, 30);
    const elapsed = calculateTotalElapsedDuration(
      'paid-working-hours',
      480,
      unpaid
    );
    assert.equal(elapsed, 510);
  });

  it('12 AM / 12 PM / 24-hour formatting', () => {
    assert.equal(formatShiftTime(0, '12-hour'), '12:00 AM');
    assert.equal(formatShiftTime(12 * 60, '12-hour'), '12:00 PM');
    assert.equal(formatShiftTime(0, '24-hour'), '00:00');
    assert.equal(formatShiftTime(13 * 60 + 5, '24-hour'), '13:05');
  });

  it('evaluate default fixture: 9 AM, 8h, 30m unpaid → 5:30 PM', () => {
    const input = createEmptyInput();
    input.simpleBreakAmount = '30';
    const { result, errors } = evaluateEightHourShift(input);
    assert.deepEqual(errors, {});
    assert.ok(result);
    assert.equal(result.startTimeLabel, '9:00 AM');
    assert.equal(result.endTimeLabel, '5:30 PM');
    assert.equal(result.paidWorkingMinutes, 480);
    assert.equal(result.unpaidBreakMinutes, 30);
    assert.equal(result.totalElapsedMinutes, 510);
    assert.equal(result.dayOffset, 0);
  });

  it('rejects zero duration and excessive unpaid in elapsed mode', () => {
    const a = createEmptyInput();
    a.durationAmount = '0';
    assert.equal(evaluateEightHourShift(a).result, null);

    const b = createEmptyInput();
    b.calculationMode = 'total-elapsed-duration';
    b.durationAmount = '30';
    b.durationUnit = 'minutes';
    b.simpleBreakAmount = '45';
    assert.equal(evaluateEightHourShift(b).result, null);
  });
});

{
  const input = createEmptyInput();
  input.startHour = WORKED_EXAMPLE.inputs.startHour;
  input.startMinute = WORKED_EXAMPLE.inputs.startMinute;
  input.startPeriod = WORKED_EXAMPLE.inputs.startPeriod;
  input.durationAmount = WORKED_EXAMPLE.inputs.durationAmount;
  input.durationUnit = WORKED_EXAMPLE.inputs.durationUnit;
  input.simpleBreakAmount = WORKED_EXAMPLE.inputs.simpleBreakAmount;
  input.calculationMode = WORKED_EXAMPLE.inputs.calculationMode;
  input.timeFormat = WORKED_EXAMPLE.inputs.timeFormat;
  const { result } = evaluateEightHourShift(input);
  assert.ok(result);
  assert.equal(result.startTimeLabel, WORKED_EXAMPLE.outputs.startTimeLabel);
  assert.equal(result.endTimeLabel, WORKED_EXAMPLE.outputs.endTimeLabel);
  assert.equal(
    result.paidWorkingMinutes,
    WORKED_EXAMPLE.outputs.paidWorkingMinutes,
  );
  assert.equal(
    result.unpaidBreakMinutes,
    WORKED_EXAMPLE.outputs.unpaidBreakMinutes,
  );
  assert.equal(
    result.totalElapsedMinutes,
    WORKED_EXAMPLE.outputs.totalElapsedMinutes,
  );
  assert.equal(result.dayOffset, WORKED_EXAMPLE.outputs.dayOffset);
}
