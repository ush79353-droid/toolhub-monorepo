'use client';

import type {
  IchScoreFieldErrors,
  IchScoreInput,
  IchScoreResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const sectionClass =
  'space-y-3.5 rounded-xl border border-border bg-white p-3.5 sm:p-4';
const inputClass =
  'h-11 w-full min-w-0 rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';
const resultBox =
  'flex min-h-11 items-center rounded-lg border border-sky-200 bg-sky-50/60 px-3 py-2 text-sm tabular-nums text-accent';

interface FormProps {
  input: IchScoreInput;
  errors: IchScoreFieldErrors;
  result: IchScoreResult | null;
  onChange: (input: IchScoreInput) => void;
}

export function IchScoreForm({ input, errors, result, onChange }: FormProps) {
  const set = (patch: Partial<IchScoreInput>) =>
    onChange({ ...input, ...patch });

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <p className="rounded-lg border border-amber-200 bg-amber-50/70 px-3 py-2.5 text-xs leading-relaxed text-amber-950">
        Educational Hemphill ICH Score. Cohort mortality figures are historical
        — not a personal prediction.
      </p>

      <section className={sectionClass} aria-label="ICH inputs">
        <div>
          <label className={labelClass} htmlFor="ich-age">
            Age
          </label>
          <div className="relative">
            <input
              id="ich-age"
              type="number"
              inputMode="decimal"
              min={0}
              max={120}
              step="any"
              className={inputClass}
              value={input.ageRaw}
              onChange={(e) => set({ ageRaw: e.target.value })}
            />
            <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
              years
            </span>
          </div>
          {errors.ageRaw ? (
            <p className="mt-1 text-xs text-destructive">{errors.ageRaw}</p>
          ) : null}
        </div>
        <div>
          <label className={labelClass} htmlFor="ich-gcs">
            Glasgow Coma Scale
          </label>
          <input
            id="ich-gcs"
            type="number"
            inputMode="numeric"
            min={3}
            max={15}
            step={1}
            className={inputClass}
            value={input.gcsRaw}
            onChange={(e) => set({ gcsRaw: e.target.value })}
          />
          {errors.gcsRaw ? (
            <p className="mt-1 text-xs text-destructive">{errors.gcsRaw}</p>
          ) : null}
        </div>
        <div>
          <label className={labelClass} htmlFor="ich-vol">
            ICH Volume
          </label>
          <div className="relative">
            <input
              id="ich-vol"
              type="number"
              inputMode="decimal"
              min={0}
              step="any"
              className={inputClass}
              value={input.volumeMlRaw}
              onChange={(e) => set({ volumeMlRaw: e.target.value })}
            />
            <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
              mL
            </span>
          </div>
          {errors.volumeMlRaw ? (
            <p className="mt-1 text-xs text-destructive">{errors.volumeMlRaw}</p>
          ) : null}
        </div>
        <fieldset>
          <legend className={labelClass}>Please tick all that apply…</legend>
          <div className="space-y-2">
            <label className="flex cursor-pointer items-start gap-2 text-sm">
              <input
                type="checkbox"
                className="mt-0.5 h-4 w-4 accent-primary"
                checked={input.intraventricular}
                onChange={(e) => set({ intraventricular: e.target.checked })}
              />
              The hemorrhage occurred inside the ventricles
            </label>
            <label className="flex cursor-pointer items-start gap-2 text-sm">
              <input
                type="checkbox"
                className="mt-0.5 h-4 w-4 accent-primary"
                checked={input.infratentorial}
                onChange={(e) => set({ infratentorial: e.target.checked })}
              />
              The hemorrhage&apos;s origin was infratentorial
            </label>
          </div>
        </fieldset>
        <div>
          <label className={labelClass} htmlFor="ich-score">
            ICH Score
          </label>
          <div className="relative">
            <div id="ich-score" className={resultBox} aria-live="polite">
              {result ? result.totalScore : ''}
            </div>
            <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
              points
            </span>
          </div>
          {result?.mortalityNote ? (
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              {result.mortalityNote}
            </p>
          ) : null}
        </div>
      </section>
    </form>
  );
}
