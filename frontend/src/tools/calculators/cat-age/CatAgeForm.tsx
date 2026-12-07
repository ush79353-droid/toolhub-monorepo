'use client';

import type {
  AgeUnit,
  CatAgeDirection,
  CatAgeFieldErrors,
  CatAgeInput,
  CatAgeResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none disabled:bg-muted/40';
const selectClass =
  'h-11 shrink-0 border-l border-border bg-transparent px-2 text-xs text-muted-foreground outline-none';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';

interface Props {
  input: CatAgeInput;
  errors: CatAgeFieldErrors;
  result: CatAgeResult | null;
  onChange: (input: CatAgeInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function CatAgeForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<CatAgeInput>) =>
    onChange({ ...input, ...patch });

  const catDisplay =
    input.direction === 'cat_to_human'
      ? input.catValue
      : result
        ? String(result.catYears)
        : '';
  const humanDisplay =
    input.direction === 'human_to_cat'
      ? input.humanValue
      : result
        ? String(result.humanYears)
        : '';

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={sectionClass}>
        <fieldset>
          <legend className={labelClass}>Conversion type</legend>
          <div className="flex flex-wrap gap-4 text-sm text-accent">
            {(
              [
                { id: 'cat_to_human', label: 'Cat to human years' },
                { id: 'human_to_cat', label: 'Human to cat years' },
              ] as const
            ).map((opt) => (
              <label key={opt.id} className="inline-flex items-center gap-2">
                <input
                  type="radio"
                  name="cat-age-dir"
                  checked={input.direction === opt.id}
                  onChange={() =>
                    set({
                      direction: opt.id as CatAgeDirection,
                      catValue: '',
                      humanValue: '',
                    })
                  }
                />
                {opt.label}
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <label className={labelClass} htmlFor="cat-years">
            Cat years
          </label>
          <div className={shellClass}>
            <input
              id="cat-years"
              className={inputClass}
              inputMode="decimal"
              value={
                input.direction === 'cat_to_human' ? input.catValue : catDisplay
              }
              disabled={input.direction === 'human_to_cat'}
              onChange={(e) => set({ catValue: e.target.value })}
              aria-invalid={Boolean(errors.catValue)}
              autoComplete="off"
            />
            <select
              className={selectClass}
              aria-label="Cat age unit"
              value={input.catUnit}
              disabled={input.direction === 'human_to_cat'}
              onChange={(e) => set({ catUnit: e.target.value as AgeUnit })}
            >
              <option value="years">years</option>
              <option value="months">months</option>
            </select>
          </div>
          <FieldError message={errors.catValue} />
        </div>

        <div>
          <label className={labelClass} htmlFor="human-years">
            Human years
          </label>
          <div className={shellClass}>
            <input
              id="human-years"
              className={inputClass}
              inputMode="decimal"
              value={
                input.direction === 'human_to_cat'
                  ? input.humanValue
                  : humanDisplay
              }
              disabled={input.direction === 'cat_to_human'}
              onChange={(e) => set({ humanValue: e.target.value })}
              aria-invalid={Boolean(errors.humanValue)}
              autoComplete="off"
            />
            <select
              className={selectClass}
              aria-label="Human age unit"
              value={input.humanUnit}
              disabled={input.direction === 'cat_to_human'}
              onChange={(e) => set({ humanUnit: e.target.value as AgeUnit })}
            >
              <option value="years">years</option>
              <option value="months">months</option>
            </select>
          </div>
          <FieldError message={errors.humanValue} />
        </div>
      </div>

      {result ? (
        <p className="text-xs leading-relaxed text-muted-foreground">
          {result.interpretation} {result.disclaimer}
        </p>
      ) : null}
    </div>
  );
}
