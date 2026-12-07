'use client';

import type {
  BowlSegmentFieldErrors,
  BowlSegmentInput,
  BowlSegmentResult,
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
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';

interface Props {
  input: BowlSegmentInput;
  errors: BowlSegmentFieldErrors;
  result: BowlSegmentResult | null;
  onChange: (input: BowlSegmentInput) => void;
}

function Field({
  id,
  label,
  unit,
  value,
  error,
  onChange,
}: {
  id: string;
  label: string;
  unit: string;
  value: string;
  error?: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={`bs-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`bs-${id}`}
          className={inputClass}
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(error)}
          autoComplete="off"
        />
        <span className={unitClass}>{unit}</span>
      </div>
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

export function BowlSegmentForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<BowlSegmentInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Segmented bowl stave sizes from segment count, ring radii, thickness,
        and optional fudge allowances. Cutting angle α = 180° / n.
      </p>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">Bowl details</h3>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field
            id="n"
            label="Number of segments"
            unit="—"
            value={input.segments}
            error={errors.segments}
            onChange={(segments) => set({ segments })}
          />
          <Field
            id="ro"
            label="Outer ring radius (Rₒ)"
            unit="cm"
            value={input.outerRadiusCm}
            error={errors.outerRadiusCm}
            onChange={(outerRadiusCm) => set({ outerRadiusCm })}
          />
          <Field
            id="ao"
            label="Outer fudge factor (aₒ)"
            unit="cm"
            value={input.outerFudgeCm}
            error={errors.outerFudgeCm}
            onChange={(outerFudgeCm) => set({ outerFudgeCm })}
          />
          <Field
            id="tr"
            label="Ring thickness (Tᵣ)"
            unit="cm"
            value={input.ringThicknessCm}
            error={errors.ringThicknessCm}
            onChange={(ringThicknessCm) => set({ ringThicknessCm })}
          />
          <Field
            id="ri"
            label="Inner ring radius (Rᵢ)"
            unit="cm"
            value={input.innerRadiusCm}
            error={errors.innerRadiusCm}
            onChange={(innerRadiusCm) => set({ innerRadiusCm })}
          />
          <Field
            id="ai"
            label="Inner fudge factor (aᵢ)"
            unit="cm"
            value={input.innerFudgeCm}
            error={errors.innerFudgeCm}
            onChange={(innerFudgeCm) => set({ innerFudgeCm })}
          />
        </div>
        <label className="flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            checked={input.showExtra}
            onChange={(e) => set({ showExtra: e.target.checked })}
          />
          Display other parameters
        </label>
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}

      {result ? (
        <div className={sectionClass}>
          <h3 className="text-sm font-semibold text-accent">Segment details</h3>
          <ResultRow
            label="Segment's thickness (Tₛ)"
            value={String(result.segmentThicknessCm)}
            unit="cm"
          />
          <ResultRow
            label="Segment's inner length (Lᵢ)"
            value={String(result.innerLengthCm)}
            unit="cm"
          />
          <ResultRow
            label="Segment's outer length (Lₒ)"
            value={String(result.outerLengthCm)}
            unit="cm"
          />
          <ResultRow
            label="Cutting angle (α)"
            value={String(result.alphaDeg)}
            unit="deg"
          />
          {input.showExtra ? (
            <>
              <ResultRow
                label="Interior angle (θ)"
                value={String(result.interiorAngleDeg)}
                unit="deg"
              />
              <ResultRow
                label="Outer diameter"
                value={String(result.outerDiameterCm)}
                unit="cm"
              />
              <ResultRow
                label="Inner diameter"
                value={String(result.innerDiameterCm)}
                unit="cm"
              />
              <ResultRow
                label="Outer circumference"
                value={String(result.outerCircumferenceCm)}
                unit="cm"
              />
              <ResultRow
                label="Inner circumference"
                value={String(result.innerCircumferenceCm)}
                unit="cm"
              />
            </>
          ) : null}
          <p className="pt-2 text-xs text-muted-foreground">
            {result.interpretation}
          </p>
        </div>
      ) : null}
    </div>
  );
}
