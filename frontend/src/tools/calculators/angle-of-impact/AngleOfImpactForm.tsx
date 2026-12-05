'use client';

import { AngleOfImpactDiagram } from './AngleOfImpactDiagram';
import {
  GUIDANCE_NOTE,
  LENGTH_UNITS,
  LENGTH_UNIT_LABELS,
  type AngleOfImpactFieldErrors,
  type AngleOfImpactInput,
  type AngleOfImpactResult,
  type LengthUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 shrink-0 rounded-r-lg border-l border-border bg-muted/30 px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass =
  'min-h-11 w-full rounded-lg border border-border bg-muted/30 px-3 py-2 text-sm font-semibold tabular-nums text-accent';

interface Props {
  input: AngleOfImpactInput;
  errors: AngleOfImpactFieldErrors;
  result: AngleOfImpactResult | null;
  onChange: (next: AngleOfImpactInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function AngleOfImpactForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<AngleOfImpactInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <AngleOfImpactDiagram result={result} />

      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        {GUIDANCE_NOTE}
      </p>

      <div>
        <label className={labelClass} htmlFor="aoi-length">
          Length (l)
        </label>
        <div
          className={`flex overflow-hidden rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring ${
            errors.length ? 'border-rose-400' : ''
          }`}
        >
          <input
            id="aoi-length"
            type="text"
            inputMode="decimal"
            className={inputClass}
            value={input.length}
            placeholder="e.g. 10"
            onChange={(e) => set({ length: e.target.value })}
            aria-invalid={Boolean(errors.length)}
          />
          <label className="sr-only" htmlFor="aoi-length-unit">
            Length unit
          </label>
          <select
            id="aoi-length-unit"
            className={selectClass}
            value={input.lengthUnit}
            onChange={(e) =>
              set({ lengthUnit: e.target.value as LengthUnit })
            }
          >
            {LENGTH_UNITS.map((u) => (
              <option key={u} value={u}>
                {LENGTH_UNIT_LABELS[u]}
              </option>
            ))}
          </select>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          Long axis of the elliptical stain.
        </p>
        <FieldError message={errors.length} />
      </div>

      <div>
        <label className={labelClass} htmlFor="aoi-width">
          Width (w)
        </label>
        <div
          className={`flex overflow-hidden rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring ${
            errors.width ? 'border-rose-400' : ''
          }`}
        >
          <input
            id="aoi-width"
            type="text"
            inputMode="decimal"
            className={inputClass}
            value={input.width}
            placeholder="e.g. 5"
            onChange={(e) => set({ width: e.target.value })}
            aria-invalid={Boolean(errors.width)}
          />
          <label className="sr-only" htmlFor="aoi-width-unit">
            Width unit
          </label>
          <select
            id="aoi-width-unit"
            className={selectClass}
            value={input.widthUnit}
            onChange={(e) =>
              set({ widthUnit: e.target.value as LengthUnit })
            }
          >
            {LENGTH_UNITS.map((u) => (
              <option key={u} value={u}>
                {LENGTH_UNIT_LABELS[u]}
              </option>
            ))}
          </select>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          Widest point; must not exceed length under this model.
        </p>
        <FieldError message={errors.width} />
      </div>

      <div>
        <p className={labelClass}>Angle (α)</p>
        <div className={`${outClass} text-lg`} aria-live="polite">
          {result ? result.angleLabel : '—'}
        </div>
        {result ? (
          <div className="mt-3 space-y-2 rounded-xl border border-border bg-muted/10 px-3 py-3 text-xs text-muted-foreground">
            <p className="font-medium text-accent">Formula breakdown</p>
            <ul className="list-disc space-y-1 pl-4">
              {result.formulaSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ul>
            <p className="pt-1">{result.interpretation}</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
