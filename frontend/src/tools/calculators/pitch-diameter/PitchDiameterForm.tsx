'use client';

import * as React from 'react';
import type {
  ExternalPosition,
  InternalPosition,
  PitchDiameterFieldErrors,
  PitchDiameterInput,
  PitchDiameterResult,
  PitchMode,
  ToleranceGrade,
} from './types';
import { PITCH_OPTIONS_MM } from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const unitClass =
  'shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground';
const resultRowClass =
  'flex items-baseline justify-between gap-3 border-b border-border/60 py-2 last:border-0';
const radioRowClass = 'flex flex-wrap gap-2';
const chipClass = (active: boolean) =>
  `h-9 rounded-lg border px-3 text-sm ${
    active
      ? 'border-primary bg-primary/10 font-medium text-accent'
      : 'border-border bg-white text-muted-foreground'
  }`;

interface Props {
  input: PitchDiameterInput;
  errors: PitchDiameterFieldErrors;
  result: PitchDiameterResult | null;
  onChange: (input: PitchDiameterInput) => void;
}

const MODES: { value: PitchMode; label: string }[] = [
  { value: 'external', label: 'External thread dimensions' },
  { value: 'internal', label: 'Internal thread dimensions' },
  { value: 'both', label: 'External & internal thread dimensions' },
];

const EXT_POS: ExternalPosition[] = ['e', 'f', 'g', 'h'];
const INT_POS: InternalPosition[] = ['G', 'H'];
const GRADES: ToleranceGrade[] = ['3', '4', '5', '6', '7', '8', '9'];

