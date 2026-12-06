'use client';

import type {
  BrickFieldErrors,
  BrickInput,
  BrickResult,
  LengthUnit,
  WallType,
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
  input: BrickInput;
  errors: BrickFieldErrors;
  result: BrickResult | null;
  onChange: (input: BrickInput) => void;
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

export function BrickForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<BrickInput>) => onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Estimate bricks for a rectangular wall using face coverage with mortar
        joints. Double walls use two brick layers.
      </p>

      <fieldset>
        <legend className={labelClass}>Type of wall</legend>
        <div className="flex gap-2">
          {(['single', 'double'] as WallType[]).map((type) => (
            <label
              key={type}
              className={`flex h-11 flex-1 cursor-pointer items-center justify-center rounded-lg border text-sm capitalize ${
                input.wallType === type
                  ? 'border-accent bg-accent/5 font-medium text-accent'
                  : 'border-border bg-white text-muted-foreground'
              }`}
            >
              <input
                type="radio"
                className="sr-only"
                name="brick-wall-type"
                checked={input.wallType === type}
                onChange={() => set({ wallType: type })}
              />
              {type}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className={labelClass} htmlFor="brick-wall-l">
            Wall length (L)
          </label>
          <div className="flex gap-2">
            <div className={shellClass}>
              <input
                id="brick-wall-l"
                className={inputClass}
                inputMode="decimal"
                value={input.wallLength}
                onChange={(e) => set({ wallLength: e.target.value })}
                aria-invalid={Boolean(errors.wallLength)}
                autoComplete="off"
              />
            </div>
            <UnitSelect
              value={input.wallUnit}
              label="Wall unit"
              onChange={(u) => set({ wallUnit: u })}
            />
          </div>
          {errors.wallLength ? (
            <p className="mt-1 text-xs text-rose-600">{errors.wallLength}</p>
          ) : null}
        </div>
        <div>
          <label className={labelClass} htmlFor="brick-wall-h">
            Wall height (H)
          </label>
          <div className="flex gap-2">
            <div className={shellClass}>
              <input
                id="brick-wall-h"
                className={inputClass}
                inputMode="decimal"
                value={input.wallHeight}
                onChange={(e) => set({ wallHeight: e.target.value })}
                aria-invalid={Boolean(errors.wallHeight)}
                autoComplete="off"
              />
            </div>
            <span className="flex h-11 items-center text-sm text-muted-foreground">
              {input.wallUnit}
            </span>
          </div>
          {errors.wallHeight ? (
            <p className="mt-1 text-xs text-rose-600">{errors.wallHeight}</p>
          ) : null}
        </div>
      </div>

      <div className={resultRowClass}>
        <span className="text-sm text-muted-foreground">Wall area</span>
        <span className="text-sm font-semibold tabular-nums text-accent">
          {result ? `${result.wallAreaM2.toFixed(3)} m²` : '—'}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className={labelClass} htmlFor="brick-l">
            Brick length (l)
          </label>
          <div className="flex gap-2">
            <div className={shellClass}>
              <input
                id="brick-l"
                className={inputClass}
                inputMode="decimal"
                value={input.brickLength}
                onChange={(e) => set({ brickLength: e.target.value })}
                aria-invalid={Boolean(errors.brickLength)}
                autoComplete="off"
              />
            </div>
            <UnitSelect
              value={input.brickUnit}
              label="Brick unit"
              onChange={(u) => set({ brickUnit: u })}
            />
          </div>
          {errors.brickLength ? (
            <p className="mt-1 text-xs text-rose-600">{errors.brickLength}</p>
          ) : null}
        </div>
        <div>
          <label className={labelClass} htmlFor="brick-h">
            Brick height (h)
          </label>
          <div className="flex gap-2">
            <div className={shellClass}>
              <input
                id="brick-h"
                className={inputClass}
                inputMode="decimal"
                value={input.brickHeight}
                onChange={(e) => set({ brickHeight: e.target.value })}
                aria-invalid={Boolean(errors.brickHeight)}
                autoComplete="off"
              />
            </div>
            <span className="flex h-11 items-center text-sm text-muted-foreground">
              {input.brickUnit}
            </span>
          </div>
          {errors.brickHeight ? (
            <p className="mt-1 text-xs text-rose-600">{errors.brickHeight}</p>
          ) : null}
        </div>
        <div>
          <label className={labelClass} htmlFor="brick-w">
            Brick width (w)
          </label>
          <div className="flex gap-2">
            <div className={shellClass}>
              <input
                id="brick-w"
                className={inputClass}
                inputMode="decimal"
                value={input.brickWidth}
                onChange={(e) => set({ brickWidth: e.target.value })}
                aria-invalid={Boolean(errors.brickWidth)}
                autoComplete="off"
              />
            </div>
            <span className="flex h-11 items-center text-sm text-muted-foreground">
              {input.brickUnit}
            </span>
          </div>
          {errors.brickWidth ? (
            <p className="mt-1 text-xs text-rose-600">{errors.brickWidth}</p>
          ) : null}
        </div>
        <div>
          <label className={labelClass} htmlFor="brick-mortar">
            Mortar joint (t)
          </label>
          <div className="flex gap-2">
            <div className={shellClass}>
              <input
                id="brick-mortar"
                className={inputClass}
                inputMode="decimal"
                value={input.mortarJoint}
                onChange={(e) => set({ mortarJoint: e.target.value })}
                aria-invalid={Boolean(errors.mortarJoint)}
                autoComplete="off"
              />
            </div>
            <UnitSelect
              value={input.mortarUnit}
              label="Mortar unit"
              onChange={(u) => set({ mortarUnit: u })}
            />
          </div>
          {errors.mortarJoint ? (
            <p className="mt-1 text-xs text-rose-600">{errors.mortarJoint}</p>
          ) : null}
        </div>
      </div>

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Bricks needed</span>
          <span className="text-base font-semibold tabular-nums text-accent">
            {result ? result.bricksNeeded.toLocaleString() : '—'}
          </span>
        </div>
        <div>
          <label className={labelClass} htmlFor="brick-waste">
            Brick wastage
          </label>
          <div className="flex gap-2">
            <div className={shellClass}>
              <input
                id="brick-waste"
                className={inputClass}
                inputMode="decimal"
                value={input.wastePercent}
                onChange={(e) => set({ wastePercent: e.target.value })}
                aria-invalid={Boolean(errors.wastePercent)}
                autoComplete="off"
              />
            </div>
            <span className="flex h-11 items-center text-sm text-muted-foreground">
              %
            </span>
          </div>
          {errors.wastePercent ? (
            <p className="mt-1 text-xs text-rose-600">{errors.wastePercent}</p>
          ) : null}
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">
            Total bricks (w/ wastage)
          </span>
          <span className="text-base font-semibold tabular-nums text-accent">
            {result ? result.totalBricks.toLocaleString() : '—'}
          </span>
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="brick-price">
          Price per brick (optional)
        </label>
        <div className={shellClass}>
          <input
            id="brick-price"
            className={inputClass}
            inputMode="decimal"
            value={input.pricePerBrick}
            onChange={(e) => set({ pricePerBrick: e.target.value })}
            aria-invalid={Boolean(errors.pricePerBrick)}
            autoComplete="off"
            placeholder="0"
          />
        </div>
        {errors.pricePerBrick ? (
          <p className="mt-1 text-xs text-rose-600">{errors.pricePerBrick}</p>
        ) : null}
        <div className={`${resultRowClass} mt-2`}>
          <span className="text-sm text-muted-foreground">Total cost of bricks</span>
          <span className="text-sm font-semibold tabular-nums text-accent">
            {result?.totalCost != null
              ? result.totalCost.toLocaleString(undefined, {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })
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
