'use client';

import type {
  PineStrawFieldErrors,
  PineStrawInput,
  PineStrawResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: PineStrawInput;
  errors: PineStrawFieldErrors;
  result: PineStrawResult | null;
  onChange: (input: PineStrawInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function PineStrawForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<PineStrawInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        One bale covers roughly 35–40 ft² at a 2–3 inch depth. Default coverage
        is 40 ft²/bale (adjustable).
      </p>
      <div className={sectionClass}>
        <div>
          <label className={labelClass} htmlFor="ps-l">
            Length
          </label>
          <div className={shellClass}>
            <input
              id="ps-l"
              className={inputClass}
              inputMode="decimal"
              value={input.lengthFt}
              onChange={(e) => set({ lengthFt: e.target.value })}
              aria-invalid={Boolean(errors.lengthFt)}
              autoComplete="off"
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              ft
            </span>
          </div>
          <FieldError message={errors.lengthFt} />
        </div>
        <div>
          <label className={labelClass} htmlFor="ps-w">
            Width
          </label>
          <div className={shellClass}>
            <input
              id="ps-w"
              className={inputClass}
              inputMode="decimal"
              value={input.widthFt}
              onChange={(e) => set({ widthFt: e.target.value })}
              aria-invalid={Boolean(errors.widthFt)}
              autoComplete="off"
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              ft
            </span>
          </div>
          <FieldError message={errors.widthFt} />
        </div>
        <details className="rounded-lg border border-border bg-white/60 p-3">
          <summary className="cursor-pointer text-sm font-medium text-accent">
            Bales per square feet
          </summary>
          <div className="mt-3">
            <label className={labelClass} htmlFor="ps-c">
              Coverage per bale
            </label>
            <div className={shellClass}>
              <input
                id="ps-c"
                className={inputClass}
                inputMode="decimal"
                value={input.coverageSqFtPerBale}
                onChange={(e) => set({ coverageSqFtPerBale: e.target.value })}
                aria-invalid={Boolean(errors.coverageSqFtPerBale)}
                autoComplete="off"
              />
              <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
                ft²/bale
              </span>
            </div>
            <FieldError message={errors.coverageSqFtPerBale} />
          </div>
        </details>
        <div>
          <p className={labelClass}>Number of bales needed</p>
          <div className={readClass}>
            {result ? String(result.balesNeeded) : '—'}
          </div>
        </div>
      </div>
      {result ? (
        <p className="text-xs text-muted-foreground">{result.interpretation}</p>
      ) : null}
    </div>
  );
}
