'use client';

import type {
  BoardAndBattenFieldErrors,
  BoardAndBattenInput,
  BoardAndBattenResult,
  LengthUnit,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const unitClass =
  'h-11 w-[5rem] shrink-0 rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

interface Props {
  input: BoardAndBattenInput;
  errors: BoardAndBattenFieldErrors;
  result: BoardAndBattenResult | null;
  onChange: (input: BoardAndBattenInput) => void;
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

export function BoardAndBattenForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<BoardAndBattenInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Estimate boards, battens, furring rows, and trim lengths for vertical
        board-and-batten siding. Educational takeoff only.
      </p>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className={labelClass} htmlFor="bb-width">
            Wall width
          </label>
          <div className="flex gap-2">
            <div className={shellClass}>
              <input
                id="bb-width"
                className={inputClass}
                inputMode="decimal"
                value={input.wallWidth}
                onChange={(e) => set({ wallWidth: e.target.value })}
                aria-invalid={Boolean(errors.wallWidth)}
                autoComplete="off"
              />
            </div>
            <UnitSelect
              value={input.wallUnit}
              label="Wall unit"
              onChange={(u) => set({ wallUnit: u })}
            />
          </div>
          {errors.wallWidth ? (
            <p className="mt-1 text-xs text-rose-600">{errors.wallWidth}</p>
          ) : null}
        </div>
        <div>
          <label className={labelClass} htmlFor="bb-height">
            Wall height
          </label>
          <div className="flex gap-2">
            <div className={shellClass}>
              <input
                id="bb-height"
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

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className={labelClass} htmlFor="bb-board">
            Board width
          </label>
          <div className="flex gap-2">
            <div className={shellClass}>
              <input
                id="bb-board"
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
          <label className={labelClass} htmlFor="bb-space">
            Board spacing
          </label>
          <div className="flex gap-2">
            <div className={shellClass}>
              <input
                id="bb-space"
                className={inputClass}
                inputMode="decimal"
                value={input.boardSpacing}
                onChange={(e) => set({ boardSpacing: e.target.value })}
                aria-invalid={Boolean(errors.boardSpacing)}
                autoComplete="off"
              />
            </div>
            <span className="flex h-11 items-center text-sm text-muted-foreground">
              {input.boardUnit}
            </span>
          </div>
          {errors.boardSpacing ? (
            <p className="mt-1 text-xs text-rose-600">{errors.boardSpacing}</p>
          ) : null}
        </div>
      </div>

      <div>
        <label className="flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            checked={input.includeOpenings}
            onChange={(e) => set({ includeOpenings: e.target.checked })}
          />
          Doors / windows (optional)
        </label>
      </div>

      {input.includeOpenings ? (
        <div className="space-y-3 rounded-lg border border-border p-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelClass} htmlFor="bb-doors">
                Doors
              </label>
              <div className={shellClass}>
                <input
                  id="bb-doors"
                  className={inputClass}
                  inputMode="numeric"
                  value={input.doors}
                  onChange={(e) => set({ doors: e.target.value })}
                />
              </div>
            </div>
            <div>
              <label className={labelClass} htmlFor="bb-windows">
                Windows
              </label>
              <div className={shellClass}>
                <input
                  id="bb-windows"
                  className={inputClass}
                  inputMode="numeric"
                  value={input.windows}
                  onChange={(e) => set({ windows: e.target.value })}
                />
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelClass} htmlFor="bb-door-w">
                Door width
              </label>
              <div className={shellClass}>
                <input
                  id="bb-door-w"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.doorWidth}
                  onChange={(e) => set({ doorWidth: e.target.value })}
                />
              </div>
            </div>
            <div>
              <label className={labelClass} htmlFor="bb-door-h">
                Door height
              </label>
              <div className={shellClass}>
                <input
                  id="bb-door-h"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.doorHeight}
                  onChange={(e) => set({ doorHeight: e.target.value })}
                />
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelClass} htmlFor="bb-win-w">
                Window width
              </label>
              <div className={shellClass}>
                <input
                  id="bb-win-w"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.windowWidth}
                  onChange={(e) => set({ windowWidth: e.target.value })}
                />
              </div>
            </div>
            <div>
              <label className={labelClass} htmlFor="bb-win-h">
                Window height
              </label>
              <div className={shellClass}>
                <input
                  id="bb-win-h"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.windowHeight}
                  onChange={(e) => set({ windowHeight: e.target.value })}
                />
              </div>
            </div>
          </div>
          <div>
            <label className={labelClass} htmlFor="bb-open-unit">
              Opening units
            </label>
            <select
              id="bb-open-unit"
              className={selectClass}
              value={input.openingUnit}
              onChange={(e) =>
                set({ openingUnit: e.target.value as LengthUnit })
              }
            >
              <option value="cm">cm</option>
              <option value="m">m</option>
              <option value="mm">mm</option>
              <option value="ft">ft</option>
              <option value="in">in</option>
            </select>
          </div>
        </div>
      ) : null}

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className={labelClass} htmlFor="bb-furring">
            Furring on-center
          </label>
          <div className="flex gap-2">
            <div className={shellClass}>
              <input
                id="bb-furring"
                className={inputClass}
                inputMode="decimal"
                value={input.furringOc}
                onChange={(e) => set({ furringOc: e.target.value })}
                aria-invalid={Boolean(errors.furringOc)}
                autoComplete="off"
              />
            </div>
            <UnitSelect
              value={input.furringOcUnit}
              label="Furring OC unit"
              onChange={(u) => set({ furringOcUnit: u })}
            />
          </div>
          {errors.furringOc ? (
            <p className="mt-1 text-xs text-rose-600">{errors.furringOc}</p>
          ) : null}
        </div>
        <div>
          <label className={labelClass} htmlFor="bb-trims">
            Number of trims
          </label>
          <div className={shellClass}>
            <input
              id="bb-trims"
              className={inputClass}
              inputMode="numeric"
              value={input.trimCount}
              onChange={(e) => set({ trimCount: e.target.value })}
              aria-invalid={Boolean(errors.trimCount)}
              autoComplete="off"
            />
          </div>
          {errors.trimCount ? (
            <p className="mt-1 text-xs text-rose-600">{errors.trimCount}</p>
          ) : null}
        </div>
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}

      {result ? (
        <div className="rounded-xl border border-border bg-[#e8f4fa] px-4 py-4 space-y-1.5">
          <p className="text-center text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Material
          </p>
          <p className="text-center text-sm text-accent">
            Boards: <strong>{result.boards}</strong> · Battens:{' '}
            <strong>{result.battens}</strong>
          </p>
          <p className="text-center text-sm text-accent">
            Board length: {result.boardMaterialM} m · Batten length:{' '}
            {result.battenMaterialM} m
          </p>
          <p className="text-center text-sm text-accent">
            Furring rows: {result.furringRows} ({result.furringMaterialM} m)
          </p>
          <p className="text-center text-sm text-accent">
            Trim: {result.trimCount} ({result.trimMaterialM} m)
          </p>
          <p className="text-center text-sm text-accent">
            Net area: {result.netAreaM2} m²
          </p>
          <p className="pt-1 text-center text-sm text-accent">
            {result.interpretation}
          </p>
          <p className="text-xs leading-relaxed text-muted-foreground">
            {result.disclaimer}
          </p>
        </div>
      ) : (
        <p className="text-xs text-muted-foreground">
          Enter wall size and board layout to estimate materials.
        </p>
      )}
    </div>
  );
}
