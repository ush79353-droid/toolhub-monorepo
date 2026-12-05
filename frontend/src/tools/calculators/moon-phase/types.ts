/**
 * Moon Phase Calculator — Meeus-style mean synodic approximation (educational).
 * Not a high-precision ephemeris; phase names ±~1 day near transitions.
 */

export type MoonPhaseName =
  | 'New Moon'
  | 'Waxing Crescent'
  | 'First Quarter'
  | 'Waxing Gibbous'
  | 'Full Moon'
  | 'Waning Gibbous'
  | 'Last Quarter'
  | 'Waning Crescent';

export type PhaseEventFocus = 'new' | 'full';

export const PHASE_EVENT_OPTIONS: readonly {
  value: PhaseEventFocus;
  label: string;
}[] = [
  { value: 'new', label: 'New Moon' },
  { value: 'full', label: 'Full Moon' },
];

/** Mean synodic month (days). */
export const SYNODIC_MONTH = 29.530588853;

export const MODEL_NOTE =
  'Phases use a Jean Meeus–style mean lunar elongation / synodic approximation (educational). Illumination and age are derived from mean New Moon timing—not a full lunar ephemeris. Expect roughly day-level phase naming accuracy; times are UTC-based Julian dates converted for display.';

export const DISCLAIMER =
  'Educational astronomy helper only—not for navigation, eclipses planning, or scientific ephemerides.';

export interface MoonPhaseInput {
  date: string;
  displayMore: boolean;
  eventFocus: PhaseEventFocus;
  settingsOpen: boolean;
}

export interface MoonPhaseResult {
  phaseName: MoonPhaseName;
  illumination: number;
  ageInDays: number;
  phaseAngle: number;
  isWaxing: boolean;
  previousNewMoonIso: string;
  nextNewMoonIso: string;
  previousFullMoonIso: string;
  nextFullMoonIso: string;
  focusedEventIso: string;
  focusedEventLabel: string;
  selectedDate: string;
  selectedDateLabel: string;
  primaryLabel: string;
  secondaryLines: string[];
  modelNote: string;
  disclaimer: string;
}

export type MoonPhaseFieldErrors = {
  form?: string;
  date?: string;
};

export function localTodayIso(): string {
  const n = new Date();
  const y = n.getFullYear();
  const m = String(n.getMonth() + 1).padStart(2, '0');
  const d = String(n.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createEmptyInput(
  today: string = localTodayIso()
): MoonPhaseInput {
  return {
    date: today,
    displayMore: false,
    eventFocus: 'full',
    settingsOpen: true,
  };
}

export function createBlankInput(): MoonPhaseInput {
  return {
    date: '',
    displayMore: false,
    eventFocus: 'full',
    settingsOpen: true,
  };
}
