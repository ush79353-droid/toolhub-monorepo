'use client';

import type {
  EpoxyFieldErrors,
  EpoxyInput,
  EpoxyResult,
  EpoxyShape,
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
  input: EpoxyInput;
  errors: EpoxyFieldErrors;
  result: EpoxyResult | null;
  onChange: (input: EpoxyInput) => void;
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
      <label className={labelClass} htmlFor={`epoxy-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`epoxy-${id}`}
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

export function EpoxyForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<EpoxyInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Estimate epoxy coating volume from thickness and surface size.
        Educational only.
      </p>

      <p className="text-[13px] font-semibold text-accent">
        How thick do you want the epoxy coating?
      </p>
      <Field
        id="thicknessMm"
        label="Coating depth or thickness"
        unit="mm"
        value={input.thicknessMm}
        error={errors.thicknessMm}
        onChange={(thicknessMm) => set({ thicknessMm })}
      />

      <p className="text-[13px] font-semibold text-accent">
        What is the shape and size of your surface?
      </p>
      <div>
        <label className={labelClass} htmlFor="epoxy-shape">
          Surface shape
        </label>
        <div className={shellClass}>
          <select
            id="epoxy-shape"
            className={`${inputClass} appearance-none`}
            value={input.shape}
            onChange={(e) =>
              set({ shape: e.target.value as EpoxyShape })
            }
          >
            <option value="rectangular">Rectangular</option>
            <option value="circular">Circular</option>
          </select>
        </div>
      </div>
      {input.shape === 'rectangular' ? (
        <>
          <Field
            id="lengthCm"
            label="Surface length"
            unit="cm"
            value={input.lengthCm}
            error={errors.lengthCm}
            onChange={(lengthCm) => set({ lengthCm })}
          />
          <Field
            id="widthCm"
            label="Surface width"
            unit="cm"
            value={input.widthCm}
            error={errors.widthCm}
            onChange={(widthCm) => set({ widthCm })}
          />
        </>
      ) : (
        <Field
          id="diameterCm"
          label="Diameter"
          unit="cm"
          value={input.diameterCm}
          error={errors.diameterCm}
          onChange={(diameterCm) => set({ diameterCm })}
        />
      )}

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <p className="mb-1 text-[13px] font-semibold text-accent">
          Here&apos;s how much epoxy resin you&apos;ll need
        </p>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Epoxy volume</span>
          <span className="text-base font-semibold tabular-nums text-accent">
            {result ? `${result.volumeMl} mL` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Volume (L)</span>
          <span className="tabular-nums text-accent">
            {result ? `${result.volumeL} L` : '—'}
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
