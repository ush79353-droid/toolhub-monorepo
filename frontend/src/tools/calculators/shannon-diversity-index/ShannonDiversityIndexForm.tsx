'use client';

import type {
  ShannonDiversityIndexFieldErrors,
  ShannonDiversityIndexInput,
  ShannonDiversityIndexResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center justify-between gap-2 rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

const MAX_POPS = 40;

interface Props {
  input: ShannonDiversityIndexInput;
  errors: ShannonDiversityIndexFieldErrors;
  result: ShannonDiversityIndexResult | null;
  onChange: (input: ShannonDiversityIndexInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function ShannonDiversityIndexForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const setPop = (index: number, value: string) => {
    const populations = [...input.populations];
    populations[index] = value;
    onChange({ ...input, populations });
  };

  return (
    <div className="space-y-4">
      <div className={sectionClass}>
        <p className="text-[13px] font-medium text-accent">Populations</p>
        {input.populations.map((value, i) => (
          <div key={i}>
            <label className={labelClass} htmlFor={`shi-p-${i}`}>
              Population {i + 1}
            </label>
            <div className={shellClass}>
              <input
                id={`shi-p-${i}`}
                className={inputClass}
                inputMode="decimal"
                value={value}
                onChange={(e) => setPop(i, e.target.value)}
              />
            </div>
          </div>
        ))}
        <FieldError message={errors.populations} />
        <div className="flex flex-wrap gap-2">
          {input.populations.length < MAX_POPS ? (
            <button
              type="button"
              className="text-xs font-medium text-accent underline-offset-2 hover:underline"
              onClick={() =>
                onChange({
                  ...input,
                  populations: [...input.populations, ''],
                })
              }
            >
              Add population
            </button>
          ) : null}
          {input.populations.length > 3 ? (
            <button
              type="button"
              className="text-xs font-medium text-accent underline-offset-2 hover:underline"
              onClick={() =>
                onChange({
                  ...input,
                  populations: input.populations.slice(0, -1),
                })
              }
            >
              Remove last
            </button>
          ) : null}
        </div>
        <label className="inline-flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            checked={input.useNaturalLog}
            onChange={(e) =>
              onChange({ ...input, useNaturalLog: e.target.checked })
            }
          />
          Use the natural log base.
        </label>
        {!input.useNaturalLog ? (
          <div>
            <label className={labelClass} htmlFor="shi-base">
              Log base
            </label>
            <div className={shellClass}>
              <input
                id="shi-base"
                className={inputClass}
                inputMode="decimal"
                value={input.logBase}
                onChange={(e) =>
                  onChange({ ...input, logBase: e.target.value })
                }
              />
            </div>
            <FieldError message={errors.logBase} />
          </div>
        ) : null}
      </div>

      <div className={sectionClass}>
        <p className="text-[13px] font-medium text-accent">Results</p>
        {result ? (
          <>
            <div>
              <p className={labelClass}>Shannon diversity index (H′)</p>
              <div className={readClass}>
                <span>{result.shannon}</span>
              </div>
            </div>
            <div>
              <p className={labelClass}>Evenness</p>
              <div className={readClass}>
                <span>
                  {result.evenness != null ? String(result.evenness) : '—'}
                </span>
              </div>
            </div>
            <div>
              <p className={labelClass}>Species richness (S)</p>
              <div className={readClass}>
                <span>{result.richness}</span>
              </div>
            </div>
            <p className="text-sm text-accent">{result.interpretation}</p>
            <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
          </>
        ) : (
          <p className="text-sm text-muted-foreground">
            {errors.form ?? 'Enter some values!'}
          </p>
        )}
      </div>
    </div>
  );
}
