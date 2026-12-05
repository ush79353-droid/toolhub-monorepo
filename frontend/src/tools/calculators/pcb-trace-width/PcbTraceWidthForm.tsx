'use client';

import * as React from 'react';
import {
  formatAreaMil2,
  formatAreaMm2,
  formatOptional,
  formatWidth,
} from './calculation';
import { PcbTraceWidthDiagram } from './PcbTraceWidthDiagram';
import {
  convertDisplayedCurrent,
  convertDisplayedDeltaT,
  convertDisplayedLength,
  convertDisplayedTemp,
  convertDisplayedThickness,
} from './units';
import {
  CURRENT_UNITS,
  DELTA_T_UNITS,
  GUIDANCE_NOTE,
  LENGTH_UNITS,
  TEMP_UNITS,
  THICKNESS_UNITS,
  WIDTH_UNITS,
  type CurrentUnit,
  type DeltaTUnit,
  type LengthUnit,
  type PcbTraceWidthInput,
  type PcbTraceWidthResult,
  type PtwFieldErrors,
  type TempUnit,
  type ThicknessUnit,
  type TraceLocation,
  type WidthUnit,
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
  input: PcbTraceWidthInput;
  errors: PtwFieldErrors;
  result: PcbTraceWidthResult | null;
  onChange: (next: PcbTraceWidthInput) => void;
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

export function PcbTraceWidthForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const [addIn, setAddIn] = React.useState(false);
  const [outOpen, setOutOpen] = React.useState(true);
  const [addOut, setAddOut] = React.useState(false);
  const patch = (partial: Partial<PcbTraceWidthInput>) =>
    onChange({ ...input, ...partial });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <p className={labelClass}>The trace is…</p>
        <div className="flex flex-col gap-2 sm:flex-row sm:gap-6">
          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="radio"
              name="ptw-loc"
              checked={input.location === 'internal'}
              onChange={() => patch({ location: 'internal' as TraceLocation })}
            />
            Internal
          </label>
          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="radio"
              name="ptw-loc"
              checked={input.location === 'external'}
              onChange={() => patch({ location: 'external' as TraceLocation })}
            />
            External
          </label>
        </div>
      </div>

      <PcbTraceWidthDiagram location={input.location} />

      <div className={`${sectionClass} space-y-3`}>
        <p className="text-[13px] font-semibold text-accent">Inputs</p>
        <div>
          <label className={labelClass} htmlFor="ptw-i">
            Maximum current
          </label>
          <div className="flex gap-2">
            <input
              id="ptw-i"
              className={inputClass}
              inputMode="decimal"
              value={input.current}
              onChange={(e) => patch({ current: e.target.value })}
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
        <div>
          <label className={labelClass} htmlFor="ptw-t">
            Trace thickness
          </label>
          <div className="flex gap-2">
            <input
              id="ptw-t"
              className={inputClass}
              inputMode="decimal"
              value={input.thickness}
              onChange={(e) => patch({ thickness: e.target.value })}
            />
            <select
              className={`${selectClass} w-[5.5rem] shrink-0`}
              value={input.thicknessUnit}
              onChange={(e) => {
                const next = e.target.value as ThicknessUnit;
                patch({
                  thickness: convertDisplayedThickness(
                    input.thickness,
                    input.thicknessUnit,
                    next
                  ),
                  thicknessUnit: next,
                });
              }}
              aria-label="Thickness unit"
            >
              {THICKNESS_UNITS.map((u) => (
                <option key={u.value} value={u.value}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
          <FieldError message={errors.thickness} />
          <p className="mt-1 text-[11px] text-muted-foreground">
            1 oz/ft² ≡ 35 µm copper (documented conversion).
          </p>
        </div>
        <div>
          <label className={labelClass} htmlFor="ptw-dt">
            Maximum desired temperature rise
          </label>
          <div className="flex gap-2">
            <input
              id="ptw-dt"
              className={inputClass}
              inputMode="decimal"
              value={input.deltaT}
              onChange={(e) => patch({ deltaT: e.target.value })}
            />
            <select
              className={`${selectClass} w-[5.5rem] shrink-0`}
              value={input.deltaTUnit}
              onChange={(e) => {
                const next = e.target.value as DeltaTUnit;
                patch({
                  deltaT: convertDisplayedDeltaT(
                    input.deltaT,
                    input.deltaTUnit,
                    next
                  ),
                  deltaTUnit: next,
                });
              }}
              aria-label="Temperature rise unit"
            >
              {DELTA_T_UNITS.map((u) => (
                <option key={u.value} value={u.value}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
          <FieldError message={errors.deltaT} />
        </div>
      </div>

      <Accordion
        title="Additional inputs"
        open={addIn}
        onToggle={() => setAddIn((v) => !v)}
      >
        <div>
          <label className={labelClass} htmlFor="ptw-amb">
            Ambient temperature
          </label>
          <div className="flex gap-2">
            <input
              id="ptw-amb"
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
              aria-label="Ambient unit"
            >
              {TEMP_UNITS.map((u) => (
                <option key={u.value} value={u.value}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
          <FieldError message={errors.ambient} />
        </div>
        <div>
          <label className={labelClass} htmlFor="ptw-len">
            Length of trace
          </label>
          <div className="flex gap-2">
            <input
              id="ptw-len"
              className={inputClass}
              inputMode="decimal"
              value={input.length}
              onChange={(e) => patch({ length: e.target.value })}
              placeholder="Optional — needed for R, V, P"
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
          <label className={labelClass} htmlFor="ptw-rho">
            Copper resistivity ρ₀ (Ω·m)
          </label>
          <input
            id="ptw-rho"
            className={inputClass}
            inputMode="decimal"
            value={input.resistivity}
            onChange={(e) => patch({ resistivity: e.target.value })}
          />
          <FieldError message={errors.resistivity} />
        </div>
        <div>
          <label className={labelClass} htmlFor="ptw-alpha">
            Temperature coefficient α (1/°C)
          </label>
          <input
            id="ptw-alpha"
            className={inputClass}
            inputMode="decimal"
            value={input.alpha}
            onChange={(e) => patch({ alpha: e.target.value })}
          />
          <FieldError message={errors.alpha} />
        </div>
        <div>
          <label className={labelClass} htmlFor="ptw-t0">
            Reference temperature T₀ (°C)
          </label>
          <input
            id="ptw-t0"
            className={inputClass}
            inputMode="decimal"
            value={input.t0}
            onChange={(e) => patch({ t0: e.target.value })}
          />
          <FieldError message={errors.t0} />
        </div>
        <p className="text-xs text-muted-foreground">
          Calculation standard: <strong>IPC-2221</strong> (legacy empirical).
          Not labeled as IPC-2152.
        </p>
      </Accordion>

      <Accordion
        title="Outputs"
        open={outOpen}
        onToggle={() => setOutOpen((v) => !v)}
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="ptw-w-out">
              Trace width (W)
            </label>
            <div className="flex gap-2">
              <input
                id="ptw-w-out"
                readOnly
                className={resultInputClass}
                value={
                  result
                    ? formatWidth(result, input.widthDisplayUnit)
                    : ''
                }
                placeholder="—"
                aria-live="polite"
              />
              <select
                className={`${selectClass} w-[5.5rem] shrink-0`}
                value={input.widthDisplayUnit}
                onChange={(e) =>
                  patch({
                    widthDisplayUnit: e.target.value as WidthUnit,
                  })
                }
                aria-label="Width display unit"
              >
                {WIDTH_UNITS.map((u) => (
                  <option key={u.value} value={u.value}>
                    {u.label}
                  </option>
                ))}
              </select>
            </div>
            {result ? (
              <p className="mt-1 text-[11px] text-muted-foreground">
                {formatOptional(result.widthMm, 'mm')} ·{' '}
                {formatOptional(result.widthUm, 'µm')}
              </p>
            ) : null}
          </div>
          <div>
            <p className={labelClass}>Cross section</p>
            <input
              readOnly
              className={resultInputClass}
              value={
                result
                  ? `${formatAreaMil2(result.areaMil2)} · ${formatAreaMm2(result.areaMm2)}`
                  : ''
              }
              placeholder="—"
            />
          </div>
        </div>
        {result ? (
          <p className="mt-2 text-xs text-muted-foreground">
            IPC-2221 · k={result.k} · verified I≈
            {formatOptional(result.verifiedCurrentA, 'A')}
          </p>
        ) : null}
      </Accordion>

      <Accordion
        title="Additional outputs"
        open={addOut}
        onToggle={() => setAddOut((v) => !v)}
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <p className={labelClass}>Operating temperature</p>
            <input
              readOnly
              className={resultInputClass}
              value={
                result
                  ? formatOptional(result.operatingTempC, '°C')
                  : '—'
              }
            />
            <p className="mt-1 text-[11px] text-muted-foreground">
              T_op = T_ambient + ΔT (model rise)
            </p>
          </div>
          <div>
            <p className={labelClass}>Trace resistance</p>
            <input
              readOnly
              className={resultInputClass}
              value={
                result?.resistanceOhm != null
                  ? formatOptional(result.resistanceOhm, 'Ω')
                  : 'Enter length'
              }
            />
          </div>
          <div>
            <p className={labelClass}>Voltage drop</p>
            <input
              readOnly
              className={resultInputClass}
              value={
                result?.voltageDropV != null
                  ? formatOptional(result.voltageDropV, 'V')
                  : 'Enter length'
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
                  : 'Enter length'
              }
            />
          </div>
        </div>
      </Accordion>
    </div>
  );
}
