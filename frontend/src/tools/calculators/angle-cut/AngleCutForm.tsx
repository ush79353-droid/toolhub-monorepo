'use client';

import type {
  AngleCutFieldErrors,
  AngleCutInput,
  AngleCutResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const unitClass =
  'shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground';
const resultRowClass =
  'flex items-baseline justify-between gap-3 border-b border-border/60 py-2 last:border-0';
const sectionClass = 'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';

interface Props {
  input: AngleCutInput;
  errors: AngleCutFieldErrors;
  result: AngleCutResult | null;
  onChange: (input: AngleCutInput) => void;
}

function Field({
  id,
  label,
  unit,
  value,
  error,
  onChange,
  hint,
}: {
  id: string;
  label: string;
  unit: string;
  value: string;
  error?: string;
  onChange: (v: string) => void;
  hint?: string;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={`ac-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`ac-${id}`}
          className={inputClass}
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(error)}
          autoComplete="off"
        />
        <span className={unitClass}>{unit}</span>
      </div>
      {hint ? (
        <p className="mt-1 text-[11px] text-muted-foreground">{hint}</p>
      ) : null}
      {error ? <p className="mt-1 text-xs text-rose-600">{error}</p> : null}
    </div>
  );
}

function ResultRow({
  label,
  value,
  unit,
}: {
  label: string;
  value: string;
  unit?: string;
}) {
  return (
    <div className={resultRowClass}>
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="text-sm font-semibold tabular-nums text-accent">
        {value}
        {unit ? (
          <span className="ml-1 text-xs font-normal text-muted-foreground">
            {unit}
          </span>
        ) : null}
      </span>
    </div>
  );
}

export function AngleCutForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<AngleCutInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Knee-brace angle cut layout. Enter plank thickness and exactly three of
        the six bracing lengths. Blank fields are solved from the right-triangle
        geometry.
      </p>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">Bracing detail</h3>
        <Field
          id="t"
          label="Plank thickness (t)"
          unit="cm"
          value={input.thicknessCm}
          error={errors.thicknessCm}
          onChange={(thicknessCm) => set({ thicknessCm })}
        />
      </div>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">Bracing dimensions</h3>
        <p className="text-[11px] text-muted-foreground">
          Input any three values.
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field
            id="A"
            label="Outer part distance (A)"
            unit="cm"
            value={input.outerACm}
            error={errors.outerACm}
            onChange={(outerACm) => set({ outerACm })}
          />
          <Field
            id="a"
            label="Inner part distance (a)"
            unit="cm"
            value={input.innerACm}
            error={errors.innerACm}
            onChange={(innerACm) => set({ innerACm })}
          />
          <Field
            id="ag"
            label="Knee side (aₚ)"
            unit="cm"
            value={input.kneeAgCm}
            error={errors.kneeAgCm}
            onChange={(kneeAgCm) => set({ kneeAgCm })}
          />
          <Field
            id="B"
            label="Outer distance (B)"
            unit="cm"
            value={input.outerBCm}
            error={errors.outerBCm}
            onChange={(outerBCm) => set({ outerBCm })}
          />
          <Field
            id="b"
            label="Inner distance (b)"
            unit="cm"
            value={input.innerBCm}
            error={errors.innerBCm}
            onChange={(innerBCm) => set({ innerBCm })}
          />
          <Field
            id="bp"
            label="Knee side (bₚ)"
            unit="cm"
            value={input.kneeBpCm}
            error={errors.kneeBpCm}
            onChange={(kneeBpCm) => set({ kneeBpCm })}
          />
        </div>
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}

      {result ? (
        <>
          <div className={sectionClass}>
            <h3 className="text-sm font-semibold text-accent">Bracing angle</h3>
            <ResultRow label="Angle α" value={String(result.alphaDeg)} unit="°" />
            <ResultRow label="Angle β" value={String(result.betaDeg)} unit="°" />
          </div>
          <div className={sectionClass}>
            <h3 className="text-sm font-semibold text-accent">
              Cut your plank in these dimensions
            </h3>
            <ResultRow
              label="Outer length of plank (C)"
              value={String(result.C)}
              unit="cm"
            />
            <ResultRow
              label="Inner length of the plank (c)"
              value={String(result.c)}
              unit="cm"
            />
            <ResultRow label="Length Cₐ" value={String(result.CA)} unit="cm" />
            <ResultRow label="Length Cʙ" value={String(result.CB)} unit="cm" />
            <p className="pt-2 text-xs text-muted-foreground">
              {result.interpretation}
            </p>
          </div>
        </>
      ) : null}
    </div>
  );
}
