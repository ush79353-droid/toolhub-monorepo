export interface SobrietyInput {
  sobrietyDateIso: string;
  currentDateIso: string;
}

export interface SobrietyResult {
  years: number;
  months: number;
  days: number;
  totalDays: number;
}

export type SobrietyFieldErrors = {
  form?: string;
  sobrietyDateIso?: string;
  currentDateIso?: string;
};

export function todayIsoLocal(now = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createEmptyInput(): SobrietyInput {
  return { sobrietyDateIso: '', currentDateIso: '' };
}

export function createDefaultInput(now = new Date()): SobrietyInput {
  return {
    sobrietyDateIso: '',
    currentDateIso: todayIsoLocal(now),
  };
}

export function inputsEqual(a: SobrietyInput, b: SobrietyInput): boolean {
  return (
    a.sobrietyDateIso === b.sobrietyDateIso &&
    a.currentDateIso === b.currentDateIso
  );
}
