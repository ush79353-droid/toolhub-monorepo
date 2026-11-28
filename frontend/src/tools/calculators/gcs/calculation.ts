/**
 * Glasgow Coma Scale (adult).
 * Teasdale G, Jennett B. Assessment of coma and impaired consciousness.
 * Lancet. 1974;2(7872):81-84.
 *
 * E 1–4, V 1–5, M 1–6. Sum only when all three are assessable numbers.
 * NT (not testable) is recorded in component notation without a total.
 */

import type { EyeChoice, GcsInput, GcsResult, MotorChoice, VerbalChoice } from './types';

export const SOURCE_NOTE =
  'Adult GCS (Teasdale & Jennett, Lancet 1974). Educational bedside consciousness score — not a complete neurologic exam.';

export const DISCLAIMER =
  'Educational Glasgow Coma Scale aid. Clinical context, airway/breathing, and serial assessments matter; not a sole triage decision.';

export const EYE_OPTIONS: { value: EyeChoice; label: string }[] = [
  { value: '', label: 'Select' },
  { value: '4', label: '4 — Spontaneous' },
  { value: '3', label: '3 — To speech' },
  { value: '2', label: '2 — To pain' },
  { value: '1', label: '1 — None' },
  { value: 'NT', label: 'NT — Not testable' },
];

export const VERBAL_OPTIONS: { value: VerbalChoice; label: string }[] = [
  { value: '', label: 'Select' },
  { value: '5', label: '5 — Oriented' },
  { value: '4', label: '4 — Confused' },
  { value: '3', label: '3 — Inappropriate words' },
  { value: '2', label: '2 — Incomprehensible sounds' },
  { value: '1', label: '1 — None' },
  { value: 'NT', label: 'NT — Not testable' },
];

export const MOTOR_OPTIONS: { value: MotorChoice; label: string }[] = [
  { value: '', label: 'Select' },
  { value: '6', label: '6 — Obeys commands' },
  { value: '5', label: '5 — Localizes pain' },
  { value: '4', label: '4 — Withdraws from pain' },
  { value: '3', label: '3 — Abnormal flexion' },
  { value: '2', label: '2 — Extension' },
  { value: '1', label: '1 — None' },
  { value: 'NT', label: 'NT — Not testable' },
];

function token(value: string): string {
  if (value === '') return '?';
  return value;
}

function labelFor(
  value: string,
  options: { value: string; label: string }[],
): string {
  return options.find((o) => o.value === value)?.label ?? 'Select';
}

export function severityForTotal(total: number): string {
  if (total >= 13) return 'Mild impairment of consciousness (GCS 13–15).';
  if (total >= 9) return 'Moderate impairment of consciousness (GCS 9–12).';
  return 'Severe impairment of consciousness (GCS ≤8).';
}

export function calculateGcs(input: GcsInput): GcsResult {
  const notation = `E${token(input.eye)}V${token(input.verbal)}M${token(input.motor)}`;
  const eyeN = Number(input.eye);
  const verbalN = Number(input.verbal);
  const motorN = Number(input.motor);
  const allNumeric =
    input.eye !== '' &&
    input.eye !== 'NT' &&
    input.verbal !== '' &&
    input.verbal !== 'NT' &&
    input.motor !== '' &&
    input.motor !== 'NT' &&
    Number.isFinite(eyeN) &&
    Number.isFinite(verbalN) &&
    Number.isFinite(motorN);

  const total = allNumeric ? eyeN + verbalN + motorN : null;

  return {
    total,
    notation,
    eyeLabel: labelFor(input.eye, EYE_OPTIONS),
    verbalLabel: labelFor(input.verbal, VERBAL_OPTIONS),
    motorLabel: labelFor(input.motor, MOTOR_OPTIONS),
    severity: total != null ? severityForTotal(total) : null,
    disclaimer: DISCLAIMER,
    sourceNote: SOURCE_NOTE,
  };
}
