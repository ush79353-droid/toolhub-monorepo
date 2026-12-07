'use client';

import type {
  BasalAreaFieldErrors,
  BasalAreaInput,
  BasalAreaResult,
  TreeCountMode,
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
  input: BasalAreaInput;
  errors: BasalAreaFieldErrors;
  result: BasalAreaResult | null;
  onChange: (input: BasalAreaInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function BasalAreaForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<BasalAreaInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={sectionClass}>
        <fieldset>
          <legend className={labelClass}>Number of trees</legend>
          <div className="flex flex-wrap gap-4 text-sm text-accent">
            {(
              [
                { id: 'one', label: 'One tree' },
                { id: 'many', label: 'More than one tree' },
              ] as const
            ).map((opt) => (
              <label key={opt.id} className="inline-flex items-center gap-2">
                <input
                  type="radio"
                  name="basal-mode"
                  checked={input.mode === opt.id}
                  onChange={() =>
                    set({
                      mode: opt.id as TreeCountMode,
                      treeCount:
                        opt.id === 'one'
                          ? '1'
                          : input.treeCount === '1' || input.treeCount === ''
                            ? ''
                            : input.treeCount,
                    })
                  }
                />
                {opt.label}
              </label>
            ))}
          </div>
        </fieldset>

        {input.mode === 'many' ? (
          <div>
            <label className={labelClass} htmlFor="ba-count">
              Tree count
            </label>
            <div className={shellClass}>
              <input
                id="ba-count"
                className={inputClass}
                inputMode="numeric"
                value={input.treeCount}
                onChange={(e) => set({ treeCount: e.target.value })}
                aria-invalid={Boolean(errors.treeCount)}
                autoComplete="off"
              />
            </div>
            <FieldError message={errors.treeCount} />
          </div>
        ) : null}

        <div>
          <label className={labelClass} htmlFor="ba-dbh">
            Diameter at breast height (DBH)
          </label>
          <div className={shellClass}>
            <input
              id="ba-dbh"
              className={inputClass}
              inputMode="decimal"
              value={input.dbhCm}
              onChange={(e) => set({ dbhCm: e.target.value })}
              aria-invalid={Boolean(errors.dbhCm)}
              autoComplete="off"
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              cm
            </span>
          </div>
          <FieldError message={errors.dbhCm} />
        </div>

        <div>
          <p className={labelClass}>
            {input.mode === 'many' ? 'Basal area (per tree)' : 'Basal area'}
          </p>
          <div className={readClass}>
            {result ? `${result.perTreeM2.toFixed(6)} m²` : '—'}
          </div>
        </div>

        {input.mode === 'many' ? (
          <div>
            <p className={labelClass}>Total basal area</p>
            <div className={readClass}>
              {result ? `${result.totalM2.toFixed(6)} m²` : '—'}
            </div>
          </div>
        ) : null}
      </div>

      {result ? (
        <p className="text-xs leading-relaxed text-muted-foreground">
          {result.interpretation} {result.disclaimer}
        </p>
      ) : null}
    </div>
  );
}
