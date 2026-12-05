/**
 * LM317 voltage regulator — pure engine (no React / HTTP / Mongo).
 */

import {
  DISCLAIMER,
  DROPOUT_WARN_V,
  MODEL_NOTE,
  type CalcMode,
  type EquationMode,
  type Lm317Result,
  type ResistanceUnit,
} from './types';

export function normalizeResistance(
  value: number,
  unit: ResistanceUnit
): number {
  switch (unit) {
    case 'ohm':
      return value;
    case 'kohm':
      return value * 1e3;
    case 'mohm':
      return value * 1e6;
  }
}

export function formatResistance(ohm: number): string {
  const a = Math.abs(ohm);
  if (a >= 1e6) return `${trimNum(ohm / 1e6)} MΩ`;
  if (a >= 1e3) return `${trimNum(ohm / 1e3)} kΩ`;
  return `${trimNum(ohm)} Ω`;
}

export function formatVoltage(v: number): string {
  return `${trimNum(v)} V`;
}

function trimNum(n: number): string {
  if (!Number.isFinite(n)) return '—';
  return String(parseFloat(n.toPrecision(6)));
}

/** Ideal: Vout = Vref × (1 + R2/R1) */
export function calculateIdealLM317Output(
  r1Ohm: number,
  r2Ohm: number,
  vref: number
): number {
  return vref * (1 + r2Ohm / r1Ohm);
}

/** Full: Vout = Vref × (1 + R2/R1) + Iadj × R2 */
export function calculateLM317Output(
  r1Ohm: number,
  r2Ohm: number,
  vref: number,
  iadjA: number
): number {
  return vref * (1 + r2Ohm / r1Ohm) + iadjA * r2Ohm;
}

/** R2 = (Vtarget − Vref) / (Vref/R1 + Iadj) */
export function calculateLM317R2(
  r1Ohm: number,
  vTarget: number,
  vref: number,
  iadjA: number
): number | { error: string } {
  const den = vref / r1Ohm + iadjA;
  if (!(den > 0) || !Number.isFinite(den)) {
    return { error: 'Cannot solve for R2 with these parameters.' };
  }
  const r2 = (vTarget - vref) / den;
  if (!(r2 >= 0) || !Number.isFinite(r2)) {
    return {
      error:
        'No non-negative R2 satisfies the target. Check that Vtarget > Vref.',
    };
  }
  return r2;
}

/** Ideal R2 = R1 × (Vout/Vref − 1) */
export function calculateIdealLM317R2(
  r1Ohm: number,
  vTarget: number,
  vref: number
): number | { error: string } {
  if (!(vref > 0)) return { error: 'Vref must be positive.' };
  const ratio = vTarget / vref - 1;
  if (!(ratio >= 0) || !Number.isFinite(ratio)) {
    return { error: 'Target voltage must be at least Vref for ideal R2.' };
  }
  return r1Ohm * ratio;
}

/** R1 = (Vref × R2) / (Vtarget − Vref − Iadj × R2) */
export function calculateLM317R1(
  r2Ohm: number,
  vTarget: number,
  vref: number,
  iadjA: number
): number | { error: string } {
  const den = vTarget - vref - iadjA * r2Ohm;
  if (!(Math.abs(den) > 1e-15)) {
    return {
      error:
        'Denominator is zero — no finite R1 for this target, R2, and Iadj.',
    };
  }
  const r1 = (vref * r2Ohm) / den;
  if (!(r1 > 0) || !Number.isFinite(r1)) {
    return {
      error:
        'No positive R1 satisfies the target. Reduce R2/Iadj or raise Vtarget.',
    };
  }
  return r1;
}

/** Ideal R1 = R2 / (Vout/Vref − 1) */
export function calculateIdealLM317R1(
  r2Ohm: number,
  vTarget: number,
  vref: number
): number | { error: string } {
  const den = vTarget / vref - 1;
  if (!(den > 0) || !Number.isFinite(den)) {
    return { error: 'Target voltage must be greater than Vref for ideal R1.' };
  }
  const r1 = r2Ohm / den;
  if (!(r1 > 0) || !Number.isFinite(r1)) {
    return { error: 'No positive ideal R1 for these values.' };
  }
  return r1;
}

export function voltageHeadroomWarning(
  vin: number | null,
  vout: number,
  dropoutV: number = DROPOUT_WARN_V
): string | null {
  if (vin == null) return null;
  if (!(vin > 0)) return 'Input voltage must be positive when provided.';
  if (vin <= vout) {
    return `Vin (${formatVoltage(vin)}) is not above Vout (${formatVoltage(vout)}) — regulation is impossible.`;
  }
  if (vin - vout < dropoutV) {
    return `Vin−Vout = ${formatVoltage(vin - vout)} may be below typical ~${dropoutV} V dropout headroom. Check the datasheet for your load current.`;
  }
  return null;
}

