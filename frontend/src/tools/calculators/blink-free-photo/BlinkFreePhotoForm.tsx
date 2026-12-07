'use client';

import { BlinkFreeChart } from './BlinkFreeChart';
import {
  GUIDANCE_NOTE,
  LIGHT_OPTIONS,
  defaultOpenProbability,
  type BlinkFreeFieldErrors,
  type BlinkFreeInput,
  type BlinkFreeResult,
  type LightQuality,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const radioRowClass =
  'flex flex-col gap-2 text-sm text-accent';

interface Props {
  input: BlinkFreeInput;
  errors: BlinkFreeFieldErrors;
  result: BlinkFreeResult | null;
  onChange: (next: BlinkFreeInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function BlinkFreePhotoForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const patch = (partial: Partial<BlinkFreeInput>) =>
    onChange({ ...input, ...partial });

  const setLight = (light: LightQuality) => {
    if (input.probabilityFollowsLight) {
      patch({
        light,
        probability: String(defaultOpenProbability(light)),
      });
      return;
    }
    patch({ light });
  };

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="bf-people">
          Number of people (N)
        </label>
        <input
          id="bf-people"
          className={inputClass}
          value={input.people}
          onChange={(e) => patch({ people: e.target.value })}
          inputMode="numeric"
          placeholder="e.g. 5"
        />
        <FieldError message={errors.people} />
      </div>

      <div className={sectionClass}>
        <p className={labelClass}>Light quality</p>
        <div
          className={radioRowClass}
          role="radiogroup"
          aria-label="Light quality"
        >
          {LIGHT_OPTIONS.map((opt) => (
            <label key={opt.id} className="inline-flex items-start gap-2">
              <input
                type="radio"
                name="bf-light"
                className="mt-1"
                checked={input.light === opt.id}
                onChange={() => setLight(opt.id)}
              />
              <span
                className={
                  input.light === opt.id ? 'font-medium' : 'font-normal'
                }
              >
                {opt.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="bf-p">
          Probability
          <span className="font-normal text-muted-foreground">
            (individual eyes-open, 0–1)
          </span>
        </label>
        <input
          id="bf-p"
          className={inputClass}
          value={input.probability}
          onChange={(e) =>
            patch({
              probability: e.target.value,
              probabilityFollowsLight: false,
            })
          }
          inputMode="decimal"
        />
        <p className="mt-1 text-xs text-muted-foreground">
          Default from light: good ≈ 0.9583 (23/24), bad = 0.9375 (15/16). This
          is not a percent — 0.05 means 5%, not 0.05%.
        </p>
        <FieldError message={errors.probability} />
      </div>

      {result ? (
        <div className={`${outClass} space-y-2 text-sm text-accent`}>
          <p>{result.explanationChance}</p>
          <p className="font-medium">{result.explanationPhotos}</p>
          <dl className="grid gap-2 border-t border-primary/15 pt-2 text-xs sm:grid-cols-2">
            <div>
              <dt className="text-muted-foreground">P_open (1 person)</dt>
              <dd className="font-medium tabular-nums">{result.pOpen}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">PS (group blink-free)</dt>
              <dd className="font-medium tabular-nums">{result.ps}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">PF (group fails)</dt>
              <dd className="font-medium tabular-nums">{result.pf}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Photos for 99%</dt>
              <dd className="font-medium tabular-nums">
                {Number.isFinite(result.photosNeeded)
                  ? result.photosNeeded
                  : '—'}
              </dd>
            </div>
          </dl>
        </div>
      ) : null}

      <div className="rounded-xl border border-border bg-muted/15">
        <button
          type="button"
          className="flex w-full items-center justify-between gap-2 px-3.5 py-3 text-left text-[13px] font-semibold text-accent sm:px-4"
          aria-expanded={input.chartOpen}
          onClick={() => patch({ chartOpen: !input.chartOpen })}
        >
          <span>Blink-free photo chart</span>
          <span
            className={`inline-flex h-7 w-7 items-center justify-center rounded-full border border-border bg-white text-xs transition-transform ${
              input.chartOpen ? 'rotate-180' : ''
            }`}
            aria-hidden
          >
            ▾
          </span>
        </button>
        {input.chartOpen ? (
          <div className="space-y-3 border-t border-border px-3.5 pb-3.5 pt-3 sm:px-4">
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className={labelClass} htmlFor="bf-lo">
                  Lower range
                </label>
                <input
                  id="bf-lo"
                  className={inputClass}
                  value={input.chartLower}
                  onChange={(e) => patch({ chartLower: e.target.value })}
                  inputMode="numeric"
                />
                <FieldError message={errors.chartLower} />
              </div>
              <div>
                <label className={labelClass} htmlFor="bf-hi">
                  Upper range
                </label>
                <input
                  id="bf-hi"
                  className={inputClass}
                  value={input.chartUpper}
                  onChange={(e) => patch({ chartUpper: e.target.value })}
                  inputMode="numeric"
                />
                <FieldError message={errors.chartUpper} />
              </div>
            </div>
            {result ? (
              <BlinkFreeChart points={result.chartPoints} />
            ) : (
              <p className="text-xs text-muted-foreground">
                Fix inputs to update the chart.
              </p>
            )}
          </div>
        ) : null}
      </div>
    </div>
  );
}
