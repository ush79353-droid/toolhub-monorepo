'use client';

import {
  TURTLE_SPECIES,
  type TurtleTankFieldErrors,
  type TurtleTankInput,
  type TurtleTankResult,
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
  input: TurtleTankInput;
  errors: TurtleTankFieldErrors;
  result: TurtleTankResult | null;
  onChange: (input: TurtleTankInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function TurtleTankForm({ input, errors, result, onChange }: Props) {
  const species = TURTLE_SPECIES.find((s) => s.id === input.speciesId);
  const maxCm = species ? (species.maxInches * 2.54).toFixed(2) : '—';

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <div className={sectionClass}>
        <div>
          <label className={labelClass} htmlFor="tt-species">
            Your turtle&apos;s species
          </label>
          <select
            id="tt-species"
            className={selectClass}
            value={input.speciesId}
            onChange={(e) =>
              onChange({ ...input, speciesId: e.target.value })
            }
          >
            {TURTLE_SPECIES.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <p className={labelClass}>This species can grow up to</p>
          <div className={readClass}>{maxCm} cm</div>
        </div>
        <div>
          <label className={labelClass} htmlFor="tt-len">
            My turtle&apos;s length
          </label>
          <div className={shellClass}>
            <input
              id="tt-len"
              className={inputClass}
              inputMode="decimal"
              value={input.lengthCm}
              onChange={(e) =>
                onChange({ ...input, lengthCm: e.target.value })
              }
              autoComplete="off"
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              cm
            </span>
          </div>
        </div>
        <div>
          <p className={labelClass}>Recommended tank size</p>
          <div className={readClass}>
            {result ? `${result.tankLiters.toFixed(1)} L` : '—'}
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
