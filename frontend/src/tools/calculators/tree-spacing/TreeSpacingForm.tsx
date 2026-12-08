'use client';

import {
  spacingMetersForSpecies,
  TREE_SPACING_SPECIES,
} from './species';
import type {
  TreeSpacingFieldErrors,
  TreeSpacingInput,
  TreeSpacingResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none disabled:bg-muted/40';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: TreeSpacingInput;
  errors: TreeSpacingFieldErrors;
  result: TreeSpacingResult | null;
  onChange: (input: TreeSpacingInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function TreeSpacingForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<TreeSpacingInput>) =>
    onChange({ ...input, ...patch });

  const setSpecies = (speciesId: string) => {
    if (!speciesId) {
      set({ speciesId: '', spacingM: '' });
      return;
    }
    if (speciesId === 'custom') {
      set({ speciesId });
      return;
    }
    const m = spacingMetersForSpecies(speciesId);
    set({
      speciesId,
      spacingM: m == null ? '' : String(Math.round(m * 10000) / 10000),
    });
  };

  const spacingEnabled = Boolean(input.speciesId);

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={sectionClass}>
        <p className="text-[13px] font-semibold text-accent">
          Planting area specifications
        </p>
        <div>
          <label className={labelClass} htmlFor="ts-len">
            Length
          </label>
          <div className={shellClass}>
            <input
              id="ts-len"
              className={inputClass}
              inputMode="decimal"
              value={input.lengthM}
              onChange={(e) => set({ lengthM: e.target.value })}
              autoComplete="off"
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              m
            </span>
          </div>
        </div>
        <div>
          <label className={labelClass} htmlFor="ts-wid">
            Width
          </label>
          <div className={shellClass}>
            <input
              id="ts-wid"
              className={inputClass}
              inputMode="decimal"
              value={input.widthM}
              onChange={(e) => set({ widthM: e.target.value })}
              autoComplete="off"
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              m
            </span>
          </div>
        </div>
        <div>
          <p className={labelClass}>Area</p>
          <div className={readClass}>
            {result ? `${result.areaAcres.toFixed(4)} acres` : '—'}
          </div>
        </div>
      </div>

      <div className={sectionClass}>
        <p className="text-[13px] font-semibold text-accent">Presettings</p>
        <div>
          <label className={labelClass} htmlFor="ts-species">
            Tree type
          </label>
          <select
            id="ts-species"
            className={selectClass}
            value={input.speciesId}
            onChange={(e) => setSpecies(e.target.value)}
          >
            <option value="">Select</option>
            {TREE_SPACING_SPECIES.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
            <option value="custom">Custom</option>
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="ts-space">
            Space between trees
          </label>
          <div className={shellClass}>
            <input
              id="ts-space"
              className={inputClass}
              inputMode="decimal"
              value={input.spacingM}
              disabled={!spacingEnabled}
              onChange={(e) => set({ spacingM: e.target.value })}
              autoComplete="off"
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              m
            </span>
          </div>
        </div>
      </div>

      <div className={sectionClass}>
        <div>
          <p className={labelClass}>Tree population</p>
          <div className={readClass}>
            {result ? result.treePopulation.toLocaleString() : '—'}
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
