'use client';

import type {
  CatBmiFieldErrors,
  CatBmiInput,
  CatBmiResult,
  LengthUnit,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 shrink-0 border-l border-border bg-transparent px-2 text-xs text-muted-foreground outline-none';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: CatBmiInput;
  errors: CatBmiFieldErrors;
  result: CatBmiResult | null;
  onChange: (input: CatBmiInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function CatBmiForm({ input, errors, result, onChange }: Props) {
  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Measure rib cage at about the 9th rib (behind the front legs) and lower
        back leg from knee to ankle while the cat stands. Screening aid only.
      </p>

      <div className={sectionClass}>
        <div>
          <label className={labelClass} htmlFor="cat-bmi-rib">
            Rib cage circumference
          </label>
          <div className={shellClass}>
            <input
              id="cat-bmi-rib"
              className={inputClass}
              inputMode="decimal"
              value={input.ribCage}
              onChange={(e) => onChange({ ...input, ribCage: e.target.value })}
              aria-invalid={Boolean(errors.ribCage)}
              autoComplete="off"
            />
            <select
              className={selectClass}
              value={input.ribUnit}
              aria-label="Rib cage unit"
              onChange={(e) =>
                onChange({
                  ...input,
                  ribUnit: e.target.value as LengthUnit,
                })
              }
            >
              <option value="cm">cm</option>
              <option value="in">in</option>
            </select>
          </div>
          <FieldError message={errors.ribCage} />
        </div>

        <div>
          <label className={labelClass} htmlFor="cat-bmi-leg">
            Length of the lower back leg
          </label>
          <div className={shellClass}>
            <input
              id="cat-bmi-leg"
              className={inputClass}
              inputMode="decimal"
              value={input.legLength}
              onChange={(e) =>
                onChange({ ...input, legLength: e.target.value })
              }
              aria-invalid={Boolean(errors.legLength)}
              autoComplete="off"
            />
            <select
              className={selectClass}
              value={input.legUnit}
              aria-label="Leg length unit"
              onChange={(e) =>
                onChange({
                  ...input,
                  legUnit: e.target.value as LengthUnit,
                })
              }
            >
              <option value="cm">cm</option>
              <option value="in">in</option>
            </select>
          </div>
          <FieldError message={errors.legLength} />
        </div>

        <div>
          <p className={labelClass}>FBMI</p>
          <div className={readClass}>
            {result ? result.fbmi.toFixed(2) : '—'}
          </div>
          {result ? (
            <p className="mt-1 text-xs text-muted-foreground">
              {result.categoryLabel}
            </p>
          ) : null}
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
