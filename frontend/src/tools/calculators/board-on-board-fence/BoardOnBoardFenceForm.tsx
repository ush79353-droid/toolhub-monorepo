'use client';

import type {
  BoardOnBoardFenceFieldErrors,
  BoardOnBoardFenceInput,
  BoardOnBoardFenceResult,
  LengthUnit,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const unitClass =
  'h-11 w-[5rem] shrink-0 rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

interface Props {
  input: BoardOnBoardFenceInput;
  errors: BoardOnBoardFenceFieldErrors;
  result: BoardOnBoardFenceResult | null;
  onChange: (input: BoardOnBoardFenceInput) => void;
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

export function BoardOnBoardFenceForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<BoardOnBoardFenceInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Board-on-board pickets overlap so shrinkage does not open gaps. Leave
        overlap blank to use Omni’s 24% rule of thumb. Educational takeoff only.
      </p>

      <div>
        <label className={labelClass} htmlFor="bob-length">
          Fence length
        </label>
        <div className="flex gap-2">
          <div className={shellClass}>
            <input
              id="bob-length"
              className={inputClass}
              inputMode="decimal"
              value={input.fenceLength}
              onChange={(e) => set({ fenceLength: e.target.value })}
              aria-invalid={Boolean(errors.fenceLength)}
              autoComplete="off"
            />
          </div>
          <UnitSelect
            value={input.fenceLengthUnit}
            label="Fence length unit"
            onChange={(u) => set({ fenceLengthUnit: u })}
          />
        </div>
        {errors.fenceLength ? (
          <p className="mt-1 text-xs text-rose-600">{errors.fenceLength}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="bob-spacing">
          Post spacing
        </label>
        <div className="flex gap-2">
          <div className={shellClass}>
            <input
              id="bob-spacing"
              className={inputClass}
              inputMode="decimal"
              value={input.postSpacing}
              onChange={(e) => set({ postSpacing: e.target.value })}
              aria-invalid={Boolean(errors.postSpacing)}
              autoComplete="off"
            />
          </div>
          <UnitSelect
            value={input.postSpacingUnit}
            label="Post spacing unit"
            onChange={(u) => set({ postSpacingUnit: u })}
          />
        </div>
        {errors.postSpacing ? (
          <p className="mt-1 text-xs text-rose-600">{errors.postSpacing}</p>
        ) : null}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className={labelClass} htmlFor="bob-height">
            Fence height
          </label>
          <div className="flex gap-2">
            <div className={shellClass}>
              <input
                id="bob-height"
                className={inputClass}
                inputMode="decimal"
                value={input.fenceHeight}
                onChange={(e) => set({ fenceHeight: e.target.value })}
                aria-invalid={Boolean(errors.fenceHeight)}
                autoComplete="off"
              />
            </div>
            <UnitSelect
              value={input.heightUnit}
              label="Height unit"
              onChange={(u) => set({ heightUnit: u })}
            />
          </div>
          {errors.fenceHeight ? (
            <p className="mt-1 text-xs text-rose-600">{errors.fenceHeight}</p>
          ) : null}
        </div>
        <div>
          <label className={labelClass} htmlFor="bob-post-len">
            Post length
          </label>
          <div className="flex gap-2">
            <div className={shellClass}>
              <input
                id="bob-post-len"
                className={inputClass}
                inputMode="decimal"
                value={input.postLength}
                onChange={(e) => set({ postLength: e.target.value })}
                aria-invalid={Boolean(errors.postLength)}
                autoComplete="off"
              />
            </div>
            <span className="flex h-11 items-center text-sm text-muted-foreground">
              {input.heightUnit}
            </span>
          </div>
          {errors.postLength ? (
            <p className="mt-1 text-xs text-rose-600">{errors.postLength}</p>
          ) : null}
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="bob-rails">
          Rails per section
        </label>
        <div className={shellClass}>
          <input
            id="bob-rails"
            className={inputClass}
            inputMode="numeric"
            value={input.railsPerSection}
            onChange={(e) => set({ railsPerSection: e.target.value })}
            aria-invalid={Boolean(errors.railsPerSection)}
            autoComplete="off"
          />
        </div>
        {errors.railsPerSection ? (
          <p className="mt-1 text-xs text-rose-600">{errors.railsPerSection}</p>
        ) : null}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className={labelClass} htmlFor="bob-picket-w">
            Picket width
          </label>
          <div className="flex gap-2">
            <div className={shellClass}>
              <input
                id="bob-picket-w"
                className={inputClass}
                inputMode="decimal"
                value={input.picketWidth}
                onChange={(e) => set({ picketWidth: e.target.value })}
                aria-invalid={Boolean(errors.picketWidth)}
                autoComplete="off"
              />
            </div>
            <UnitSelect
              value={input.picketUnit}
              label="Picket unit"
              onChange={(u) => set({ picketUnit: u })}
            />
          </div>
          {errors.picketWidth ? (
            <p className="mt-1 text-xs text-rose-600">{errors.picketWidth}</p>
          ) : null}
        </div>
        <div>
          <label className={labelClass} htmlFor="bob-overlap">
            Picket overlap
          </label>
          <div className="flex gap-2">
            <div className={shellClass}>
              <input
                id="bob-overlap"
                className={inputClass}
                inputMode="decimal"
                value={input.picketOverlap}
                onChange={(e) => set({ picketOverlap: e.target.value })}
                aria-invalid={Boolean(errors.picketOverlap)}
                placeholder="24% default"
                autoComplete="off"
              />
            </div>
            <span className="flex h-11 items-center text-sm text-muted-foreground">
              {input.picketUnit}
            </span>
          </div>
          {errors.picketOverlap ? (
            <p className="mt-1 text-xs text-rose-600">{errors.picketOverlap}</p>
          ) : null}
        </div>
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}

      {result ? (
        <div className="rounded-xl border border-border bg-[#e8f4fa] px-4 py-4 space-y-1.5">
          <p className="text-center text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Materials
          </p>
          <p className="text-center text-sm text-accent">
            Posts: <strong>{result.posts}</strong> · Sections:{' '}
            <strong>{result.sections}</strong>
          </p>
          <p className="text-center text-sm text-accent">
            Rails: <strong>{result.rails}</strong> · Pickets:{' '}
            <strong>{result.pickets}</strong>
          </p>
          <p className="text-center text-sm text-accent">
            Total post stock: {result.postLengthTotalM} m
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
          Enter fence length, spacing, and picket sizes to estimate materials.
        </p>
      )}
    </div>
  );
}
