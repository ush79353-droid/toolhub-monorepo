'use client';

import type { ReactNode } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import { convertLength, formatMeasurement } from './calculation';
import { LacingDiagram } from './LacingDiagram';
import {
  LACING_PATTERN_LABELS,
  LACING_PATTERNS,
  LENGTH_UNIT_LABELS,
  LENGTH_UNITS,
  type LacingPattern,
  type LengthUnit,
  type ShoelaceFieldErrors,
  type ShoelaceInput,
  type ShoelaceResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

function FieldShell({
  error,
  children,
}: {
  error?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring ${
        error ? 'border-rose-400' : ''
      }`}
    >
      {children}
    </div>
  );
}

function Section({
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
    <div className="rounded-xl border border-border bg-muted/10">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-2 px-3 py-2.5 text-left text-sm font-semibold text-accent"
        aria-expanded={open}
      >
        <span>{title}</span>
        <span className="text-muted-foreground" aria-hidden>
          {open ? '−' : '+'}
        </span>
      </button>
      {open ? (
        <div className="space-y-3 border-t border-border px-3 py-3">{children}</div>
      ) : null}
    </div>
  );
}

interface ShoelaceFormProps {
  input: ShoelaceInput;
  errors: ShoelaceFieldErrors;
  result: ShoelaceResult | null;
  onChange: (next: ShoelaceInput) => void;
  sectionOpen: { setup: boolean; spacing: boolean; advanced: boolean };
  onSectionToggle: (key: 'setup' | 'spacing' | 'advanced') => void;
}

export function ShoelaceForm({
  input,
  errors,
  result,
  onChange,
  sectionOpen,
  onSectionToggle,
}: ShoelaceFormProps) {
  const set = (patch: Partial<ShoelaceInput>) =>
    onChange({ ...input, ...patch });
  const u = input.unit;

  const switchUnit = (next: LengthUnit) => {
    if (next === input.unit) return;
    const fields: (keyof ShoelaceInput)[] = [
      'horizontalSpacing',
      'verticalSpacing',
      'freeEndLength',
      'eyeletAllowance',
    ];
    const patch: Partial<ShoelaceInput> = { unit: next };
    for (const key of fields) {
      const raw = String(input[key] ?? '').trim();
      if (!raw) continue;
      const n = Number(raw.replace(/,/g, ''));
      if (!Number.isFinite(n)) continue;
      patch[key] = String(
        Number(convertLength(n, input.unit, next).toFixed(4)),
      ) as never;
    }
    set(patch);
  };

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        L_total = L_path + F. Path length depends on lacing pattern. Free-end
        length is the combined allowance for both lace ends (knot/bow).
      </p>

      <div className="flex flex-wrap items-center gap-2">
        <label className="text-[13px] font-medium text-accent" htmlFor="sl-unit">
          Units
        </label>
        <select
          id="sl-unit"
          className={`${selectClass} max-w-[120px]`}
          value={input.unit}
          onChange={(e) => switchUnit(e.target.value as LengthUnit)}
        >
          {LENGTH_UNITS.map((unit) => (
            <option key={unit} value={unit}>
              {LENGTH_UNIT_LABELS[unit]}
            </option>
          ))}
        </select>
      </div>

      <Section
        title="Lacing setup"
        open={sectionOpen.setup}
        onToggle={() => onSectionToggle('setup')}
      >
        <div>
          <label className={labelClass} htmlFor="sl-pattern">
            Lacing pattern
            <InfoTooltip text="Each pattern uses a different geometric lace path. Over-under matches criss-cross projected length." />
          </label>
          <select
            id="sl-pattern"
            className={selectClass}
            value={input.pattern}
            onChange={(e) =>
              set({ pattern: e.target.value as LacingPattern })
            }
          >
            {LACING_PATTERNS.map((p) => (
              <option key={p} value={p}>
                {LACING_PATTERN_LABELS[p]}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelClass} htmlFor="sl-pairs">
            Eyelet pairs
            <InfoTooltip text="Number of pairs (left+right). 6 pairs = 12 eyelets. Range 2–20." />
          </label>
          <FieldShell error={errors.eyeletPairs}>
            <input
              id="sl-pairs"
              className={inputClass}
              inputMode="numeric"
              value={input.eyeletPairs}
              onChange={(e) => set({ eyeletPairs: e.target.value })}
              aria-invalid={!!errors.eyeletPairs}
            />
          </FieldShell>
          {errors.eyeletPairs ? (
            <p className="mt-1 text-xs text-rose-600">{errors.eyeletPairs}</p>
          ) : (
            <p className="mt-1 text-xs text-muted-foreground">
              Whole number from 2 to 20
            </p>
          )}
        </div>
      </Section>

      <Section
        title="Spacing & free ends"
        open={sectionOpen.spacing}
        onToggle={() => onSectionToggle('spacing')}
      >
        <div>
          <label className={labelClass} htmlFor="sl-h">
            Horizontal spacing
            <InfoTooltip text="Center-to-center distance between left and right eyelet columns." />
          </label>
          <FieldShell error={errors.horizontalSpacing}>
            <input
              id="sl-h"
              className={inputClass}
              inputMode="decimal"
              value={input.horizontalSpacing}
              onChange={(e) => set({ horizontalSpacing: e.target.value })}
              aria-invalid={!!errors.horizontalSpacing}
            />
            <span className="pr-3 text-xs text-muted-foreground">{u}</span>
          </FieldShell>
          {errors.horizontalSpacing ? (
            <p className="mt-1 text-xs text-rose-600">
              {errors.horizontalSpacing}
            </p>
          ) : null}
        </div>

        <div>
          <label className={labelClass} htmlFor="sl-v">
            Vertical spacing
            <InfoTooltip text="Center-to-center distance between consecutive eyelet rows." />
          </label>
          <FieldShell error={errors.verticalSpacing}>
            <input
              id="sl-v"
              className={inputClass}
              inputMode="decimal"
              value={input.verticalSpacing}
              onChange={(e) => set({ verticalSpacing: e.target.value })}
              aria-invalid={!!errors.verticalSpacing}
            />
            <span className="pr-3 text-xs text-muted-foreground">{u}</span>
          </FieldShell>
          {errors.verticalSpacing ? (
            <p className="mt-1 text-xs text-rose-600">
              {errors.verticalSpacing}
            </p>
          ) : null}
        </div>

        <div>
          <label className={labelClass} htmlFor="sl-f">
            Free-end length
            <InfoTooltip text="Combined allowance for BOTH lace ends, including knot/bow. Not per end." />
          </label>
          <FieldShell error={errors.freeEndLength}>
            <input
              id="sl-f"
              className={inputClass}
              inputMode="decimal"
              value={input.freeEndLength}
              onChange={(e) => set({ freeEndLength: e.target.value })}
              aria-invalid={!!errors.freeEndLength}
            />
            <span className="pr-3 text-xs text-muted-foreground">{u}</span>
          </FieldShell>
          {errors.freeEndLength ? (
            <p className="mt-1 text-xs text-rose-600">{errors.freeEndLength}</p>
          ) : (
            <p className="mt-1 text-xs text-muted-foreground">
              Combined for both ends (default 30 cm)
            </p>
          )}
        </div>
      </Section>

      <Section
        title="Advanced"
        open={sectionOpen.advanced}
        onToggle={() => onSectionToggle('advanced')}
      >
        <div>
          <label className={labelClass} htmlFor="sl-allow">
            Extra eyelet / wrap allowance
            <InfoTooltip text="Optional extra length for wraps through eyelets or thicker lace. Added once to the path." />
          </label>
          <FieldShell error={errors.eyeletAllowance}>
            <input
              id="sl-allow"
              className={inputClass}
              inputMode="decimal"
              value={input.eyeletAllowance}
              onChange={(e) => set({ eyeletAllowance: e.target.value })}
              aria-invalid={!!errors.eyeletAllowance}
            />
            <span className="pr-3 text-xs text-muted-foreground">{u}</span>
          </FieldShell>
          {errors.eyeletAllowance ? (
            <p className="mt-1 text-xs text-rose-600">{errors.eyeletAllowance}</p>
          ) : null}
        </div>
      </Section>

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}

      {result ? (
        <LacingDiagram
          pattern={result.pattern}
          eyeletPairs={result.eyeletPairs}
          horizontalMm={result.horizontalMm}
          verticalMm={result.verticalMm}
          segments={result.segments}
          horizontalLabel={formatMeasurement(result.horizontalMm, u)}
          verticalLabel={formatMeasurement(result.verticalMm, u)}
        />
      ) : (
        <LacingDiagram
          pattern={input.pattern}
          eyeletPairs={Number(input.eyeletPairs) || 6}
          horizontalMm={50}
          verticalMm={20}
          segments={[]}
          horizontalLabel="—"
          verticalLabel="—"
        />
      )}
    </form>
  );
}
