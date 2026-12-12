import assert from 'node:assert/strict';
import {
  calculateTimeCard,
  computePayroll,
  computeShift,
  decimalHoursToMinutes,
  formatDecimalHours,
  minutesToDecimalHours,
  parseClockToMinutes,
  shiftGrossMinutes,
  shiftsOverlap,
  splitOvertime,
} from './calculation';
import { createDefaultShift, createEmptyInput, WORK_DAYS } from './types';
import { evaluateTimeCard } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function day(
  key: (typeof WORK_DAYS)[number],
  enabled: boolean,
  start: string,
  end: string,
  breakMin: string,
  endsNextDay = false
) {
  return {
    day: key,
    enabled,
    shifts: [
      {
        id: key,
        startTime: start,
        endTime: end,
        endsNextDay,
        unpaidBreakMinutes: breakMin,
      },
    ],
  };
}

// 1–2 clock parse / same-day
assert.equal(parseClockToMinutes('09:00'), 9 * 60);
assert.equal(parseClockToMinutes('17:15'), 17 * 60 + 15);
assert.equal(shiftGrossMinutes('08:30', '17:15', false), 8 * 60 + 45);

// 3 overnight
assert.equal(shiftGrossMinutes('22:00', '06:00', true), 8 * 60);
assert.equal(shiftGrossMinutes('22:00', '06:00', false), 8 * 60);

// same-time
assert.equal(shiftGrossMinutes('09:00', '09:00', false), 0);
assert.equal(shiftGrossMinutes('09:00', '09:00', true), 24 * 60);

// 4–6 break
{
  const s = computeShift(
    {
      id: 'a',
      startTime: '08:30',
      endTime: '17:15',
      endsNextDay: false,
      unpaidBreakMinutes: '45',
    },
    null
  );
  assert.equal(s.grossMinutes, 525);
  assert.equal(s.breakMinutes, 45);
  assert.equal(s.paidMinutes, 480);
}

{
  const zero = computeShift(
    {
      id: 'b',
      startTime: '09:00',
      endTime: '17:00',
      endsNextDay: false,
      unpaidBreakMinutes: '0',
    },
    null
  );
  assert.equal(zero.paidMinutes, 480);
}

{
  const hour = computeShift(
    {
      id: 'c',
      startTime: '09:00',
      endTime: '17:00',
      endsNextDay: false,
      unpaidBreakMinutes: '60',
    },
    null
  );
  assert.equal(hour.paidMinutes, 420);
}

// break > shift
{
  const bad = computeShift(
    {
      id: 'd',
      startTime: '09:00',
      endTime: '10:00',
      endsNextDay: false,
      unpaidBreakMinutes: '90',
    },
    null
  );
  assert.ok(bad.error);
}

// 7–9 weekly totals default Mon–Fri 9–5 / 60 break → 35h
{
  const input = createEmptyInput();
  const { result, errors } = evaluateTimeCard(input);
  assert.equal(errors.form, undefined);
  assert.ok(result);
  assert.equal(result!.totalPaidMinutes, 5 * 7 * 60);
  assert.equal(result!.totalBreakMinutes, 5 * 60);
  assert.equal(result!.totalGrossMinutes, 5 * 8 * 60);
  assert.equal(formatDecimalHours(result!.totalPaidMinutes), '35.00');
}

// weekends
{
  const input = createEmptyInput();
  input.workingWeekends = true;
  input.days = WORK_DAYS.map((d) =>
    day(d, true, '09:00', '17:00', '60')
  );
  const { result } = evaluateTimeCard(input);
  assert.ok(result);
  assert.equal(result!.totalPaidMinutes, 7 * 7 * 60);
}

// disabled days excluded
{
  const days = WORK_DAYS.map((d) =>
    day(d, d === 'monday', '09:00', '17:00', '0')
  );
  const result = calculateTimeCard({
    days,
    breakMode: 'varies',
    sharedBreakMinutes: null,
    payEnabled: false,
    hourlyRate: null,
    currency: 'USD',
    overtimeEnabled: false,
    overtimeMode: 'weekly',
    weeklyThresholdMinutes: 40 * 60,
    dailyThresholdMinutes: null,
    overtimeMultiplier: 1.5,
    doubleTimeEnabled: false,
    doubleTimeThresholdMinutes: null,
    doubleTimeMultiplier: 2,
    payPeriod: 'weekly',
  });
  assert.equal(result.totalPaidMinutes, 480);
}

