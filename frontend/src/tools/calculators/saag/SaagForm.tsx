'use client';

import { convertAlbuminUnit } from './validation';
import type {
  AlbuminUnit,
  SaagFieldErrors,
  SaagInput,
  SaagResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-[6.5rem] shrink-0 rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

interface Props {
  input: SaagInput;
  errors: SaagFieldErrors;
  result: SaagResult | null;
  onChange: (input: SaagInput) => void;
}

export function SaagForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<SaagInput>) => onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        SAAG = serum albumin − ascitic fluid albumin. High gradient ≥ 1.1 g/dL
        suggests portal hypertension. Use paired samples. Educational only.
      </p>

      <div>
        <label className={labelClass} htmlFor="saag-serum">
          Serum albumin
        </label>
        <div className="flex gap-2">
          <div className={shellClass}>
            <input
              id="saag-serum"
              className={inputClass}
              inputMode="decimal"
              value={input.serumAlbumin}
              onChange={(e) => set({ serumAlbumin: e.target.value })}
              aria-invalid={Boolean(errors.serumAlbumin)}
              autoComplete="off"
            />
          </div>
          <select
            className={selectClass}
            value={input.unit}
            aria-label="Albumin units"
            onChange={(e) =>
              onChange(convertAlbuminUnit(input, e.target.value as AlbuminUnit))
            }
          >
            <option value="g/dL">g/dL</option>
            <option value="g/L">g/L</option>
          </select>
        </div>
        {errors.serumAlbumin ? (
          <p className="mt-1 text-xs text-rose-600">{errors.serumAlbumin}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="saag-ascites">
          Ascitic fluid albumin
        </label>
        <div className="flex gap-2">
          <div className={shellClass}>
            <input
              id="saag-ascites"
              className={inputClass}
              inputMode="decimal"
              value={input.asciticAlbumin}
              onChange={(e) => set({ asciticAlbumin: e.target.value })}
              aria-invalid={Boolean(errors.asciticAlbumin)}
              autoComplete="off"
            />
          </div>
          <span className="flex h-11 items-center text-sm text-muted-foreground">
            {input.unit}
          </span>
        </div>
        {errors.asciticAlbumin ? (
          <p className="mt-1 text-xs text-rose-600">{errors.asciticAlbumin}</p>
        ) : null}
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}

      {result ? (
        <div className="rounded-xl border border-border bg-[#e8f4fa] px-4 py-4">
          <p className="text-center text-xs font-medium uppercase tracking-wide text-muted-foreground">
            SAAG
          </p>
          <p className="mt-1 text-center text-3xl font-semibold tabular-nums text-accent">
            {result.formattedSaag}{' '}
            <span className="text-lg font-medium">{result.unit}</span>
          </p>
          <p className="mt-2 text-center text-sm font-medium text-accent">
            {result.bandLabel}
          </p>
          <p className="mt-2 text-center text-sm text-accent">
            {result.interpretation}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
            {result.disclaimer}
          </p>
        </div>
      ) : (
        <p className="text-xs text-muted-foreground">
          Enter serum and ascitic albumin (blank by default) to compute SAAG.
        </p>
      )}
    </div>
  );
}
