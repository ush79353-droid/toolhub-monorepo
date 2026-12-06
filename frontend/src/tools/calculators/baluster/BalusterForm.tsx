'use client';

import type {
  BalusterFieldErrors,
  BalusterInput,
  BalusterResult,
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
  input: BalusterInput;
  errors: BalusterFieldErrors;
  result: BalusterResult | null;
  onChange: (input: BalusterInput) => void;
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

export function BalusterForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<BalusterInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Balusters needed = ceil((railing − posts × post width) / (baluster width
        + spacing)). Round up. Educational only — check local gap codes (often ≤
        4 in).
      </p>

      <div>
        <label className={labelClass} htmlFor="bal-rail">
          Railing length
        </label>
        <div className="flex gap-2">
          <div className={shellClass}>
            <input
              id="bal-rail"
              className={inputClass}
              inputMode="decimal"
              value={input.railingLength}
              onChange={(e) => set({ railingLength: e.target.value })}
              aria-invalid={Boolean(errors.railingLength)}
              autoComplete="off"
            />
          </div>
          <UnitSelect
            value={input.railingUnit}
            label="Railing length unit"
            onChange={(u) => set({ railingUnit: u })}
          />
        </div>
        {errors.railingLength ? (
          <p className="mt-1 text-xs text-rose-600">{errors.railingLength}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="bal-posts">
          Number of posts
        </label>
        <div className={shellClass}>
          <input
            id="bal-posts"
            className={inputClass}
            inputMode="numeric"
            value={input.postCount}
            onChange={(e) => set({ postCount: e.target.value })}
            aria-invalid={Boolean(errors.postCount)}
            autoComplete="off"
          />
        </div>
        {errors.postCount ? (
          <p className="mt-1 text-xs text-rose-600">{errors.postCount}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="bal-post-w">
          Post width
        </label>
        <div className="flex gap-2">
          <div className={shellClass}>
            <input
              id="bal-post-w"
              className={inputClass}
              inputMode="decimal"
              value={input.postWidth}
              onChange={(e) => set({ postWidth: e.target.value })}
              aria-invalid={Boolean(errors.postWidth)}
              autoComplete="off"
            />
          </div>
          <UnitSelect
            value={input.postUnit}
            label="Post width unit"
            onChange={(u) => set({ postUnit: u })}
          />
        </div>
        {errors.postWidth ? (
          <p className="mt-1 text-xs text-rose-600">{errors.postWidth}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="bal-bal-w">
          Baluster width
        </label>
        <div className="flex gap-2">
          <div className={shellClass}>
            <input
              id="bal-bal-w"
              className={inputClass}
              inputMode="decimal"
              value={input.balusterWidth}
              onChange={(e) => set({ balusterWidth: e.target.value })}
              aria-invalid={Boolean(errors.balusterWidth)}
              autoComplete="off"
            />
          </div>
          <UnitSelect
            value={input.balusterUnit}
            label="Baluster width unit"
            onChange={(u) => set({ balusterUnit: u })}
          />
        </div>
        {errors.balusterWidth ? (
          <p className="mt-1 text-xs text-rose-600">{errors.balusterWidth}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="bal-space">
          Baluster spacing
        </label>
        <div className="flex gap-2">
          <div className={shellClass}>
            <input
              id="bal-space"
              className={inputClass}
              inputMode="decimal"
              value={input.spacing}
              onChange={(e) => set({ spacing: e.target.value })}
              aria-invalid={Boolean(errors.spacing)}
              autoComplete="off"
            />
          </div>
          <UnitSelect
            value={input.spacingUnit}
            label="Spacing unit"
            onChange={(u) => set({ spacingUnit: u })}
          />
        </div>
        {errors.spacing ? (
          <p className="mt-1 text-xs text-rose-600">{errors.spacing}</p>
        ) : null}
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}

      {result ? (
        <div className="rounded-xl border border-border bg-[#e8f4fa] px-4 py-4">
          <p className="text-center text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Balusters needed
          </p>
          <p className="mt-1 text-center text-3xl font-semibold tabular-nums text-accent">
            {result.balustersNeeded}
          </p>
          <p className="mt-2 text-center text-sm text-accent">
            {result.interpretation}
          </p>
          {result.spacingWarning ? (
            <p className="mt-2 text-center text-sm text-amber-700">
              {result.spacingWarning}
            </p>
          ) : null}
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
            {result.disclaimer}
          </p>
        </div>
      ) : (
        <p className="text-xs text-muted-foreground">
          Enter railing length, posts, and baluster sizes to compute count.
        </p>
      )}
    </div>
  );
}