// 10–11 decimal
assert.equal(minutesToDecimalHours(450), 7.5);
assert.equal(minutesToDecimalHours(465), 7.75);
assert.equal(minutesToDecimalHours(426), 7.1);
assert.equal(decimalHoursToMinutes(7.5), 450);
assert.equal(decimalHoursToMinutes(7.3), 438); // 7.3h = 7h 18m

// 15–16 multi-shift + overlap
{
  const ok = shiftsOverlap([
    {
      id: '1',
      startTime: '09:00',
      endTime: '12:00',
      endsNextDay: false,
      unpaidBreakMinutes: '0',
    },
    {
      id: '2',
      startTime: '13:00',
      endTime: '18:00',
      endsNextDay: false,
      unpaidBreakMinutes: '0',
    },
  ]);
  assert.equal(ok, false);
  const overlap = shiftsOverlap([
    {
      id: '1',
      startTime: '09:00',
      endTime: '13:00',
      endsNextDay: false,
      unpaidBreakMinutes: '0',
    },
    {
      id: '2',
      startTime: '12:00',
      endTime: '17:00',
      endsNextDay: false,
      unpaidBreakMinutes: '0',
    },
  ]);
  assert.equal(overlap, true);
}

{
  const days = WORK_DAYS.map((d) => ({
    day: d,
    enabled: d === 'monday',
    shifts:
      d === 'monday'
        ? [
            {
              id: '1',
              startTime: '09:00',
              endTime: '12:00',
              endsNextDay: false,
              unpaidBreakMinutes: '0',
            },
            {
              id: '2',
              startTime: '13:00',
              endTime: '18:00',
              endsNextDay: false,
              unpaidBreakMinutes: '0',
            },
          ]
        : [createDefaultShift('0')],
  }));
  const result = calculateTimeCard({
    days,
    breakMode: 'varies',
    sharedBreakMinutes: null,
    payEnabled: false,
    hourlyRate: null,
    currency: 'USD',
    overtimeEnabled: false,
    overtimeMode: 'weekly',
    weeklyThresholdMinutes: 40 * 60,
    dailyThresholdMinutes: null,
    overtimeMultiplier: 1.5,
    doubleTimeEnabled: false,
    doubleTimeThresholdMinutes: null,
    doubleTimeMultiplier: 2,
    payPeriod: 'weekly',
  });
  assert.equal(result.totalPaidMinutes, 8 * 60);
}

// overnight net
{
  const s = computeShift(
    {
      id: 'n',
      startTime: '22:00',
      endTime: '06:00',
      endsNextDay: true,
      unpaidBreakMinutes: '30',
    },
    null
  );
  assert.equal(s.paidMinutes, 7 * 60 + 30);
}

// 17–23 payroll: 46h @ $20, OT 1.5 → $980
{
  const pay = computePayroll(40 * 60, 6 * 60, 0, 20, 1.5, 2);
  assert.equal(pay.regularPay, 800);
  assert.equal(pay.overtimePay, 180);
  assert.equal(pay.totalGrossPay, 980);
}

{
  const days = WORK_DAYS.map((d) => {
    const weekday = d !== 'saturday' && d !== 'sunday';
    // 9.2h × 5 = 46h
    return day(d, weekday, '08:00', '17:12', '0');
  });
  const result = calculateTimeCard({
    days,
    breakMode: 'same',
    sharedBreakMinutes: 0,
    payEnabled: true,
    hourlyRate: 20,
    currency: 'USD',
    overtimeEnabled: true,
    overtimeMode: 'weekly',
    weeklyThresholdMinutes: 40 * 60,
    dailyThresholdMinutes: null,
    overtimeMultiplier: 1.5,
    doubleTimeEnabled: false,
    doubleTimeThresholdMinutes: null,
    doubleTimeMultiplier: 2,
    payPeriod: 'weekly',
  });
  assert.equal(result.totalPaidMinutes, 46 * 60);
  assert.equal(result.regularMinutes, 40 * 60);
  assert.equal(result.overtimeMinutes, 6 * 60);
  assert.equal(result.regularPay, 800);
  assert.equal(result.overtimePay, 180);
  assert.equal(result.totalGrossPay, 980);
}

