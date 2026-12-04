export type AhiSeverity = 'normal' | 'mild' | 'moderate' | 'severe' | 'unknown';

export interface AhiInput {
  apneas: string;
  hypopneas: string;
  sleepHours: string;
  sleepMinutes: string;
}

export interface AhiResult {
  ahi: number;
  totalEvents: number;
  sleepHoursExact: number;
  severity: AhiSeverity;
  severityLabel: string;
  formattedAhi: string;
  disclaimer: string;
}

export type AhiFieldErrors = {
  form?: string;
  apneas?: string;
  hypopneas?: string;
  sleepHours?: string;
  sleepMinutes?: string;
  sleepDuration?: string;
};

export function createDefaultInput(): AhiInput {
  return {
    apneas: '',
    hypopneas: '',
    sleepHours: '',
    sleepMinutes: '',
  };
}

export function createEmptyInput(): AhiInput {
  return createDefaultInput();
}

export function inputsEqual(a: AhiInput, b: AhiInput): boolean {
  return (
    a.apneas === b.apneas &&
    a.hypopneas === b.hypopneas &&
    a.sleepHours === b.sleepHours &&
    a.sleepMinutes === b.sleepMinutes
  );
}
