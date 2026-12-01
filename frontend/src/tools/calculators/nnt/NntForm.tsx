'use client';

import type { NntFieldErrors, NntInput, NntMode, NntResult } from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const sectionClass =
  'space-y-3.5 rounded-xl border border-border bg-white p-3.5 sm:p-4';
const inputClass =
  'h-11 w-full min-w-0 rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';
const resultBox =
  'flex min-h-11 items-center rounded-lg border border-sky-200 bg-sky-50/60 px-3 py-2 text-sm tabular-nums text-accent';

interface FormProps {
  input: NntInput;
  errors: NntFieldErrors;
  result: NntResult | null;
  onChange: (input: NntInput) => void;
}

export function NntForm({ input, errors, result, onChange }: FormProps) {
  const set = (patch: Partial<NntInput>) => onChange({ ...input, ...patch });

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <section className={sectionClass} aria-label="Outcomes">
        <fieldset>
          <legend className={labelClass}>Your outcomes</legend>
          <div className="flex flex-wrap gap-4 text-sm">
            <label className="inline-flex cursor-pointer items-center gap-2">
              <input
                type="radio"
                name="nnt-mode"
                className="h-4 w-4 accent-primary"
                checked={input.mode === 'percent'}
                onChange={() => set({ mode: 'percent' as NntMode })}
              />
              Percentage
            </label>
            <label className="inline-flex cursor-pointer items-center gap-2">
              <input
                type="radio"
                name="nnt-mode"
                className="h-4 w-4 accent-primary"
                checked={input.mode === 'counts'}
                onChange={() => set({ mode: 'counts' })}
              />
              Patient count
            </label>
          </div>
        </fieldset>

        {input.mode === 'percent' ? (
          <>
            <div>
              <label className={labelClass} htmlFor="nnt-ctrl">
                Control group
              </label>
              <div className="relative">
                <input
                  id="nnt-ctrl"
                  type="number"
                  inputMode="decimal"
                  min={0}
                  max={100}
                  step="any"
                  className={inputClass}
                  value={input.controlPctRaw}
                  onChange={(e) => set({ controlPctRaw: e.target.value })}
                />
                <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
                  %
                </span>
              </div>
              {errors.controlPctRaw ? (
                <p className="mt-1 text-xs text-destructive">
                  {errors.controlPctRaw}
                </p>
              ) : null}
            </div>
            <div>
              <label className={labelClass} htmlFor="nnt-exp">
                Experimental group
              </label>
              <div className="relative">
                <input
                  id="nnt-exp"
                  type="number"
                  inputMode="decimal"
                  min={0}
                  max={100}
                  step="any"
                  className={inputClass}
                  value={input.experimentalPctRaw}
                  onChange={(e) => set({ experimentalPctRaw: e.target.value })}
                />
                <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
                  %
                </span>
              </div>
              {errors.experimentalPctRaw ? (
                <p className="mt-1 text-xs text-destructive">
                  {errors.experimentalPctRaw}
                </p>
              ) : null}
            </div>
          </>
        ) : (
          <>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor="nnt-ce">
                  Control events
                </label>
                <input
                  id="nnt-ce"
                  type="number"
                  inputMode="decimal"
                  min={0}
                  className={inputClass}
                  value={input.controlEventsRaw}
                  onChange={(e) => set({ controlEventsRaw: e.target.value })}
                />
                {errors.controlEventsRaw ? (
                  <p className="mt-1 text-xs text-destructive">
                    {errors.controlEventsRaw}
                  </p>
                ) : null}
              </div>
              <div>
                <label className={labelClass} htmlFor="nnt-ct">
                  Control total
                </label>
                <input
                  id="nnt-ct"
                  type="number"
                  inputMode="decimal"
                  min={0}
                  className={inputClass}
                  value={input.controlTotalRaw}
                  onChange={(e) => set({ controlTotalRaw: e.target.value })}
                />
                {errors.controlTotalRaw ? (
                  <p className="mt-1 text-xs text-destructive">
                    {errors.controlTotalRaw}
                  </p>
                ) : null}
              </div>
              <div>
                <label className={labelClass} htmlFor="nnt-ee">
                  Experimental events
                </label>
                <input
                  id="nnt-ee"
                  type="number"
                  inputMode="decimal"
                  min={0}
                  className={inputClass}
                  value={input.experimentalEventsRaw}
                  onChange={(e) =>
                    set({ experimentalEventsRaw: e.target.value })
                  }
                />
                {errors.experimentalEventsRaw ? (
                  <p className="mt-1 text-xs text-destructive">
                    {errors.experimentalEventsRaw}
                  </p>
                ) : null}
              </div>
              <div>
                <label className={labelClass} htmlFor="nnt-et">
                  Experimental total
                </label>
                <input
                  id="nnt-et"
                  type="number"
                  inputMode="decimal"
                  min={0}
                  className={inputClass}
                  value={input.experimentalTotalRaw}
                  onChange={(e) =>
                    set({ experimentalTotalRaw: e.target.value })
                  }
                />
                {errors.experimentalTotalRaw ? (
                  <p className="mt-1 text-xs text-destructive">
                    {errors.experimentalTotalRaw}
                  </p>
                ) : null}
              </div>
            </div>
          </>
        )}
      </section>

      <section className={sectionClass} aria-label="Results">
        <div>
          <p className={labelClass}>ARR</p>
          <div className={resultBox} aria-live="polite">
            {result
              ? `${result.arrPercentagePoints} percentage points`
              : '—'}
          </div>
        </div>
        <div>
          <p className={labelClass}>
            {result?.metric === 'NNH' ? 'NNH' : 'NNT'}
          </p>
          <div className={resultBox} aria-live="polite">
            {result?.unavailableReason
              ? result.unavailableReason
              : result?.nntOrNnh != null
                ? String(result.nntOrNnh)
                : '—'}
          </div>
        </div>
        {result?.formulaNote ? (
          <p className="text-xs text-muted-foreground">{result.formulaNote}</p>
        ) : null}
        {result ? (
          <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
        ) : null}
      </section>
    </form>
  );
}