export function outputRangeWarning(vout: number): string | null {
  if (vout < 1.2) {
    return 'Calculated Vout is below the typical LM317 minimum (~1.25 V).';
  }
  if (vout > 37) {
    return 'Calculated Vout exceeds common LM317 adjustable range (~37 V). Verify part ratings and Vin−Vout limits in the datasheet.';
  }
  return null;
}

export function convertLm317(params: {
  mode: CalcMode;
  equation: EquationMode;
  r1Ohm: number;
  r2Ohm: number;
  vTarget: number;
  vin: number | null;
  vref: number;
  iadjA: number;
}): Lm317Result | { error: string } {
  const { mode, equation, vin, vref, iadjA } = params;
  let r1Ohm = params.r1Ohm;
  let r2Ohm = params.r2Ohm;

  if (!(vref > 0) || !Number.isFinite(vref)) {
    return { error: 'Reference voltage must be a positive number.' };
  }
  if (!(iadjA >= 0) || !Number.isFinite(iadjA)) {
    return { error: 'Adjustment current must be zero or positive.' };
  }

  if (mode === 'vout') {
    if (!(r1Ohm > 0)) return { error: 'R1 must be greater than zero.' };
    if (!(r2Ohm >= 0)) return { error: 'R2 must be zero or positive.' };
  } else if (mode === 'r2') {
    if (!(r1Ohm > 0)) return { error: 'R1 must be greater than zero.' };
    if (!(params.vTarget > 0)) {
      return { error: 'Target voltage must be positive.' };
    }
    const solved =
      equation === 'ideal'
        ? calculateIdealLM317R2(r1Ohm, params.vTarget, vref)
        : calculateLM317R2(r1Ohm, params.vTarget, vref, iadjA);
    if (typeof solved === 'object') return solved;
    r2Ohm = solved;
  } else {
    if (!(r2Ohm >= 0)) return { error: 'R2 must be zero or positive.' };
    if (!(params.vTarget > 0)) {
      return { error: 'Target voltage must be positive.' };
    }
    const solved =
      equation === 'ideal'
        ? calculateIdealLM317R1(r2Ohm, params.vTarget, vref)
        : calculateLM317R1(r2Ohm, params.vTarget, vref, iadjA);
    if (typeof solved === 'object') return solved;
    r1Ohm = solved;
  }

  if (!(r1Ohm > 0) || !Number.isFinite(r1Ohm)) {
    return { error: 'R1 must be a finite positive resistance.' };
  }
  if (!(r2Ohm >= 0) || !Number.isFinite(r2Ohm)) {
    return { error: 'R2 must be a finite non-negative resistance.' };
  }

  const voutIdeal = calculateIdealLM317Output(r1Ohm, r2Ohm, vref);
  const voutFull = calculateLM317Output(r1Ohm, r2Ohm, vref, iadjA);
  const vout = equation === 'ideal' ? voutIdeal : voutFull;
  const iadjContributionV = iadjA * r2Ohm;

  if (!Number.isFinite(vout)) {
    return { error: 'Calculation produced a non-finite voltage.' };
  }

  const headroomWarn = voltageHeadroomWarning(vin, vout);
  const rangeWarn = outputRangeWarning(vout);

  let primaryLabel = 'Output voltage';
  let primaryValue = formatVoltage(vout);
  if (mode === 'r2') {
    primaryLabel = 'Required R2';
    primaryValue = formatResistance(r2Ohm);
  } else if (mode === 'r1') {
    primaryLabel = 'Required R1';
    primaryValue = formatResistance(r1Ohm);
  }

  return {
    mode,
    equation,
    r1Ohm,
    r2Ohm,
    vref,
    iadjA,
    vout,
    voutIdeal,
    iadjContributionV,
    vin,
    headroomWarn,
    rangeWarn,
    primaryLabel,
    primaryValue,
    summaryText: [
      'LM317 Calculator',
      `Mode: ${mode} · Equation: ${equation}`,
      `R1 = ${formatResistance(r1Ohm)}`,
      `R2 = ${formatResistance(r2Ohm)}`,
      `Vref = ${formatVoltage(vref)}`,
      `Iadj = ${trimNum(iadjA * 1e6)} µA`,
      `Vout (full) = ${formatVoltage(voutFull)}`,
      `Vout (ideal) = ${formatVoltage(voutIdeal)}`,
      vin != null ? `Vin = ${formatVoltage(vin)}` : '',
    ]
      .filter(Boolean)
      .join('\n'),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: Lm317Result,
  pageUrl: string
): string {
  return [result.summaryText, pageUrl].join('\n');
}
