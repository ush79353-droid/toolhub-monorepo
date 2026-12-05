'use client';

import {
  GUIDANCE_NOTE,
  type PgcFieldErrors,
  type PokemonGoCandyInput,
  type PokemonGoCandyResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const readOnlyClass =
  'h-11 w-full rounded-lg border border-border bg-muted/40 px-3 text-sm tabular-nums font-medium text-accent';
const outClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';

interface Props {
  input: PokemonGoCandyInput;
  errors: PgcFieldErrors;
  result: PokemonGoCandyResult | null;
  onChange: (next: PokemonGoCandyInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3 border-b border-border/50 py-1.5 text-sm last:border-0">
      <span className="text-muted-foreground">{label}</span>
      <span className="tabular-nums font-medium text-accent">{value}</span>
    </div>
  );
}

export function PokemonGoCandyForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const patch = (partial: Partial<PokemonGoCandyInput>) =>
    onChange({ ...input, ...partial });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <div>
          <label className={labelClass} htmlFor="pgc-req">
            Candy required to evolve
          </label>
          <input
            id="pgc-req"
            className={inputClass}
            value={input.candyRequired}
            onChange={(e) => patch({ candyRequired: e.target.value })}
            inputMode="numeric"
          />
          <p className="mt-1 text-xs text-muted-foreground">
            Common costs: 12, 25, 50, 100, 400 (depends on the Pokémon).
          </p>
          <FieldError message={errors.candyRequired} />
        </div>

        <div className="mt-3">
          <label className={labelClass} htmlFor="pgc-have">
            Candy you have
          </label>
          <input
            id="pgc-have"
            className={inputClass}
            value={input.candyAvailable}
            onChange={(e) => patch({ candyAvailable: e.target.value })}
            inputMode="numeric"
          />
          <FieldError message={errors.candyAvailable} />
        </div>

        <fieldset className="mt-3">
          <legend className={labelClass}>Lucky egg?</legend>
          <div className="mt-1 space-y-2 text-sm text-accent">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="pgc-lucky"
                checked={!input.luckyEgg}
                onChange={() => patch({ luckyEgg: false })}
              />
              No
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="pgc-lucky"
                checked={input.luckyEgg}
                onChange={() => patch({ luckyEgg: true })}
              />
              Yes
            </label>
          </div>
        </fieldset>
      </div>

      <div className={sectionClass}>
        <div>
          <label className={labelClass} htmlFor="pgc-evo">
            Pokémons evolved
          </label>
          <input
            id="pgc-evo"
            className={readOnlyClass}
            value={result ? String(result.evolutions) : ''}
            readOnly
            tabIndex={-1}
          />
        </div>
        <div className="mt-3">
          <label className={labelClass} htmlFor="pgc-xp">
            Experience gained
          </label>
          <input
            id="pgc-xp"
            className={readOnlyClass}
            value={
              result ? result.totalXp.toLocaleString('en-US') : ''
            }
            readOnly
            tabIndex={-1}
          />
        </div>
      </div>

      <div className={outClass}>
        <h3 className="text-sm font-semibold text-accent">Summary</h3>
        {!result ? (
          <p className="mt-2 text-sm text-muted-foreground">
            Enter candy required and candy on hand to see evolutions and XP.
          </p>
        ) : (
          <div className="mt-2">
            <Stat
              label="Candy required"
              value={String(result.candyRequired)}
            />
            <Stat
              label="Candy available"
              value={String(result.candyAvailable)}
            />
            <Stat label="Maximum evolutions" value={String(result.evolutions)} />
            <Stat
              label="Candy consumed"
              value={String(result.candyConsumed)}
            />
            <Stat
              label="Remaining candy"
              value={String(result.remainingCandy)}
            />
            <Stat
              label="Lucky Egg"
              value={result.luckyEgg ? 'Yes' : 'No'}
            />
            <Stat
              label="XP per evolution"
              value={result.xpPerEvolution.toLocaleString('en-US')}
            />
            <Stat
              label="Total experience"
              value={`${result.totalXp.toLocaleString('en-US')} XP`}
            />
          </div>
        )}
      </div>
    </div>
  );
}
