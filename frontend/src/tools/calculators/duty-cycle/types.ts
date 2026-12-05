/**
 * Duty Cycle Calculator — types and defaults.
 */

export type CalcMode = 'pwm' | 'pulse-width';

export type TimeUnit = 'ns' | 'us' | 'ms' | 's';

export const TIME_UNITS: readonly { value: TimeUnit; label: string }[] = [
  { value: 'ns', label: 'ns' },
  { value: 'us', label: 'µs' },
  { value: 'ms', label: 'ms' },
  { value: 's', label: 's' },
];

export interface DutyCycleInput {
  mode: CalcMode;
  /** PWM mode — pulse on time */
  pulseWidth: string;
  pulseWidthUnit: TimeUnit;
  period: string;
  periodUnit: TimeUnit;
  /** Pulse-width mode — duty % */
  dutyCyclePct: string;
  /** Display unit for calculated time results */
  resultTimeUnit: TimeUnit;
}

export interface DutyCycleResult {
  dutyCyclePct: number;
  pulseOnNs: number;
  pulseOffNs: number;
  periodNs: number;
  frequencyHz: number;
  displayDuty: string;
  displayPulseOn: string;
  displayPulseOff: string;
  displayPeriod: string;
  displayFrequency: string;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type DcFieldErrors = {
  pulseWidth?: string;
  period?: string;
  dutyCyclePct?: string;
  form?: string;
};

export const GUIDANCE_NOTE =
  'Choose PWM to find duty cycle from tON and T, or Pulse width to solve tON from D% and T.';

export const MODEL_NOTE =
  'Frequency is 1/T. Ideal PWM average voltage ≈ (D/100)×Vhigh when the signal switches 0↔Vhigh.';

export const DISCLAIMER =
  'Educational calculator for periodic pulse timing. Real circuits include rise/fall times, dead time, and load effects not modeled here.';

/** Article EXAMPLE 1 defaults: 2 ms / 8 ms → 25% */
export function createEmptyInput(): DutyCycleInput {
  return {
    mode: 'pwm',
    pulseWidth: '2',
    pulseWidthUnit: 'ms',
    period: '8',
    periodUnit: 'ms',
    dutyCyclePct: '25',
    resultTimeUnit: 'ms',
  };
}

export function createBlankInput(): DutyCycleInput {
  return {
    mode: 'pwm',
    pulseWidth: '',
    pulseWidthUnit: 'ms',
    period: '',
    periodUnit: 'ms',
    dutyCyclePct: '',
    resultTimeUnit: 'ms',
  };
}
