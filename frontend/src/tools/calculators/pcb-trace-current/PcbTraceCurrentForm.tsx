'use client';

import * as React from 'react';
import {
  formatA,
  formatMm2,
  formatOptional,
  sampleCurrentVsWidth,
} from './calculation';
import { PcbTraceDiagram } from './PcbTraceDiagram';
import { convertDisplayedDim, convertDisplayedLength } from './units';
import {
  DIM_UNITS,
  GUIDANCE_NOTE,
  LENGTH_UNITS,
  type DimUnit,
  type LengthUnit,
  type PcbTraceCurrentInput,
  type PcbTraceCurrentResult,
  type PtcFieldErrors,
  type TraceLocation,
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
  input: PcbTraceCurrentInput;
  errors: PtcFieldErrors;
  result: PcbTraceCurrentResult | null;
  onChange: (next: PcbTraceCurrentInput) => void;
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

export function PcbTraceCurrentForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const [addIn, setAddIn] = React.useState(false);
  const [addOut, setAddOut] = React.useState(false);
  const patch = (partial: Partial<PcbTraceCurrentInput>) =>
    onChange({ ...input, ...partial });

  const chart = sampleCurrentVsWidth(
    input.location,
    0.035,
    Math.max(Number(input.deltaT) || 10, 1),
    [0.25, 0.5, 0.75, 1, 1.5, 2, 3]
  );
  const maxI = Math.max(...chart.map((p) => p.currentA), 1);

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
              name="ptc-loc"
              checked={input.location === 'internal'}
              onChange={() => patch({ location: 'internal' as TraceLocation })}
            />
            Internal
          </label>
          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="radio"
              name="ptc-loc"
              checked={input.location === 'external'}
              onChange={() => patch({ location: 'external' as TraceLocation })}
            />
            External
          </label>
        </div>
      </div>

      <PcbTraceDiagram location={input.location} />

      <div className={`${sectionClass} space-y-3`}>
        <p className="text-[13px] font-semibold text-accent">Inputs</p>
        <div>
          <label className={labelClass} htmlFor="ptc-w">
            Trace width
          </label>
          <div className="flex gap-2">
            <input
              id="ptc-w"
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
          <label className={labelClass} htmlFor="ptc-t">
            Trace thickness
          </label>
          <div className="flex gap-2">
            <input
              id="ptc-t"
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
          <label className={labelClass} htmlFor="ptc-dt">
            Maximum desired temperature rise (°C)
          </label>
          <input
            id="ptc-dt"
            className={inputClass}
            inputMode="decimal"
            value={input.deltaT}
            onChange={(e) => patch({ deltaT: e.target.value })}
          />
          <FieldError message={errors.deltaT} />
        </div>
      </div>

      <Accordion
        title="Additional inputs"
        open={addIn}
        onToggle={() => setAddIn((v) => !v)}
      >
        <div>
          <label className={labelClass} htmlFor="ptc-amb">
            Ambient temperature (°C)
          </label>
          <input
            id="ptc-amb"
            className={inputClass}
            inputMode="decimal"
            value={input.ambient}
            onChange={(e) => patch({ ambient: e.target.value })}
          />
          <FieldError message={errors.ambient} />
        </div>
        <div>
          <label className={labelClass} htmlFor="ptc-len">
            Length of trace
          </label>
          <div className="flex gap-2">
            <input
              id="ptc-len"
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
          <label className={labelClass} htmlFor="ptc-rho">
            Copper resistivity ρ₂₀ (Ω·m)
          </label>
          <input
            id="ptc-rho"
            className={inputClass}
            inputMode="decimal"
            value={input.resistivity}
            onChange={(e) => patch({ resistivity: e.target.value })}
          />
          <FieldError message={errors.resistivity} />
        </div>
        <div>
          <label className={labelClass} htmlFor="ptc-alpha">
            Copper temperature coefficient α (1/°C)
          </label>
          <input
            id="ptc-alpha"
            className={inputClass}
            inputMode="decimal"
            value={input.alpha}
            onChange={(e) => patch({ alpha: e.target.value })}
          />
          <FieldError message={errors.alpha} />
        </div>
      </Accordion>

      <div className={outClass}>
        <p className="mb-3 text-[13px] font-semibold text-accent">Outputs</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <p className={labelClass}>Maximum current</p>
            <input
              readOnly
              className={resultInputClass}
              value={result ? formatA(result.maxCurrentA) : ''}
              placeholder="—"
              aria-live="polite"
            />
          </div>
          <div>
            <p className={labelClass}>Cross section</p>
            <input
              readOnly
              className={resultInputClass}
              value={result ? formatMm2(result.areaMm2) : ''}
              placeholder="—"
            />
          </div>
        </div>
        {result ? (
          <p className="mt-2 text-xs text-muted-foreground">
            IPC-2221 · k={result.k} · A={formatOptional(result.areaMil2, 'mil²')}
          </p>
        ) : null}
      </div>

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
          </div>
          <div>
            <p className={labelClass}>Current density</p>
            <input
              readOnly
              className={resultInputClass}
              value={
                result
                  ? formatOptional(result.currentDensityAPerMm2, 'A/mm²')
                  : '—'
              }
            />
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
        <div className="pt-2">
          <p className="mb-2 text-[12px] font-medium text-accent">
            Imax vs width (T=35 µm, your ΔT / location)
          </p>
          <svg
            viewBox="0 0 280 120"
            className="h-auto w-full rounded-lg border border-border bg-white"
            role="img"
            aria-label="Bar chart of allowable current versus trace width"
          >
            {chart.map((p, i) => {
              const barH = (p.currentA / maxI) * 80;
              const x = 30 + i * 34;
              return (
                <g key={p.widthMm}>
                  <rect
                    x={x}
                    y={95 - barH}
                    width="22"
                    height={barH}
                    fill="#2563eb"
                    opacity="0.85"
                  />
                  <text
                    x={x + 11}
                    y={108}
                    textAnchor="middle"
                    fontSize="8"
                    className="fill-muted-foreground"
                  >
                    {p.widthMm}
                  </text>
                </g>
              );
            })}
            <text x="8" y="14" fontSize="9" className="fill-muted-foreground">
              A
            </text>
            <text x="140" y="118" textAnchor="middle" fontSize="8" className="fill-muted-foreground">
              Width (mm)
            </text>
          </svg>
        </div>
      </Accordion>
    </div>
  );
}
