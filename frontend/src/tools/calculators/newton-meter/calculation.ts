import {
  formatTorque,
  otherTorqueUnitsFromNm,
} from '../../shared/torque';
import {
  NEWTON_METERS_PER_FOOT_POUND,
  TORQUE_UNIT_TO_NM,
  type NewtonMeterInput,
  type NewtonMeterResult,
  type TorqueUnit,
} from './types';

const TORQUE_UNIT_LABEL: Record<TorqueUnit, string> = {
  Nm: 'N·m',
  kNm: 'kN·m',
  mNm: 'mN·m',
  Ncm: 'N·cm',
  Nmm: 'N·mm',
  ftlbf: 'ft·lbf',
  inlbf: 'in·lbf',
  kgfm: 'kgf·m',
  kgfcm: 'kgf·cm',
};

export { formatTorque, NEWTON_METERS_PER_FOOT_POUND };

export function toNewtonMeters(value: number, unit: TorqueUnit): number {
  return value * TORQUE_UNIT_TO_NM[unit];
}

export function fromNewtonMeters(nm: number, unit: TorqueUnit): number {
  return nm / TORQUE_UNIT_TO_NM[unit];
}

export function convertTorque(value: number, from: TorqueUnit, to: TorqueUnit): number {
  if (from === to) return value;
  return fromNewtonMeters(toNewtonMeters(value, from), to);
}

export function newtonMetersToFootPounds(newtonMeters: number): number {
  return newtonMeters / NEWTON_METERS_PER_FOOT_POUND;
}

export function footPoundsToNewtonMeters(footPounds: number): number {
  return footPounds * NEWTON_METERS_PER_FOOT_POUND;
}

export function calculateNewtonMeter(input: NewtonMeterInput): NewtonMeterResult {
  let nm: number;
  if (input.source === 'first') {
    nm = toNewtonMeters(input.first!, input.firstUnit);
  } else {
    nm = toNewtonMeters(input.second!, input.secondUnit);
  }

  return {
    source: input.source,
    nm,
    first: fromNewtonMeters(nm, input.firstUnit),
    second: fromNewtonMeters(nm, input.secondUnit),
    firstUnit: input.firstUnit,
    secondUnit: input.secondUnit,
    otherUnits: otherTorqueUnitsFromNm(nm),
  };
}

/** Multi-line copy/share text for CalculatorActionsBar. */
export function formatResultSummary(
  title: string,
  result: NewtonMeterResult,
  pageUrl?: string
): string {
  if (!Number.isFinite(result.nm)) return '';

  const firstLabel = TORQUE_UNIT_LABEL[result.firstUnit];
  const secondLabel = TORQUE_UNIT_LABEL[result.secondUnit];
  const lines = [`${title} | Omega Calculators`];

  if (result.source === 'first') {
    lines.push(`Input: ${formatTorque(result.first)} ${firstLabel}`);
  } else {
    lines.push(`Input: ${formatTorque(result.second)} ${secondLabel}`);
  }

  lines.push(
    `Conversion: ${formatTorque(result.first)} ${firstLabel} = ${formatTorque(result.second)} ${secondLabel}`
  );
  lines.push(`Canonical: ${formatTorque(result.nm)} N·m`);
  lines.push(`Reference: 1 ft·lbf = ${formatTorque(NEWTON_METERS_PER_FOOT_POUND)} N·m`);

  const url = pageUrl?.trim();
  if (url) lines.push(url);

  return lines.join('\n');
}
