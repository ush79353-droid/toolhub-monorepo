'use client';

import {
  TREE_VALUE_SPECIES,
  type TreeValueFieldErrors,
  type TreeValueInput,
  type TreeValueResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: TreeValueInput;
  errors: TreeValueFieldErrors;
  result: TreeValueResult | null;
  onChange: (input: TreeValueInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function TreeValueForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<TreeValueInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <div className={sectionClass}>
        <div>
          <label className={labelClass} htmlFor="tv-type">
            Tree type
          </label>
          <select
            id="tv-type"
            className={selectClass}
            value={input.speciesId}
            onChange={(e) => set({ speciesId: e.target.value })}
          >
            {TREE_VALUE_SPECIES.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="tv-circ">
            Circumference
          </label>
          <div className={shellClass}>
            <input
              id="tv-circ"
              className={inputClass}
              inputMode="decimal"
              value={input.circumferenceCm}
              onChange={(e) => set({ circumferenceCm: e.target.value })}
              autoComplete="off"
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              cm
            </span>
          </div>
        </div>
        <div>
          <label className={labelClass} htmlFor="tv-h">
            Height
          </label>
          <div className={shellClass}>
            <input
              id="tv-h"
              className={inputClass}
              inputMode="decimal"
              value={input.heightM}
              onChange={(e) => set({ heightM: e.target.value })}
              autoComplete="off"
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              m
            </span>
          </div>
        </div>
        <div>
          <p className={labelClass}>Tree value</p>
          <div className={readClass}>
            {result ? `$${result.treeValueUsd.toFixed(2)}` : '—'}
          </div>
        </div>
        {result ? (
          <p className="text-xs leading-relaxed text-muted-foreground">
            {result.interpretation} {result.disclaimer}
          </p>
        ) : null}
      </div>
    </div>
  );
}
