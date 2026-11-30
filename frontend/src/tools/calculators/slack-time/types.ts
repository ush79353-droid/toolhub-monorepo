/**
 * Slack Time Calculator — EST/LST difference (total float style).
 * Date mode uses calendar-day or optional working-day arithmetic.
 * Does not compute free float or a full critical-path network.
 */

export type CalculatorMode = 'dates' | 'duration';
export type SlackCalendarMode = 'calendar' | 'working';
export type DurationUnit = 'minutes' | 'hours' | 'days' | 'weeks';
export type SlackStatus = 'positive' | 'zero' | 'negative';

export const UNIT_LABELS: Record<DurationUnit, string> = {
  minutes: 'Minutes',
  hours: 'Hours',
  days: 'Days',
  weeks: 'Weeks',
};

export interface SlackTimeInput {
  mode: CalculatorMode;
  earliestStartDate: string;
  latestStartDate: string;
  calendarMode: SlackCalendarMode;
  holidaysCsv: string;
  earliestDuration: string;
  latestDuration: string;
  durationUnit: DurationUnit;
}

export interface SlackDateResult {
  kind: 'dates';
  slackDays: number;
  status: SlackStatus;
  calendarMode: SlackCalendarMode;
  earliestStart: string;
  latestStart: string;
  earliestDisplay: string;
  latestDisplay: string;
  basisLabel: string;
  interpretation: string;
  holidayCount: number;
}

export interface SlackDurationResult {
  kind: 'duration';
  slackValue: number;
  unit: DurationUnit;
  status: SlackStatus;
  earliest: number;
  latest: number;
  interpretation: string;
}

export type SlackTimeResult = SlackDateResult | SlackDurationResult;

export type SlackTimeFieldErrors = Partial<
  Record<
    | 'earliestStartDate'
    | 'latestStartDate'
    | 'holidaysCsv'
    | 'earliestDuration'
    | 'latestDuration'
    | 'form',
    string
  >
>;

export function createEmptyInput(): SlackTimeInput {
  return {
    mode: 'dates',
    earliestStartDate: '',
    latestStartDate: '',
    calendarMode: 'calendar',
    holidaysCsv: '',
    earliestDuration: '',
    latestDuration: '',
    durationUnit: 'days',
  };
}

export function createBlankInput(): SlackTimeInput {
  return createEmptyInput();
}

export const EXAMPLE_PRESETS = [
  {
    id: 'exA',
    label: '13 days',
    mode: 'dates' as const,
    earliestStartDate: '2027-03-01',
    latestStartDate: '2027-03-14',
    calendarMode: 'calendar' as const,
    earliestDuration: '',
    latestDuration: '',
    durationUnit: 'days' as const,
  },
  {
    id: 'exB',
    label: 'Zero slack',
    mode: 'dates' as const,
    earliestStartDate: '2027-04-10',
    latestStartDate: '2027-04-10',
    calendarMode: 'calendar' as const,
    earliestDuration: '',
    latestDuration: '',
    durationUnit: 'days' as const,
  },
  {
    id: 'exC',
    label: 'Negative',
    mode: 'dates' as const,
    earliestStartDate: '2027-05-20',
    latestStartDate: '2027-05-15',
    calendarMode: 'calendar' as const,
    earliestDuration: '',
    latestDuration: '',
    durationUnit: 'days' as const,
  },
  {
    id: 'exD',
    label: 'Cross-month',
    mode: 'dates' as const,
    earliestStartDate: '2027-01-28',
    latestStartDate: '2027-02-05',
    calendarMode: 'calendar' as const,
    earliestDuration: '',
    latestDuration: '',
    durationUnit: 'days' as const,
  },
  {
    id: 'exE',
    label: 'Leap year',
    mode: 'dates' as const,
    earliestStartDate: '2028-02-27',
    latestStartDate: '2028-03-02',
    calendarMode: 'calendar' as const,
    earliestDuration: '',
    latestDuration: '',
    durationUnit: 'days' as const,
  },
  {
    id: 'exF',
    label: 'Cross-year',
    mode: 'dates' as const,
    earliestStartDate: '2027-12-28',
    latestStartDate: '2028-01-05',
    calendarMode: 'calendar' as const,
    earliestDuration: '',
    latestDuration: '',
    durationUnit: 'days' as const,
  },
  {
    id: 'exG',
    label: '12 hours',
    mode: 'duration' as const,
    earliestStartDate: '',
    latestStartDate: '',
    calendarMode: 'calendar' as const,
    earliestDuration: '6',
    latestDuration: '18',
    durationUnit: 'hours' as const,
  },
] as const;

export function statusFromSlack(value: number): SlackStatus {
  if (value > 0) return 'positive';
  if (value < 0) return 'negative';
  return 'zero';
}

export function interpretationFor(status: SlackStatus): string {
  if (status === 'positive') {
    return 'Positive Slack — The activity has scheduling flexibility. Based on the supplied start times and schedule assumptions, it may be delayed by this amount without delaying the relevant completion deadline.';
  }
  if (status === 'negative') {
    return 'Negative Slack — The supplied latest start occurs before the earliest start. This may indicate a scheduling conflict, an imposed deadline, or an infeasible schedule requiring review.';
  }
  return 'Zero Slack — The activity has no available start-time flexibility under the supplied schedule. Zero total float often indicates a critical-path activity in a valid CPM network, but these two dates alone cannot verify critical-path membership.';
}
