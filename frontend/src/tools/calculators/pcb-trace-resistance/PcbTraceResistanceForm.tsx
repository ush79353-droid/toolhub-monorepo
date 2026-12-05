'use client';

import * as React from 'react';
import { formatOptional, formatResistance } from './calculation';
import { PcbTraceResistanceDiagram } from './PcbTraceResistanceDiagram';
import {
  convertDisplayedCurrent,
  convertDisplayedDim,
  convertDisplayedLength,
  convertDisplayedTemp,
} from './units';
import {
  CURRENT_UNITS,
  DIM_UNITS,
  GUIDANCE_NOTE,
  LENGTH_UNITS,
  RES_UNITS,
  TEMP_UNITS,
  type CurrentUnit,
  type DimUnit,
  type LengthUnit,
  type PcbTraceResistanceInput,
  type PcbTraceResistanceResult,
  type PtrFieldErrors,
  type ResistanceUnit,
  type TempUnit,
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
  input: PcbTraceResistanceInput;
  errors: PtrFieldErrors;
  result: PcbTraceResistanceResult | null;
  onChange: (next: PcbTraceResistanceInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function Accordion({
  title,
  open,
  onToggle,
  children,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-border bg-muted/15">
      <button
        type="button"
        className="flex w-full items-center justify-between gap-2 px-3.5 py-3 text-left text-[13px] font-semibold text-accent"
        aria-expanded={open}
        onClick={onToggle}
      >
        <span>{title}</span>
        <span
          className={`inline-flex h-7 w-7 items-center justify-center rounded-full border border-border bg-white text-xs transition-transform ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden
        >
          ▾
        </span>
      </button>
      {open ? (
        <div className="space-y-3 border-t border-border px-3.5 pb-3.5 pt-3">
          {children}
        </div>
      ) : null}
    </div>
  );
}

export function PcbTraceResistanceForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const [rhoOpen, setRhoOpen] = React.useState(false);
  const [vdOpen, setVdOpen] = React.useState(false);
  const patch = (partial: Partial<PcbTraceResistanceInput>) =>
    onChange({ ...input, ...partial });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={`${sectionClass} space-y-3`}>
        <p className="text-[13px] font-semibold text-accent">Inputs</p>
        <PcbTraceResistanceDiagram />

        <div>
          <label className={labelClass} htmlFor="ptr-w">
            Trace width (W)
          </label>
          <div className="flex gap-2">
            <input
              id="ptr-w"
              className={inputClass}
              inputMode="decimal"
              value={input.width}
              onChange={(e) => patch({ width: e.target.value })}
            />
            <select
              className={`${selectClass} w-[5.5rem] shrink-0`}
              value={input.widthUnit}
              onChange={(e) => {
                const next = e.target.value as DimUnit;
                patch({
                  width: convertDisplayedDim(
                    input.width,
                    input.widthUnit,
                    next
                  ),
                  widthUnit: next,
                });
              }}
              aria-label="Width unit"
            >
              {DIM_UNITS.map((u) => (
                <option key={u.value} value={u.value}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
          <FieldError message={errors.width} />
        </div>

        <div>
          <label className={labelClass} htmlFor="ptr-l">
            Length (L)
          </label>
          <div className="flex gap-2">
            <input
              id="ptr-l"
              className={inputClass}
              inputMode="decimal"
              value={input.length}
              onChange={(e) => patch({ length: e.target.value })}
            />
            <select
              className={`${selectClass} w-[5.5rem] shrink-0`}
              value={input.lengthUnit}
              onChange={(e) => {
                const next = e.target.value as LengthUnit;
                patch({
                  length: convertDisplayedLength(
                    input.length,
                    input.lengthUnit,
                    next
                  ),
                  lengthUnit: next,
                });
              }}
              aria-label="Length unit"
            >
              {LENGTH_UNITS.map((u) => (
                <option key={u.value} value={u.value}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
          <FieldError message={errors.length} />
        </div>

        <div>
          <label className={labelClass} htmlFor="ptr-t">
            Trace thickness (T)
          </label>
          <div className="flex gap-2">
            <input
              id="ptr-t"
              className={inputClass}
              inputMode="decimal"
              value={input.thickness}
              onChange={(e) => patch({ thickness: e.target.value })}
            />
            <select
              className={`${selectClass} w-[5.5rem] shrink-0`}
              value={input.thicknessUnit}
              onChange={(e) => {
                const next = e.target.value as DimUnit;
                patch({
                  thickness: convertDisplayedDim(
                    input.thickness,
                    input.thicknessUnit,
                    next
                  ),
                  thicknessUnit: next,
                });
              }}
              aria-label="Thickness unit"
            >
              {DIM_UNITS.map((u) => (
                <option key={u.value} value={u.value}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
          <FieldError message={errors.thickness} />
        </div>

        <div>
          <label className={labelClass} htmlFor="ptr-amb">
            Ambient temperature (evaluation T)
          </label>
          <div className="flex gap-2">
            <input
              id="ptr-amb"
              className={inputClass}
              inputMode="decimal"
              value={input.ambient}
              onChange={(e) => patch({ ambient: e.target.value })}
            />
            <select
              className={`${selectClass} w-[5.5rem] shrink-0`}
              value={input.ambientUnit}
              onChange={(e) => {
                const next = e.target.value as TempUnit;
                patch({
                  ambient: convertDisplayedTemp(
                    input.ambient,
                    input.ambientUnit,
                    next
                  ),
                  ambientUnit: next,
                });
              }}
              aria-label="Temperature unit"
            >
              {TEMP_UNITS.map((u) => (
                <option key={u.value} value={u.value}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
          <p className="mt-1 text-[11px] text-muted-foreground">
            Used as T in ρ(T)=ρ₀[1+α(T−T₀)].
          </p>
          <FieldError message={errors.ambient} />
        </div>
      </div>

      <Accordion
        title="Resistivity properties"
        open={rhoOpen}
        onToggle={() => setRhoOpen((v) => !v)}
      >
        <div>
          <label className={labelClass} htmlFor="ptr-rho">
            Copper resistivity ρ₀ (Ω·m)
          </label>
          <input
            id="ptr-rho"
            className={inputClass}
            inputMode="decimal"
            value={input.resistivity}
            onChange={(e) => patch({ resistivity: e.target.value })}
          />
          <FieldError message={errors.resistivity} />
        </div>
        <div>
          <label className={labelClass} htmlFor="ptr-alpha">
            Temperature coefficient α (1/°C)
          </label>
          <input
            id="ptr-alpha"
            className={inputClass}
            inputMode="decimal"
            value={input.alpha}
            onChange={(e) => patch({ alpha: e.target.value })}
          />
          <FieldError message={errors.alpha} />
        </div>
        <div>
          <label className={labelClass} htmlFor="ptr-t0">
            Reference temperature T₀ (°C)
          </label>
          <input
            id="ptr-t0"
            className={inputClass}
            inputMode="decimal"
            value={input.t0}
            onChange={(e) => patch({ t0: e.target.value })}
          />
          <FieldError message={errors.t0} />
        </div>
      </Accordion>

      <div className={outClass}>
        <p className="mb-3 text-[13px] font-semibold text-accent">Output</p>
        <div>
          <label className={labelClass} htmlFor="ptr-r">
            Resistance (temperature-corrected)
          </label>
          <div className="flex gap-2">
            <input
              id="ptr-r"
              readOnly
              className={resultInputClass}
              value={
                result
                  ? formatResistance(
                      result.resistanceOhm,
                      input.resistanceDisplayUnit
                    )
                  : ''
              }
              placeholder="—"
              aria-live="polite"
            />
            <select
              className={`${selectClass} w-[5.5rem] shrink-0`}
              value={input.resistanceDisplayUnit}
              onChange={(e) =>
                patch({
                  resistanceDisplayUnit: e.target.value as ResistanceUnit,
                })
              }
              aria-label="Resistance unit"
            >
              {RES_UNITS.map((u) => (
                <option key={u.value} value={u.value}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
        </div>
        {result ? (
          <div className="mt-3 grid gap-2 text-xs text-muted-foreground sm:grid-cols-2">
            <p>
              At T₀: {formatResistance(result.resistanceAtRefOhm, 'ohm')}
            </p>
            <p>A: {formatOptional(result.areaMm2, 'mm²')}</p>
            <p>R/L: {formatOptional(result.resistancePerMeter, 'Ω/m')}</p>
            <p>G: {formatOptional(result.conductanceS, 'S')}</p>
            <p>
              Eval T: {formatOptional(result.evalTempC, '°C')} · T₀{' '}
              {formatOptional(result.t0C, '°C')}
            </p>
          </div>
        ) : null}
      </div>

      <Accordion
        title="Voltage drop calculation"
        open={vdOpen}
        onToggle={() => setVdOpen((v) => !v)}
      >
        <div>
          <label className={labelClass} htmlFor="ptr-i">
            Current
          </label>
          <div className="flex gap-2">
            <input
              id="ptr-i"
              className={inputClass}
              inputMode="decimal"
              value={input.current}
              onChange={(e) => patch({ current: e.target.value })}
              placeholder="Enter current for V and P"
            />
            <select
              className={`${selectClass} w-[5.5rem] shrink-0`}
              value={input.currentUnit}
              onChange={(e) => {
                const next = e.target.value as CurrentUnit;
                patch({
                  current: convertDisplayedCurrent(
                    input.current,
                    input.currentUnit,
                    next
                  ),
                  currentUnit: next,
                });
              }}
              aria-label="Current unit"
            >
              {CURRENT_UNITS.map((u) => (
                <option key={u.value} value={u.value}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
          <FieldError message={errors.current} />
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <p className={labelClass}>Voltage drop</p>
            <input
              readOnly
              className={resultInputClass}
              value={
                result?.voltageDropV != null
                  ? formatOptional(result.voltageDropV, 'V')
                  : 'Enter current'
              }
            />
          </div>
          <div>
            <p className={labelClass}>Voltage drop (mV)</p>
            <input
              readOnly
              className={resultInputClass}
              value={
                result?.voltageDropV != null
                  ? formatOptional(result.voltageDropV * 1000, 'mV')
                  : 'Enter current'
              }
            />
          </div>
          <div>
            <p className={labelClass}>Power dissipation</p>
            <input
              readOnly
              className={resultInputClass}
              value={
                result?.powerWV != null
                  ? formatOptional(result.powerWV, 'W')
                  : 'Enter current'
              }
            />
          </div>
          <div>
            <p className={labelClass}>Current density</p>
            <input
              readOnly
              className={resultInputClass}
              value={
                result?.currentDensityAPerMm2 != null
                  ? formatOptional(result.currentDensityAPerMm2, 'A/mm²')
                  : 'Enter current'
              }
            />
          </div>
        </div>
      </Accordion>
    </div>
  );
}
