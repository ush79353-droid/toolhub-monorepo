'use client';

import { findSpecies, TREE_SPECIES } from './species';
import type {
  TreeAgeFieldErrors,
  TreeAgeInput,
  TreeAgeKnown,
  TreeAgeResult,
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
  input: TreeAgeInput;
  errors: TreeAgeFieldErrors;
  result: TreeAgeResult | null;
  onChange: (input: TreeAgeInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function TreeAgeForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<TreeAgeInput>) =>
    onChange({ ...input, ...patch });
  const species = findSpecies(input.speciesId);
  const growthFactor = species?.growthFactor ?? '—';

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={sectionClass}>
        <div>
          <label className={labelClass} htmlFor="tree-age-species">
            Tree species
          </label>
          <select
            id="tree-age-species"
            className={selectClass}
            value={input.speciesId}
            onChange={(e) => set({ speciesId: e.target.value })}
          >
            {TREE_SPECIES.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <p className={labelClass}>Growth factor</p>
          <div className={readClass}>{growthFactor}</div>
        </div>

        <div>
          <label className={labelClass} htmlFor="tree-age-known">
            Known measurement
          </label>
          <select
            id="tree-age-known"
            className={selectClass}
            value={input.known}
            onChange={(e) => set({ known: e.target.value as TreeAgeKnown })}
          >
            <option value="circumference">Circumference at breast height</option>
            <option value="diameter">Diameter at breast height</option>
          </select>
        </div>

        {input.known === 'circumference' ? (
          <div>
            <label className={labelClass} htmlFor="tree-age-circ">
              Circumference at breast height
            </label>
            <div className={shellClass}>
              <input
                id="tree-age-circ"
                className={inputClass}
                inputMode="decimal"
                value={input.circumferenceCm}
                onChange={(e) => set({ circumferenceCm: e.target.value })}
                aria-invalid={Boolean(errors.circumferenceCm)}
                autoComplete="off"
              />
              <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
                cm
              </span>
            </div>
            <FieldError message={errors.circumferenceCm} />
          </div>
        ) : (
          <div>
            <label className={labelClass} htmlFor="tree-age-diam">
              Diameter at breast height
            </label>
            <div className={shellClass}>
              <input
                id="tree-age-diam"
                className={inputClass}
                inputMode="decimal"
                value={input.diameterCm}
                onChange={(e) => set({ diameterCm: e.target.value })}
                aria-invalid={Boolean(errors.diameterCm)}
                autoComplete="off"
              />
              <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
                cm
              </span>
            </div>
            <FieldError message={errors.diameterCm} />
          </div>
        )}

        {result && input.known === 'circumference' ? (
          <div>
            <p className={labelClass}>Diameter at breast height</p>
            <div className={readClass}>{result.diameterCm.toFixed(2)} cm</div>
          </div>
        ) : null}
        {result && input.known === 'diameter' ? (
          <div>
            <p className={labelClass}>Circumference at breast height</p>
            <div className={readClass}>
              {result.circumferenceCm.toFixed(2)} cm
            </div>
          </div>
        ) : null}

        <div>
          <p className={labelClass}>Age</p>
          <div className={readClass}>
            {result ? `${result.ageYears} years` : '—'}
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
