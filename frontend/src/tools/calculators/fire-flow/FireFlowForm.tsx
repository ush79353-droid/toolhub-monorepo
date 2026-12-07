'use client';

import type {
  FireFlowFieldErrors,
  FireFlowInput,
  FireFlowMethod,
  FireFlowResult,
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
  input: FireFlowInput;
  errors: FireFlowFieldErrors;
  result: FireFlowResult | null;
  onChange: (input: FireFlowInput) => void;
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
      <label className={labelClass} htmlFor={`ff-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`ff-${id}`}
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

export function FireFlowForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<FireFlowInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Required fire flow via National Fire Academy or Iowa State University
        methods. Planning estimate only — not a code approval.
      </p>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          Method and building dimensions
        </h3>
        <fieldset className="space-y-1.5 text-sm">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              checked={input.method === 'nfa'}
              onChange={() => set({ method: 'nfa' as FireFlowMethod })}
            />
            National Fire Academy
          </label>
          <label className="flex items-center gap-2">
            <input
              type="radio"
              checked={input.method === 'isu'}
              onChange={() => set({ method: 'isu' as FireFlowMethod })}
            />
            Iowa State University
          </label>
        </fieldset>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field
            id="l"
            label="Building length"
            unit="m"
            value={input.lengthM}
            error={errors.lengthM}
            onChange={(lengthM) => set({ lengthM })}
          />
          <Field
            id="w"
            label="Building width"
            unit="m"
            value={input.widthM}
            error={errors.widthM}
            onChange={(widthM) => set({ widthM })}
          />
        </div>
        {input.method === 'isu' ? (
          <Field
            id="h"
            label="Building height"
            unit="m"
            value={input.heightM}
            error={errors.heightM}
            onChange={(heightM) => set({ heightM })}
          />
        ) : null}
      </div>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          Additional information
        </h3>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field
            id="inv"
            label="Fire involvement"
            unit="%"
            value={input.involvementPct}
            error={errors.involvementPct}
            onChange={(involvementPct) => set({ involvementPct })}
          />
          <Field
            id="fl"
            label="No. burning floors"
            unit="floors"
            value={input.burningFloors}
            error={errors.burningFloors}
            onChange={(burningFloors) => set({ burningFloors })}
          />
        </div>
      </div>

      <details className={sectionClass}>
        <summary className="cursor-pointer text-sm font-semibold text-accent">
          Interior and exterior exposures
        </summary>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <Field
            id="ie"
            label="Interior exposures"
            unit="0–5"
            value={input.interiorExposures}
            error={errors.interiorExposures}
            onChange={(interiorExposures) => set({ interiorExposures })}
          />
          <Field
            id="ee"
            label="Exterior exposures"
            unit="pcs"
            value={input.exteriorExposures}
            error={errors.exteriorExposures}
            onChange={(exteriorExposures) => set({ exteriorExposures })}
          />
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          Each exposure adds 25% to the base required fire flow.
        </p>
      </details>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          Required fire flow (RFF)
        </h3>
        {result ? (
          <>
            <div className={resultRowClass}>
              <span className="text-sm text-muted-foreground">RFF</span>
              <span className="text-sm font-semibold tabular-nums text-accent">
                {result.rffM3PerMin}
                <span className="ml-1 text-xs font-normal text-muted-foreground">
                  m³/min
                </span>
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              {result.interpretation} {result.disclaimer}
            </p>
          </>
        ) : (
          <p className="text-xs text-muted-foreground">
            Enter building dimensions to estimate RFF.
          </p>
        )}
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </div>
  );
}
