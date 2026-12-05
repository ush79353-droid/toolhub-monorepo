'use client';

import {
  GUIDANCE_NOTE,
  type PbFieldErrors,
  type PyramidBlockInput,
  type PyramidBlockResult,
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
  input: PyramidBlockInput;
  errors: PbFieldErrors;
  result: PyramidBlockResult | null;
  onChange: (next: PyramidBlockInput) => void;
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

export function PyramidBlockForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const patch = (partial: Partial<PyramidBlockInput>) =>
    onChange({ ...input, ...partial });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <details open className={sectionClass}>
        <summary className="cursor-pointer text-sm font-semibold text-accent">
          Height and base
        </summary>
        <div className="mt-3 space-y-3">
          <div>
            <label className={labelClass} htmlFor="pb-h">
              Height (number of tiers)
            </label>
            <input
              id="pb-h"
              className={inputClass}
              value={input.height}
              onChange={(e) => patch({ height: e.target.value })}
              inputMode="numeric"
            />
            <FieldError message={errors.height} />
          </div>
          <div>
            <label className={labelClass} htmlFor="pb-b">
              Blocks in base (per side)
            </label>
            <input
              id="pb-b"
              className={inputClass}
              value={input.baseSide}
              onChange={(e) => patch({ baseSide: e.target.value })}
              inputMode="numeric"
            />
            <FieldError message={errors.baseSide} />
          </div>
          <div>
            <label className={labelClass} htmlFor="pb-total">
              Total blocks needed
            </label>
            <input
              id="pb-total"
              className={readOnlyClass}
              value={
                result ? result.totalBlocks.toLocaleString('en-US') : ''
              }
              readOnly
              tabIndex={-1}
            />
          </div>
          {result ? (
            <p className="text-xs text-muted-foreground">
              Max height for this base: {result.maxHeight} tiers.
            </p>
          ) : null}
        </div>
      </details>

      <details open className={sectionClass}>
        <summary className="cursor-pointer text-sm font-semibold text-accent">
          Blocks in nth layer
        </summary>
        <div className="mt-3 space-y-3">
          <div>
            <label className={labelClass} htmlFor="pb-n">
              nth tier
            </label>
            <input
              id="pb-n"
              className={inputClass}
              value={input.nthTier}
              onChange={(e) => patch({ nthTier: e.target.value })}
              inputMode="numeric"
            />
            <FieldError message={errors.nthTier} />
          </div>
          <div>
            <label className={labelClass}>
              Blocks per side in nth tier
            </label>
            <input
              className={readOnlyClass}
              value={
                result?.nthSide != null
                  ? `${result.nthSide} × ${result.nthSide}`
                  : ''
              }
              readOnly
              tabIndex={-1}
            />
          </div>
          <div>
            <label className={labelClass}>Total blocks in nth tier</label>
            <input
              className={readOnlyClass}
              value={
                result?.nthBlocks != null
                  ? result.nthBlocks.toLocaleString('en-US')
                  : ''
              }
              readOnly
              tabIndex={-1}
            />
          </div>
        </div>
      </details>

      <details open className={sectionClass}>
        <summary className="cursor-pointer text-sm font-semibold text-accent">
          Pyramid stats from a number of blocks
        </summary>
        <div className="mt-3 space-y-3">
          <div>
            <label className={labelClass} htmlFor="pb-inv">
              Total blocks in inventory
            </label>
            <input
              id="pb-inv"
              className={inputClass}
              value={input.inventory}
              onChange={(e) => patch({ inventory: e.target.value })}
              inputMode="numeric"
            />
            <p className="mt-1 text-xs text-muted-foreground">
              Recommends the largest pointed pyramid (apex 1×1) that fits.
            </p>
            <FieldError message={errors.inventory} />
          </div>
          {result?.inventory != null && result.recommendedBase != null ? (
            <div className="text-sm text-accent">
              <Stat
                label="Recommended base"
                value={`${result.recommendedBase} × ${result.recommendedBase}`}
              />
              <Stat
                label="Recommended height"
                value={`${result.recommendedHeight} tiers`}
              />
              <Stat
                label="Blocks required"
                value={String(result.recommendedBlocks)}
              />
              {result.inventorySufficient ? (
                <Stat
                  label="Surplus blocks"
                  value={String(result.remainingBlocks)}
                />
              ) : (
                <Stat
                  label="Additional needed"
                  value={String(result.additionalNeeded)}
                />
              )}
            </div>
          ) : null}
        </div>
      </details>

      <div className={outClass}>
        <h3 className="text-sm font-semibold text-accent">Layer breakdown</h3>
        {!result ? (
          <p className="mt-2 text-sm text-muted-foreground">
            Enter a valid height and base to see each tier.
          </p>
        ) : (
          <div className="mt-2 max-h-48 overflow-y-auto">
            {result.layers.map((layer) => (
              <Stat
                key={layer.tier}
                label={`Tier ${layer.tier}`}
                value={`${layer.side}×${layer.side} = ${layer.blocks}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
