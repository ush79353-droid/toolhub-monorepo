'use client';

import type {
  FencePostDepthFieldErrors,
  FencePostDepthInput,
  FencePostDepthResult,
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
  input: FencePostDepthInput;
  errors: FencePostDepthFieldErrors;
  result: FencePostDepthResult | null;
  onChange: (input: FencePostDepthInput) => void;
}

export function FencePostDepthForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<FencePostDepthInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Estimate buried post depth and total post length from above-ground
        fence height. Default ratio 0.33 (⅓). Educational only.
      </p>

      <div>
        <label className={labelClass} htmlFor="fpd-height">
          Fence height (above ground)
        </label>
        <div className={shellClass}>
          <input
            id="fpd-height"
            className={inputClass}
            inputMode="decimal"
            value={input.heightM}
            onChange={(e) => set({ heightM: e.target.value })}
            aria-invalid={Boolean(errors.heightM)}
            autoComplete="off"
          />
          <span className={unitClass}>m</span>
        </div>
        {errors.heightM ? (
          <p className="mt-1 text-xs text-rose-600">{errors.heightM}</p>
        ) : null}
      </div>

      <label className="flex items-center gap-2 text-[13px] text-accent">
        <input
          type="checkbox"
          checked={input.modifyRatio}
          onChange={(e) => set({ modifyRatio: e.target.checked })}
        />
        Modify depth-to-height ratio
      </label>

      {input.modifyRatio ? (
        <div>
          <label className={labelClass} htmlFor="fpd-ratio">
            Depth-to-height ratio
          </label>
          <div className={shellClass}>
            <input
              id="fpd-ratio"
              className={inputClass}
              inputMode="decimal"
              value={input.ratio}
              onChange={(e) => set({ ratio: e.target.value })}
              aria-invalid={Boolean(errors.ratio)}
              autoComplete="off"
            />
          </div>
          {errors.ratio ? (
            <p className="mt-1 text-xs text-rose-600">{errors.ratio}</p>
          ) : null}
        </div>
      ) : null}

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Post depth</span>
          <span className="text-base font-semibold tabular-nums text-accent">
            {result ? `${result.depthM} m` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Post length</span>
          <span className="tabular-nums text-accent">
            {result ? `${result.postLengthM} m` : '—'}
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
