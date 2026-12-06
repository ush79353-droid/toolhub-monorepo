'use client';

import type {
  DeckingFieldErrors,
  DeckingInput,
  DeckingResult,
  FastenerType,
  LengthUnit,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const unitClass =
  'h-11 w-[5rem] shrink-0 rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const resultRowClass =
  'flex items-baseline justify-between gap-3 border-b border-border/60 py-2 last:border-0';

interface Props {
  input: DeckingInput;
  errors: DeckingFieldErrors;
  result: DeckingResult | null;
  onChange: (input: DeckingInput) => void;
}

function UnitSelect({
  value,
  onChange,
  label,
}: {
  value: LengthUnit;
  onChange: (u: LengthUnit) => void;
  label: string;
}) {
  return (
    <select
      className={unitClass}
      value={value}
      aria-label={label}
      onChange={(e) => onChange(e.target.value as LengthUnit)}
    >
      <option value="m">m</option>
      <option value="cm">cm</option>
      <option value="mm">mm</option>
      <option value="ft">ft</option>
      <option value="in">in</option>
    </select>
  );
}

export function DeckingForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<DeckingInput>) => onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Estimate decking boards (with Omni&apos;s 10% waste), fasteners, and
        optional PKR cost. Substructure is not included.
      </p>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className={labelClass} htmlFor="dk-l">
            Deck length
          </label>
          <div className="flex gap-2">
            <div className={shellClass}>
              <input
                id="dk-l"
                className={inputClass}
                inputMode="decimal"
                value={input.deckLength}
                onChange={(e) => set({ deckLength: e.target.value })}
                aria-invalid={Boolean(errors.deckLength)}
                autoComplete="off"
              />
            </div>
            <UnitSelect
              value={input.deckUnit}
              label="Deck unit"
              onChange={(u) => set({ deckUnit: u })}
            />
          </div>
          {errors.deckLength ? (
            <p className="mt-1 text-xs text-rose-600">{errors.deckLength}</p>
          ) : null}
        </div>
        <div>
          <label className={labelClass} htmlFor="dk-w">
            Deck width
          </label>
          <div className="flex gap-2">
            <div className={shellClass}>
              <input
                id="dk-w"
                className={inputClass}
                inputMode="decimal"
                value={input.deckWidth}
                onChange={(e) => set({ deckWidth: e.target.value })}
                aria-invalid={Boolean(errors.deckWidth)}
                autoComplete="off"
              />
            </div>
            <span className="flex h-11 items-center text-sm text-muted-foreground">
              {input.deckUnit}
            </span>
          </div>
          {errors.deckWidth ? (
            <p className="mt-1 text-xs text-rose-600">{errors.deckWidth}</p>
          ) : null}
        </div>
      </div>

      <div className={resultRowClass}>
        <span className="text-sm text-muted-foreground">Deck area</span>
        <span className="text-sm font-semibold tabular-nums text-accent">
          {result ? `${result.deckAreaFt2} ft²` : '—'}
        </span>
      </div>

      <label className="flex items-center gap-2 text-sm text-accent">
        <input
          type="checkbox"
          checked={input.squareProfiles}
          onChange={(e) => set({ squareProfiles: e.target.checked })}
        />
        Square profiles
      </label>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className={labelClass} htmlFor="dk-bw">
            Board width
          </label>
          <div className="flex gap-2">
            <div className={shellClass}>
              <input
                id="dk-bw"
                className={inputClass}
                inputMode="decimal"
                value={input.boardWidth}
                onChange={(e) => set({ boardWidth: e.target.value })}
                aria-invalid={Boolean(errors.boardWidth)}
                autoComplete="off"
              />
            </div>
            <UnitSelect
              value={input.boardUnit}
              label="Board unit"
              onChange={(u) => set({ boardUnit: u })}
            />
          </div>
          {errors.boardWidth ? (
            <p className="mt-1 text-xs text-rose-600">{errors.boardWidth}</p>
          ) : null}
        </div>
        <div>
          <label className={labelClass} htmlFor="dk-bl">
            Board length
          </label>
          <div className="flex gap-2">
            <div className={shellClass}>
              <input
                id="dk-bl"
                className={inputClass}
                inputMode="decimal"
                value={input.boardLength}
                onChange={(e) => set({ boardLength: e.target.value })}
                aria-invalid={Boolean(errors.boardLength)}
                autoComplete="off"
              />
            </div>
            <span className="flex h-11 items-center text-sm text-muted-foreground">
              {input.boardUnit}
            </span>
          </div>
          {errors.boardLength ? (
            <p className="mt-1 text-xs text-rose-600">{errors.boardLength}</p>
          ) : null}
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="dk-gap">
          Width of board gap
        </label>
        <div className="flex gap-2">
          <div className={shellClass}>
            <input
              id="dk-gap"
              className={inputClass}
              inputMode="decimal"
              value={input.gap}
              onChange={(e) => set({ gap: e.target.value })}
              aria-invalid={Boolean(errors.gap)}
              autoComplete="off"
            />
          </div>
          <UnitSelect
            value={input.gapUnit}
            label="Gap unit"
            onChange={(u) => set({ gapUnit: u })}
          />
        </div>
        {errors.gap ? (
          <p className="mt-1 text-xs text-rose-600">{errors.gap}</p>
        ) : null}
      </div>

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Number of boards</span>
          <span className="text-base font-semibold tabular-nums text-accent">
            {result ? result.boards.toLocaleString() : '—'}
          </span>
        </div>
      </div>

      <fieldset>
        <legend className={labelClass}>Fastener type</legend>
        <div className="grid grid-cols-3 gap-2">
          {(
            [
              ['screws', 'Screws'],
              ['nails', 'Nails'],
              ['hidden', 'Hidden clips'],
            ] as const
          ).map(([id, label]) => (
            <label
              key={id}
              className={`flex h-11 cursor-pointer items-center justify-center rounded-lg border text-sm ${
                input.fastenerType === id
                  ? 'border-accent bg-accent/5 font-medium text-accent'
                  : 'border-border bg-white text-muted-foreground'
              }`}
            >
              <input
                type="radio"
                className="sr-only"
                name="decking-fastener"
                checked={input.fastenerType === id}
                onChange={() => set({ fastenerType: id as FastenerType })}
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className={resultRowClass}>
        <span className="text-sm text-muted-foreground">
          Number of {input.fastenerType === 'hidden' ? 'clips' : input.fastenerType}
        </span>
        <span className="text-sm font-semibold tabular-nums text-accent">
          {result ? result.fasteners.toLocaleString() : '—'}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div>
          <label className={labelClass} htmlFor="dk-bp">
            Board price (PKR)
          </label>
          <div className={shellClass}>
            <input
              id="dk-bp"
              className={inputClass}
              inputMode="decimal"
              value={input.boardPrice}
              onChange={(e) => set({ boardPrice: e.target.value })}
              aria-invalid={Boolean(errors.boardPrice)}
              autoComplete="off"
            />
          </div>
        </div>
        <div>
          <label className={labelClass} htmlFor="dk-fp">
            Fastener pack (PKR)
          </label>
          <div className={shellClass}>
            <input
              id="dk-fp"
              className={inputClass}
              inputMode="decimal"
              value={input.fastenerPackPrice}
              onChange={(e) => set({ fastenerPackPrice: e.target.value })}
              aria-invalid={Boolean(errors.fastenerPackPrice)}
              autoComplete="off"
            />
          </div>
        </div>
        <div>
          <label className={labelClass} htmlFor="dk-other">
            Other costs (PKR)
          </label>
          <div className={shellClass}>
            <input
              id="dk-other"
              className={inputClass}
              inputMode="decimal"
              value={input.otherCosts}
              onChange={(e) => set({ otherCosts: e.target.value })}
              aria-invalid={Boolean(errors.otherCosts)}
              autoComplete="off"
            />
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Total cost</span>
          <span className="text-base font-semibold tabular-nums text-accent">
            {result?.totalCost != null
              ? `PKR ${result.totalCost.toLocaleString()}`
              : '—'}
          </span>
        </div>
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}
      {result ? (
        <p className="text-xs leading-relaxed text-muted-foreground">
          {result.interpretation} {result.disclaimer}
        </p>
      ) : null}
    </div>
  );
}
