'use client';

import type { VerticalCurveResult } from './calculation';
import type {
  VerticalCurveFieldErrors,
  VerticalCurveInput,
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
  input: VerticalCurveInput;
  errors: VerticalCurveFieldErrors;
  result: VerticalCurveResult | null;
  onChange: (input: VerticalCurveInput) => void;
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
      <label className={labelClass} htmlFor={`vc-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`vc-${id}`}
          className={inputClass}
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete="off"
        />
        <span className={unitClass}>{unit}</span>
      </div>
      {error ? <p className="mt-1 text-xs text-rose-600">{error}</p> : null}
    </div>
  );
}

function Read({ label, value, unit }: { label: string; value: string; unit: string }) {
  return (
    <div>
      <p className={labelClass}>{label}</p>
      <div className={readClass}>
        <span>{value}</span>
        <span className="text-xs text-muted-foreground">{unit}</span>
      </div>
    </div>
  );
}

export function VerticalCurveForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<VerticalCurveInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <div className={sectionClass}>
        <Field
          id="bvc"
          label="Elevation of BVC"
          unit="m"
          value={input.elevationBvcM}
          error={errors.elevationBvcM}
          onChange={(elevationBvcM) => set({ elevationBvcM })}
        />
        <Field
          id="g1"
          label="Initial gradient (g₁)"
          unit="%"
          value={input.g1Percent}
          error={errors.g1Percent}
          onChange={(g1Percent) => set({ g1Percent })}
        />
        <Field
          id="g2"
          label="Final gradient (g₂)"
          unit="%"
          value={input.g2Percent}
          error={errors.g2Percent}
          onChange={(g2Percent) => set({ g2Percent })}
        />
        <Field
          id="L"
          label="Length of curve"
          unit="m"
          value={input.lengthM}
          error={errors.lengthM}
          onChange={(lengthM) => set({ lengthM })}
        />
        <Read
          label="Elevation of PVI"
          value={result ? result.elevationPviM.toFixed(4) : '—'}
          unit="m"
        />
        <Read
          label="Elevation of EVC"
          value={result ? result.elevationEvcM.toFixed(4) : '—'}
          unit="m"
        />
      </div>

      <div className={sectionClass}>
        <button
          type="button"
          className="text-sm font-medium text-accent underline-offset-2 hover:underline"
          onClick={() => set({ showPoint: !input.showPoint })}
        >
          {input.showPoint ? 'Hide' : 'Show'} elevation at any point
        </button>
        {input.showPoint ? (
          <>
            <Field
              id="x"
              label="Horizontal distance from BVC (x)"
              unit="m"
              value={input.xM}
              error={errors.xM}
              onChange={(xM) => set({ xM })}
            />
            <Read
              label="Elevation at x"
              value={
                result?.elevationAtXM != null
                  ? result.elevationAtXM.toFixed(4)
                  : '—'
              }
              unit="m"
            />
          </>
        ) : null}
      </div>

      {result ? (
        <p className="text-xs text-muted-foreground">{result.interpretation}</p>
      ) : null}
      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </div>
  );
}
