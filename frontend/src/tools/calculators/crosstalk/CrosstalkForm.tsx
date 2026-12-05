'use client';

import type { ReactNode } from 'react';
import {
  GUIDANCE_NOTE,
  type ConductorType,
  type CrosstalkInput,
  type CrosstalkResult,
  type XtFieldErrors,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const resultInputClass =
  'h-11 w-full rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent outline-none';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';

interface Props {
  input: CrosstalkInput;
  errors: XtFieldErrors;
  result: CrosstalkResult | null;
  onChange: (next: CrosstalkInput) => void;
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
  children: ReactNode;
}) {
  return (
    <div className="rounded-xl border border-border bg-muted/15">
      <button
        type="button"
        className="flex w-full items-center justify-between gap-2 px-3.5 py-3 text-left text-[13px] font-semibold text-accent sm:px-4"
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
        <div className="space-y-3.5 border-t border-border px-3.5 pb-3.5 pt-3 sm:px-4">
          {children}
        </div>
      ) : null}
    </div>
  );
}

function MicrostripDiagram() {
  return (
    <svg
      viewBox="0 0 320 160"
      className="mx-auto h-auto w-full max-w-md"
      role="img"
      aria-label="Microstrip cross-section with height h and spacing s"
    >
      <rect x="20" y="110" width="280" height="14" fill="#2c3e50" />
      <text x="160" y="150" textAnchor="middle" fontSize="11" fill="#555">
        Ground plane
      </text>
      <rect x="20" y="70" width="280" height="40" fill="#F5D76E" stroke="#1a1a1a" />
      <rect x="90" y="55" width="36" height="15" rx="2" fill="#1a1a1a" />
      <rect x="190" y="55" width="36" height="15" rx="2" fill="#1a1a1a" />
      <line x1="108" y1="55" x2="108" y2="110" stroke="#c0392b" strokeWidth="1.2" strokeDasharray="3 2" />
      <text x="112" y="95" fontSize="11" fill="#c0392b">
        h
      </text>
      <line x1="126" y1="48" x2="190" y2="48" stroke="#1a1a1a" strokeWidth="1.2" />
      <text x="150" y="42" fontSize="11" fill="#1a1a1a">
        s
      </text>
      <text x="90" y="40" fontSize="11" fill="#1a1a1a">
        aggressor
      </text>
      <text x="190" y="40" fontSize="11" fill="#1a1a1a">
        victim
      </text>
      <text x="30" y="95" fontSize="11" fill="#555">
        εr
      </text>
    </svg>
  );
}

function StriplineDiagram() {
  return (
    <svg
      viewBox="0 0 320 160"
      className="mx-auto h-auto w-full max-w-md"
      role="img"
      aria-label="Stripline cross-section between two reference planes"
    >
      <rect x="20" y="30" width="280" height="12" fill="#2c3e50" />
      <rect x="20" y="42" width="280" height="76" fill="#F5D76E" stroke="#1a1a1a" />
      <rect x="20" y="118" width="280" height="12" fill="#2c3e50" />
      <rect x="90" y="72" width="36" height="14" rx="2" fill="#1a1a1a" />
      <rect x="190" y="72" width="36" height="14" rx="2" fill="#1a1a1a" />
      <line x1="108" y1="86" x2="108" y2="118" stroke="#c0392b" strokeWidth="1.2" strokeDasharray="3 2" />
      <text x="112" y="108" fontSize="11" fill="#c0392b">
        h
      </text>
      <line x1="126" y1="65" x2="190" y2="65" stroke="#1a1a1a" strokeWidth="1.2" />
      <text x="150" y="58" fontSize="11" fill="#1a1a1a">
        s
      </text>
      <text x="24" y="26" fontSize="10" fill="#555">
        Upper plane
      </text>
      <text x="24" y="146" fontSize="10" fill="#555">
        Lower plane
      </text>
    </svg>
  );
}