export function PitchDiameterForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const [otherOpen, setOtherOpen] = React.useState(false);
  const set = (patch: Partial<PitchDiameterInput>) =>
    onChange({ ...input, ...patch });

  const showExternal = input.mode === 'external' || input.mode === 'both';
  const showInternal = input.mode === 'internal' || input.mode === 'both';

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        ISO metric pitch diameter with tolerance-class limits. Educational
        estimate only.
      </p>

      <fieldset>
        <legend className={labelClass}>I want to calculate…</legend>
        <div className="space-y-2">
          {MODES.map((m) => (
            <label
              key={m.value}
              className="flex cursor-pointer items-center gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                name="pd-mode"
                checked={input.mode === m.value}
                onChange={() => set({ mode: m.value })}
              />
              {m.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label className={labelClass} htmlFor="pd-pitch">
          Thread pitch
        </label>
        <div className={shellClass}>
          <select
            id="pd-pitch"
            className={`${inputClass} appearance-none`}
            value={input.pitchMm}
            onChange={(e) => set({ pitchMm: e.target.value })}
            aria-invalid={Boolean(errors.pitchMm)}
          >
            <option value="">Select pitch</option>
            {PITCH_OPTIONS_MM.map((p) => (
              <option key={p} value={p}>
                {p} mm
              </option>
            ))}
          </select>
          <span className={unitClass}>mm</span>
        </div>
        {errors.pitchMm ? (
          <p className="mt-1 text-xs text-rose-600">{errors.pitchMm}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="pd-major">
          Basic major diameter
        </label>
        <div className={shellClass}>
          <input
            id="pd-major"
            className={inputClass}
            inputMode="decimal"
            value={input.majorDiameterMm}
            onChange={(e) => set({ majorDiameterMm: e.target.value })}
            aria-invalid={Boolean(errors.majorDiameterMm)}
            autoComplete="off"
            placeholder="e.g. 10"
          />
          <span className={unitClass}>mm</span>
        </div>
        {errors.majorDiameterMm ? (
          <p className="mt-1 text-xs text-rose-600">{errors.majorDiameterMm}</p>
        ) : null}
      </div>

      {showExternal ? (
        <div className="space-y-3 rounded-xl border border-border bg-muted/10 p-3">
          <p className="text-[13px] font-medium text-accent">
            External tolerance
          </p>
          <div>
            <span className={labelClass}>Tolerance grade</span>
            <div className={radioRowClass}>
              {GRADES.map((g) => (
                <button
                  key={g}
                  type="button"
                  className={chipClass(input.externalGrade === g)}
                  onClick={() => set({ externalGrade: g })}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>
          <div>
            <span className={labelClass}>Tolerance position</span>
            <div className={radioRowClass}>
              {EXT_POS.map((p) => (
                <button
                  key={p}
                  type="button"
                  className={chipClass(input.externalPosition === p)}
                  onClick={() => set({ externalPosition: p })}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : null}

      {showInternal ? (
        <div className="space-y-3 rounded-xl border border-border bg-muted/10 p-3">
          <p className="text-[13px] font-medium text-accent">
            Internal tolerance
          </p>
          <div>
            <span className={labelClass}>Tolerance grade</span>
            <div className={radioRowClass}>
              {GRADES.map((g) => (
                <button
                  key={`i-${g}`}
                  type="button"
                  className={chipClass(input.internalGrade === g)}
                  onClick={() => set({ internalGrade: g })}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>
          <div>
            <span className={labelClass}>Tolerance position</span>
            <div className={radioRowClass}>
              {INT_POS.map((p) => (
                <button
                  key={p}
                  type="button"
                  className={chipClass(input.internalPosition === p)}
                  onClick={() => set({ internalPosition: p })}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : null}

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">
            Basic pitch diameter
          </span>
          <span className="tabular-nums font-semibold text-accent">
            {result ? `${result.basicPitchDiameterMm} mm` : '—'}
          </span>
        </div>
        {result?.external ? (
          <>
            <div className={resultRowClass}>
              <span className="text-sm text-muted-foreground">
                External max pitch diameter
              </span>
              <span className="tabular-nums text-accent">
                {result.external.maxMm} mm
              </span>
            </div>
            <div className={resultRowClass}>
              <span className="text-sm text-muted-foreground">
                External min pitch diameter
              </span>
              <span className="tabular-nums text-accent">
                {result.external.minMm} mm
              </span>
            </div>
          </>
        ) : null}
        {result?.internal ? (
          <>
            <div className={resultRowClass}>
              <span className="text-sm text-muted-foreground">
                Internal max pitch diameter
              </span>
              <span className="tabular-nums text-accent">
                {result.internal.maxMm} mm
              </span>
            </div>
            <div className={resultRowClass}>
              <span className="text-sm text-muted-foreground">
                Internal min pitch diameter
              </span>
              <span className="tabular-nums text-accent">
                {result.internal.minMm} mm
              </span>
            </div>
          </>
        ) : null}
      </div>

      <div className="rounded-xl border border-border">
        <button
          type="button"
          className="flex w-full items-center justify-between px-3 py-2.5 text-left text-sm font-medium text-accent"
          onClick={() => setOtherOpen((v) => !v)}
          aria-expanded={otherOpen}
        >
          Other measurements
          <span className="text-muted-foreground">{otherOpen ? '−' : '+'}</span>
        </button>
        {otherOpen ? (
          <div className="border-t border-border px-3 py-2">
            <div className={resultRowClass}>
              <span className="text-sm text-muted-foreground">
                Thread height H
              </span>
              <span className="tabular-nums text-accent">
                {result ? `${result.threadHeightMm} mm` : '—'}
              </span>
            </div>
            <div className={resultRowClass}>
              <span className="text-sm text-muted-foreground">
                Basic minor diameter
              </span>
              <span className="tabular-nums text-accent">
                {result ? `${result.basicMinorDiameterMm} mm` : '—'}
              </span>
            </div>
            {result?.external ? (
              <>
                <div className={resultRowClass}>
                  <span className="text-sm text-muted-foreground">
                    External es
                  </span>
                  <span className="tabular-nums text-accent">
                    {result.external.deviationMm} mm
                  </span>
                </div>
                <div className={resultRowClass}>
                  <span className="text-sm text-muted-foreground">
                    External Td₂
                  </span>
                  <span className="tabular-nums text-accent">
                    {result.external.toleranceMm} mm
                  </span>
                </div>
              </>
            ) : null}
            {result?.internal ? (
              <>
                <div className={resultRowClass}>
                  <span className="text-sm text-muted-foreground">
                    Internal EI
                  </span>
                  <span className="tabular-nums text-accent">
                    {result.internal.deviationMm} mm
                  </span>
                </div>
                <div className={resultRowClass}>
                  <span className="text-sm text-muted-foreground">
                    Internal TD₂
                  </span>
                  <span className="tabular-nums text-accent">
                    {result.internal.toleranceMm} mm
                  </span>
                </div>
              </>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}
