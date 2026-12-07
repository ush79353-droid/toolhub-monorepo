'use client';

import { BIRD_SPECIES } from './calculation';
import type {
  BirdAgeFieldErrors,
  BirdAgeInput,
  BirdAgeResult,
  BirdSpeciesId,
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

interface Props {
  input: BirdAgeInput;
  errors: BirdAgeFieldErrors;
  result: BirdAgeResult | null;
  onChange: (input: BirdAgeInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function BirdAgeForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<BirdAgeInput>) =>
    onChange({ ...input, ...patch });

  const species = BIRD_SPECIES.find((s) => s.id === input.species);

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Species-specific lifespan proportion — not a universal bird-year
        multiplier.
      </p>

      <div className={sectionClass}>
        <div>
          <label className={labelClass} htmlFor="bird-species">
            Bird species
          </label>
          <select
            id="bird-species"
            className={selectClass}
            value={input.species}
            onChange={(e) =>
              set({ species: e.target.value as BirdSpeciesId })
            }
          >
            {BIRD_SPECIES.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelClass} htmlFor="bird-age">
            Bird age
          </label>
          <div className={shellClass}>
            <input
              id="bird-age"
              className={inputClass}
              inputMode="decimal"
              value={input.birdAgeYears}
              onChange={(e) =>
                set({ birdAgeYears: e.target.value, humanAgeYears: '' })
              }
              aria-invalid={Boolean(errors.birdAgeYears)}
              autoComplete="off"
              placeholder={
                input.birdAgeYears.trim() === '' && result
                  ? String(result.birdAgeYears)
                  : undefined
              }
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              years
            </span>
          </div>
          {input.birdAgeYears.trim() === '' && result ? (
            <p className="mt-1 text-xs text-muted-foreground">
              Solved: {result.birdAgeYears.toFixed(2)} years
            </p>
          ) : null}
          <FieldError message={errors.birdAgeYears} />
        </div>

        <div>
          <label className={labelClass} htmlFor="human-age">
            Human age
          </label>
          <div className={shellClass}>
            <input
              id="human-age"
              className={inputClass}
              inputMode="decimal"
              value={input.humanAgeYears}
              onChange={(e) =>
                set({ humanAgeYears: e.target.value, birdAgeYears: '' })
              }
              aria-invalid={Boolean(errors.humanAgeYears)}
              autoComplete="off"
              placeholder={
                input.humanAgeYears.trim() === '' && result
                  ? String(result.humanAgeYears)
                  : undefined
              }
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              years
            </span>
          </div>
          {input.humanAgeYears.trim() === '' && result ? (
            <p className="mt-1 text-xs text-muted-foreground">
              Solved: {result.humanAgeYears.toFixed(2)} years
            </p>
          ) : null}
          <FieldError message={errors.humanAgeYears} />
        </div>

        <label className="inline-flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            checked={input.showLifespans}
            onChange={(e) => set({ showLifespans: e.target.checked })}
          />
          Show assumed lifespans
        </label>

        {input.showLifespans ? (
          <div className="space-y-3 rounded-lg border border-border bg-white/70 p-3">
            <p className="text-xs text-muted-foreground">
              {species
                ? `${species.label} average lifespan: ${species.lifespanAvg} yrs (range ${species.lifespanRange}).`
                : null}
            </p>
            <div>
              <label className={labelClass} htmlFor="human-ls">
                Human average lifespan
              </label>
              <div className={shellClass}>
                <input
                  id="human-ls"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.humanLifespanYears}
                  onChange={(e) =>
                    set({ humanLifespanYears: e.target.value })
                  }
                  aria-invalid={Boolean(errors.humanLifespanYears)}
                  autoComplete="off"
                />
                <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
                  years
                </span>
              </div>
              <FieldError message={errors.humanLifespanYears} />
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
