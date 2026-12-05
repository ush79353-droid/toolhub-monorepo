'use client';

import * as React from 'react';
import {
  formatCurrent,
  formatOptional,
  formatPower,
} from './calculation';
import {
  convertDisplayedImpedance,
  convertDisplayedVoltage,
} from './units';
import {
  CURRENT_UNITS,
  GUIDANCE_NOTE,
  IMPEDANCE_UNITS,
  POWER_UNITS,
  VOLTAGE_UNITS,
  type CurrentUnit,
  type ImpedanceUnit,
  type PowerUnit,
  type RfFieldErrors,
  type RfUnitInput,
  type RfUnitResult,
  type VoltageUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const resultInputClass =
  'h-11 w-full rounded-lg border border-border bg-muted/30 px-3 font-mono text-sm text-primary outline-none';

interface Props {
  input: RfUnitInput;
  errors: RfFieldErrors;
  result: RfUnitResult | null;
  onChange: (next: RfUnitInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function RfUnitConverterForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const patch = (partial: Partial<RfUnitInput>) =>
    onChange({ ...input, ...partial });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={`${sectionClass} space-y-3`}>
        <div>
          <label className={labelClass} htmlFor="rf-z">
            Impedance (Z)
          </label>
          <div className="flex gap-2">
            <input
              id="rf-z"
              className={inputClass}
              inputMode="decimal"
              value={input.impedance}
              onChange={(e) => patch({ impedance: e.target.value })}
            />
            <select
              className={`${selectClass} w-[5.5rem] shrink-0`}
              value={input.impedanceUnit}
              onChange={(e) => {
                const next = e.target.value as ImpedanceUnit;
                patch({
                  impedance: convertDisplayedImpedance(
                    input.impedance,
                    input.impedanceUnit,
                    next
                  ),
                  impedanceUnit: next,
                });
              }}
              aria-label="Impedance unit"
            >
              {IMPEDANCE_UNITS.map((u) => (
                <option key={u.value} value={u.value}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
          <FieldError message={errors.impedance} />
        </div>

        <div>
          <label className={labelClass} htmlFor="rf-v">
            Voltage (V)
          </label>
          <div className="flex gap-2">
            <input
              id="rf-v"
              className={inputClass}
              inputMode="decimal"
              value={input.voltage}
              onChange={(e) => patch({ voltage: e.target.value })}
            />
            <select
              className={`${selectClass} w-[9rem] shrink-0`}
              value={input.voltageUnit}
              onChange={(e) => {
                const next = e.target.value as VoltageUnit;
                patch({
                  voltage: convertDisplayedVoltage(
                    input.voltage,
                    input.voltageUnit,
                    next
                  ),
                  voltageUnit: next,
                });
              }}
              aria-label="Voltage unit"
            >
              {VOLTAGE_UNITS.map((u) => (
                <option key={u.value} value={u.value}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
          <FieldError message={errors.voltage} />
          <p className="mt-1 text-[11px] text-muted-foreground">
            Power uses RMS · peak/p-p assume sinusoid (√2)
          </p>
        </div>
      </div>

      <div className={`${outClass} space-y-3`}>
        <div>
          <label className={labelClass} htmlFor="rf-p">
            Power (P)
          </label>
          <div className="flex gap-2">
            <input
              id="rf-p"
              readOnly
              className={resultInputClass}
              value={
                result
                  ? formatPower(result.powerW, input.powerDisplayUnit)
                  : ''
              }
              placeholder="—"
              aria-live="polite"
            />
            <select
              className={`${selectClass} w-[5.5rem] shrink-0`}
              value={input.powerDisplayUnit}
              onChange={(e) =>
                patch({
                  powerDisplayUnit: e.target.value as PowerUnit,
                })
              }
              aria-label="Power unit"
            >
              {POWER_UNITS.map((u) => (
                <option key={u.value} value={u.value}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            checked={input.showCurrent}
            onChange={(e) => patch({ showCurrent: e.target.checked })}
          />
          Show the circuit&apos;s current
        </label>

        {input.showCurrent ? (
          <div>
            <label className={labelClass} htmlFor="rf-i">
              Current (I)
            </label>
            <div className="flex gap-2">
              <input
                id="rf-i"
                readOnly
                className={resultInputClass}
                value={
                  result
                    ? formatCurrent(
                        result.currentA,
                        input.currentDisplayUnit
                      )
                    : ''
                }
                placeholder="—"
              />
              <select
                className={`${selectClass} w-[5.5rem] shrink-0`}
                value={input.currentDisplayUnit}
                onChange={(e) =>
                  patch({
                    currentDisplayUnit: e.target.value as CurrentUnit,
                  })
                }
                aria-label="Current unit"
              >
                {CURRENT_UNITS.map((u) => (
                  <option key={u.value} value={u.value}>
                    {u.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        ) : null}

        {result ? (
          <div className="grid gap-1 text-xs text-muted-foreground sm:grid-cols-2">
            <p>Z = {formatOptional(result.zOhm, 'Ω')}</p>
            <p>Vrms = {formatOptional(result.vRms, 'V')}</p>
            <p>Vpeak = {formatOptional(result.vPeak, 'V')}</p>
            <p>Vpp = {formatOptional(result.vPp, 'V')}</p>
            <p>P = {formatOptional(result.powerW * 1000, 'mW')}</p>
            <p>
              dBm ={' '}
              {result.dbm != null ? formatOptional(result.dbm, '') : '−∞'}
            </p>
            <p>
              dBW ={' '}
              {result.dbw != null ? formatOptional(result.dbw, '') : '−∞'}
            </p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
