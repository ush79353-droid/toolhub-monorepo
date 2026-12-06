'use client';

import type {
  ShiplapFieldErrors,
  ShiplapInput,
  ShiplapResult,
  ShiplapSurface,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const unitClass =
  'shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground';
const resultRowClass =
  'flex items-baseline justify-between gap-3 border-b border-border/60 py-2 last:border-0';

interface Props {
  input: ShiplapInput;
  errors: ShiplapFieldErrors;
  result: ShiplapResult | null;
  onChange: (input: ShiplapInput) => void;
}

export function ShiplapForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<ShiplapInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Estimate shiplap boards for a wall, with optional openings, waste, and
        cost. Educational only.
      </p>

      <fieldset>
        <legend className={labelClass}>Project area</legend>
        <div className="space-y-2">
          {(
            [
              ['flat', 'A flat wall'],
              ['openings', 'A wall with windows and/or doors'],
            ] as const
          ).map(([value, label]) => (
            <label
              key={value}
              className="flex cursor-pointer items-center gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                name="sl-surface"
                checked={input.surface === value}
                onChange={() => set({ surface: value as ShiplapSurface })}
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      {(
        [
          ['heightM', 'Height', 'm'],
          ['lengthM', 'Length', 'm'],
          ['areaM2', 'Project area', 'm²'],
        ] as const
      ).map(([key, label, unit]) => (
        <div key={key}>
          <label className={labelClass} htmlFor={`sl-${key}`}>
            {label}
          </label>
          <div className={shellClass}>
            <input
              id={`sl-${key}`}
              className={inputClass}
              inputMode="decimal"
              value={input[key]}
              onChange={(e) => set({ [key]: e.target.value })}
              aria-invalid={Boolean(errors[key])}
              autoComplete="off"
            />
            <span className={unitClass}>{unit}</span>
          </div>
          {errors[key] ? (
            <p className="mt-1 text-xs text-rose-600">{errors[key]}</p>
          ) : null}
        </div>
      ))}

      {input.surface === 'openings' ? (
        <div className="space-y-3 rounded-xl border border-border bg-muted/10 p-3">
          {(
            [
              ['doorCount', 'Number of doors', ''],
              ['doorWidthM', 'Door width', 'm'],
              ['doorHeightM', 'Door height', 'm'],
              ['windowCount', 'Number of windows', ''],
              ['windowWidthM', 'Window width', 'm'],
              ['windowHeightM', 'Window height', 'm'],
            ] as const
          ).map(([key, label, unit]) => (
            <div key={key}>
              <label className={labelClass} htmlFor={`sl-${key}`}>
                {label}
              </label>
              <div className={shellClass}>
                <input
                  id={`sl-${key}`}
                  className={inputClass}
                  inputMode="decimal"
                  value={input[key]}
                  onChange={(e) => set({ [key]: e.target.value })}
                  aria-invalid={Boolean(errors[key])}
                  autoComplete="off"
                />
                {unit ? <span className={unitClass}>{unit}</span> : null}
              </div>
              {errors[key] ? (
                <p className="mt-1 text-xs text-rose-600">{errors[key]}</p>
              ) : null}
            </div>
          ))}
        </div>
      ) : null}

      <p className="text-[13px] font-medium text-accent">
        Shiplap board dimensions
      </p>
      {(
        [
          ['boardWidthCm', 'Width', 'cm'],
          ['boardLengthCm', 'Length', 'cm'],
        ] as const
      ).map(([key, label, unit]) => (
        <div key={key}>
          <label className={labelClass} htmlFor={`sl-${key}`}>
            {label}
          </label>
          <div className={shellClass}>
            <input
              id={`sl-${key}`}
              className={inputClass}
              inputMode="decimal"
              value={input[key]}
              onChange={(e) => set({ [key]: e.target.value })}
              aria-invalid={Boolean(errors[key])}
              autoComplete="off"
            />
            <span className={unitClass}>{unit}</span>
          </div>
          {errors[key] ? (
            <p className="mt-1 text-xs text-rose-600">{errors[key]}</p>
          ) : null}
        </div>
      ))}

      <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
        <input
          type="checkbox"
          checked={input.takeWaste}
          onChange={(e) => set({ takeWaste: e.target.checked })}
        />
        Take wastage into account
      </label>
      {input.takeWaste ? (
        <div>
          <label className={labelClass} htmlFor="sl-waste">
            Waste
          </label>
          <div className={shellClass}>
            <input
              id="sl-waste"
              className={inputClass}
              inputMode="decimal"
              value={input.wastePercent}
              onChange={(e) => set({ wastePercent: e.target.value })}
              aria-invalid={Boolean(errors.wastePercent)}
              autoComplete="off"
            />
            <span className={unitClass}>%</span>
          </div>
          {errors.wastePercent ? (
            <p className="mt-1 text-xs text-rose-600">{errors.wastePercent}</p>
          ) : null}
        </div>
      ) : null}

      <div className="rounded-xl border border-border">
        <button
          type="button"
          className="flex w-full items-center justify-between px-3 py-2.5 text-left text-sm font-medium text-accent"
          onClick={() => set({ showCosts: !input.showCosts })}
          aria-expanded={input.showCosts}
        >
          Calculate costs
          <span className="text-muted-foreground">
            {input.showCosts ? '−' : '+'}
          </span>
        </button>
        {input.showCosts ? (
          <div className="space-y-3 border-t border-border px-3 py-3">
            <div>
              <label className={labelClass} htmlFor="sl-price">
                Price per board
              </label>
              <div className={shellClass}>
                <input
                  id="sl-price"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.pricePerBoard}
                  onChange={(e) => set({ pricePerBoard: e.target.value })}
                  autoComplete="off"
                />
                <span className={unitClass}>PKR</span>
              </div>
            </div>
            <div>
              <label className={labelClass} htmlFor="sl-install">
                Installation price
              </label>
              <div className={shellClass}>
                <input
                  id="sl-install"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.installPricePerM2}
                  onChange={(e) => set({ installPricePerM2: e.target.value })}
                  autoComplete="off"
                />
                <span className={unitClass}>PKR/m²</span>
              </div>
            </div>
          </div>
        ) : null}
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Board size</span>
          <span className="tabular-nums text-accent">
            {result ? `${roundCm2(result.boardAreaM2)} cm²` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Boards per m²</span>
          <span className="tabular-nums text-accent">
            {result ? result.boardsPerM2 : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">
            Number of shiplap boards
          </span>
          <span className="tabular-nums font-semibold text-accent">
            {result ? result.boards : '—'}
          </span>
        </div>
        {input.showCosts ? (
          <>
            <div className={resultRowClass}>
              <span className="text-sm text-muted-foreground">
                Material cost
              </span>
              <span className="tabular-nums text-accent">
                {result?.materialCost != null
                  ? `${result.materialCost} PKR`
                  : '—'}
              </span>
            </div>
            <div className={resultRowClass}>
              <span className="text-sm text-muted-foreground">
                Installation cost
              </span>
              <span className="tabular-nums text-accent">
                {result?.installCost != null
                  ? `${result.installCost} PKR`
                  : '—'}
              </span>
            </div>
            <div className={resultRowClass}>
              <span className="text-sm text-muted-foreground">Total cost</span>
              <span className="tabular-nums font-semibold text-accent">
                {result?.totalCost != null ? `${result.totalCost} PKR` : '—'}
              </span>
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}

function roundCm2(areaM2: number): number {
  return Math.round(areaM2 * 10_000 * 100) / 100;
}
