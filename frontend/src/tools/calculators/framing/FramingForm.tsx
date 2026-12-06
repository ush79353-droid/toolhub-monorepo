'use client';

import type {
  FramingFieldErrors,
  FramingInput,
  FramingResult,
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

interface Props {
  input: FramingInput;
  errors: FramingFieldErrors;
  result: FramingResult | null;
  onChange: (input: FramingInput) => void;
}

export function FramingForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<FramingInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Estimate wall studs from length and on-center spacing, with optional
        waste and PKR cost. Educational only.
      </p>

      <div>
        <label className={labelClass} htmlFor="fr-length">
          Wall length
        </label>
        <div className={shellClass}>
          <input
            id="fr-length"
            className={inputClass}
            inputMode="decimal"
            value={input.wallLengthM}
            onChange={(e) => set({ wallLengthM: e.target.value })}
            autoComplete="off"
          />
          <span className={unitClass}>m</span>
        </div>
        {errors.wallLengthM ? (
          <p className="mt-1 text-xs text-rose-600">{errors.wallLengthM}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="fr-oc">
          OC spacing
        </label>
        <div className={shellClass}>
          <input
            id="fr-oc"
            className={inputClass}
            inputMode="decimal"
            value={input.ocSpacingCm}
            onChange={(e) => set({ ocSpacingCm: e.target.value })}
            autoComplete="off"
          />
          <span className={unitClass}>cm</span>
        </div>
        {errors.ocSpacingCm ? (
          <p className="mt-1 text-xs text-rose-600">{errors.ocSpacingCm}</p>
        ) : null}
      </div>

      <div className={resultRowClass}>
        <span className="text-sm text-muted-foreground">Studs needed</span>
        <span className="text-base font-semibold tabular-nums text-accent">
          {result ? result.studsNeeded : '—'}
        </span>
      </div>

      <p className="text-[13px] font-semibold text-accent">Stud cost</p>
      <div>
        <label className={labelClass} htmlFor="fr-price">
          Price per stud
        </label>
        <div className={shellClass}>
          <input
            id="fr-price"
            className={inputClass}
            inputMode="decimal"
            value={input.pricePerStud}
            onChange={(e) => set({ pricePerStud: e.target.value })}
            autoComplete="off"
          />
          <span className={unitClass}>PKR</span>
        </div>
        {errors.pricePerStud ? (
          <p className="mt-1 text-xs text-rose-600">{errors.pricePerStud}</p>
        ) : null}
      </div>
      <div>
        <label className={labelClass} htmlFor="fr-waste">
          Estimated waste
        </label>
        <div className={shellClass}>
          <input
            id="fr-waste"
            className={inputClass}
            inputMode="decimal"
            value={input.wastePercent}
            onChange={(e) => set({ wastePercent: e.target.value })}
            autoComplete="off"
          />
          <span className={unitClass}>%</span>
        </div>
        {errors.wastePercent ? (
          <p className="mt-1 text-xs text-rose-600">{errors.wastePercent}</p>
        ) : null}
      </div>

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Purchase studs</span>
          <span className="tabular-nums text-accent">
            {result ? result.purchaseStuds : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Total cost</span>
          <span className="text-base font-semibold tabular-nums text-accent">
            {result?.totalCostPkr != null ? `${result.totalCostPkr} PKR` : '—'}
          </span>
        </div>
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}
      {result ? (
        <p className="text-xs leading-relaxed text-muted-foreground">
          {result.interpretation} {result.disclaimer}
        </p>
      ) : null}
    </div>
  );
}