function UnitField({
  id,
  label,
  unit,
  value,
  onChange,
  error,
}: {
  id: string;
  label: string;
  unit: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
}) {
  return (
    <div className={sectionClass}>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <div className="grid grid-cols-[1fr_auto] items-center gap-2">
        <input
          id={id}
          className={inputClass}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          inputMode="decimal"
        />
        <span className="text-sm text-muted-foreground">{unit}</span>
      </div>
      <FieldError message={error} />
    </div>
  );
}

export function CrosstalkForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const patch = (partial: Partial<CrosstalkInput>) =>
    onChange({ ...input, ...partial });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <p className={labelClass}>Conductor type</p>
        <div className="flex flex-col gap-2 sm:flex-row sm:gap-4">
          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="radio"
              name="xt-type"
              checked={input.conductorType === 'microstrip'}
              onChange={() =>
                patch({ conductorType: 'microstrip' as ConductorType })
              }
              className="accent-primary"
            />
            Microstrip
          </label>
          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="radio"
              name="xt-type"
              checked={input.conductorType === 'stripline'}
              onChange={() =>
                patch({ conductorType: 'stripline' as ConductorType })
              }
              className="accent-primary"
            />
            Stripline
          </label>
        </div>
      </div>

      <div className={sectionClass}>
        {input.conductorType === 'microstrip' ? (
          <MicrostripDiagram />
        ) : (
          <StriplineDiagram />
        )}
      </div>

      <UnitField
        id="xt-tr"
        label="Source rise time"
        unit="ns"
        value={input.riseTimeNs}
        onChange={(riseTimeNs) => patch({ riseTimeNs })}
        error={errors.riseTimeNs}
      />
      <UnitField
        id="xt-vs"
        label="Source voltage"
        unit="V"
        value={input.sourceVoltageV}
        onChange={(sourceVoltageV) => patch({ sourceVoltageV })}
        error={errors.sourceVoltageV}
      />
      <UnitField
        id="xt-L"
        label="Length of parallel routes (L)"
        unit="cm"
        value={input.parallelLengthCm}
        onChange={(parallelLengthCm) => patch({ parallelLengthCm })}
        error={errors.parallelLengthCm}
      />
      <UnitField
        id="xt-h"
        label="Substrate height (h)"
        unit="µm"
        value={input.substrateHeightUm}
        onChange={(substrateHeightUm) => patch({ substrateHeightUm })}
        error={errors.substrateHeightUm}
      />
      <UnitField
        id="xt-s"
        label="Trace spacing (s)"
        unit="µm"
        value={input.traceSpacingUm}
        onChange={(traceSpacingUm) => patch({ traceSpacingUm })}
        error={errors.traceSpacingUm}
      />
      <UnitField
        id="xt-er"
        label="Substrate dielectric"
        unit="εr"
        value={input.dielectricEr}
        onChange={(dielectricEr) => patch({ dielectricEr })}
        error={errors.dielectricEr}
      />

      <Accordion
        title="Results"
        open={input.resultsOpen}
        onToggle={() => patch({ resultsOpen: !input.resultsOpen })}
      >
        <div className={outClass}>
          <label className={labelClass} htmlFor="xt-vc">
            Coupled voltage
          </label>
          <input
            id="xt-vc"
            className={resultInputClass}
            value={result?.displayVc ?? ''}
            readOnly
            disabled
            placeholder="—"
          />
        </div>
        <div className={outClass}>
          <label className={labelClass} htmlFor="xt-k">
            Crosstalk Coefficient
          </label>
          <input
            id="xt-k"
            className={resultInputClass}
            value={result?.displayK ?? ''}
            readOnly
            disabled
            placeholder="—"
          />
        </div>
        {result ? (
          <p className="text-xs text-muted-foreground">
            {result.assumptions}
          </p>
        ) : (
          <p className="text-sm text-muted-foreground">
            Enter valid inputs to estimate NEXT coupling.
          </p>
        )}
      </Accordion>
    </div>
  );
}
