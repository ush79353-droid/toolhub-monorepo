'use client';

import type {
  RoundPenFieldErrors,
  RoundPenInput,
  RoundPenResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const unitClass =
  'shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center justify-between rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: RoundPenInput;
  errors: RoundPenFieldErrors;
  result: RoundPenResult | null;
  onChange: (input: RoundPenInput) => void;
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
  unit?: string;
  value: string;
  error?: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={`rpen-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`rpen-${id}`}
          className={inputClass}
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(error)}
          autoComplete="off"
        />
        {unit ? <span className={unitClass}>{unit}</span> : null}
      </div>
      {error ? <p className="mt-1 text-xs text-rose-600">{error}</p> : null}
    </div>
  );
}

export function RoundPenForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<RoundPenInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Omni round pen: C=πD; panels=ceil(C÷panel length). Enter diameter or
        circumference plus panel length.
      </p>

      <div className={sectionClass}>
        <Field
          id="d"
          label="Pen diameter"
          unit="m"
          value={input.diameterM}
          error={errors.diameterM}
          onChange={(diameterM) => set({ diameterM })}
        />
        <Field
          id="c"
          label="Pen circumference"
          unit="m"
          value={input.circumferenceM}
          error={errors.circumferenceM}
          onChange={(circumferenceM) => set({ circumferenceM })}
        />
        <Field
          id="L"
          label="Panel length"
          unit="m"
          value={input.panelLengthM}
          error={errors.panelLengthM}
          onChange={(panelLengthM) => set({ panelLengthM })}
        />
        <Field
          id="n"
          label="Number of panels required"
          unit=""
          value={input.panelCount}
          error={errors.panelCount}
          onChange={(panelCount) => set({ panelCount })}
        />
      </div>

      {result ? (
        <div className={sectionClass}>
          <p className="text-sm font-semibold text-accent">Resolved</p>
          <div className={readClass}>
            <span>Ø {result.diameterM.toFixed(3)} m</span>
          </div>
          <div className={readClass}>
            <span>C {result.circumferenceM.toFixed(3)} m</span>
          </div>
          <div className={readClass}>
            <span>
              {result.panelCount} × {result.panelLengthM.toFixed(3)} m panels
            </span>
          </div>
          <p className="text-xs text-muted-foreground">{result.interpretation}</p>
        </div>
      ) : null}

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </div>
  );
}