// no OT
{
  const split = splitOvertime(
    [
      {
        day: 'monday',
        enabled: true,
        label: 'Monday',
        grossMinutes: 480,
        breakMinutes: 0,
        paidMinutes: 480,
        decimalHours: 8,
        dailyOvertimeMinutes: 0,
        shifts: [],
      },
    ],
    {
      enabled: false,
      mode: 'weekly',
      weeklyThresholdMinutes: 40 * 60,
      dailyThresholdMinutes: null,
      doubleTimeEnabled: false,
      doubleTimeThresholdMinutes: null,
    }
  );
  assert.equal(split.overtimeMinutes, 0);
  assert.equal(split.regularMinutes, 480);
}

// daily OT without double-counting weekly
{
  const days = WORK_DAYS.map((d) =>
    day(d, d === 'monday' || d === 'tuesday', '09:00', '19:00', '0')
  );
  // 10h + 10h = 20h; daily thresh 8 → 2+2 OT daily; remaining regular 16; weekly 40 → no weekly OT
  const result = calculateTimeCard({
    days,
    breakMode: 'same',
    sharedBreakMinutes: 0,
    payEnabled: true,
    hourlyRate: 10,
    currency: 'USD',
    overtimeEnabled: true,
    overtimeMode: 'combined',
    weeklyThresholdMinutes: 40 * 60,
    dailyThresholdMinutes: 8 * 60,
    overtimeMultiplier: 1.5,
    doubleTimeEnabled: false,
    doubleTimeThresholdMinutes: null,
    doubleTimeMultiplier: 2,
    payPeriod: 'weekly',
  });
  assert.equal(result.overtimeMinutes, 4 * 60);
  assert.equal(result.regularMinutes, 16 * 60);
}

// zero rate pay
{
  const pay = computePayroll(40 * 60, 0, 0, 0, 1.5, 2);
  assert.equal(pay.totalGrossPay, 0);
}

// biweekly doubles OT-per-week
{
  const days = WORK_DAYS.map((d) =>
    day(d, d !== 'saturday' && d !== 'sunday', '08:00', '17:12', '0')
  );
  const result = calculateTimeCard({
    days,
    breakMode: 'same',
    sharedBreakMinutes: 0,
    payEnabled: true,
    hourlyRate: 20,
    currency: 'USD',
    overtimeEnabled: true,
    overtimeMode: 'weekly',
    weeklyThresholdMinutes: 40 * 60,
    dailyThresholdMinutes: null,
    overtimeMultiplier: 1.5,
    doubleTimeEnabled: false,
    doubleTimeThresholdMinutes: null,
    doubleTimeMultiplier: 2,
    payPeriod: 'biweekly',
  });
  assert.equal(result.totalPaidMinutes, 92 * 60);
  assert.equal(result.totalGrossPay, 1960);
}

// validation rejects negative rate
{
  const input = createEmptyInput();
  input.payEnabled = true;
  input.hourlyRate = '-5';
  const { errors, result } = evaluateTimeCard(input);
  assert.ok(errors.hourlyRate);
  assert.equal(result?.totalGrossPay ?? null, null);
}

{
  const r = calculateTimeCard({ ...WORKED_EXAMPLE.inputs });
  assert.equal(r.totalPaidMinutes, WORKED_EXAMPLE.outputs.totalPaidMinutes);
  assert.equal(r.regularMinutes, WORKED_EXAMPLE.outputs.regularMinutes);
  assert.equal(r.overtimeMinutes, WORKED_EXAMPLE.outputs.overtimeMinutes);
  assert.equal(r.regularPay, WORKED_EXAMPLE.outputs.regularPay);
  assert.equal(r.overtimePay, WORKED_EXAMPLE.outputs.overtimePay);
  assert.equal(r.totalGrossPay, WORKED_EXAMPLE.outputs.totalGrossPay);
  assert.equal(r.totalBreakMinutes, WORKED_EXAMPLE.outputs.totalBreakMinutes);
  assert.equal(r.totalGrossMinutes, WORKED_EXAMPLE.outputs.totalGrossMinutes);
}

console.log('time-card calculation.test.ts: ok');
