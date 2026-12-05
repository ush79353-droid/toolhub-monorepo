'use client';

import {
  GUIDANCE_NOTE,
  type MinecraftStackInput,
  type MinecraftStackResult,
  type MsFieldErrors,
  type StackMode,
  type StackSizePreset,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';

interface Props {
  input: MinecraftStackInput;
  errors: MsFieldErrors;
  result: MinecraftStackResult | null;
  onChange: (next: MinecraftStackInput) => void;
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

function StackBars({ result }: { result: MinecraftStackResult }) {
  if (result.breakdown.length === 0) {
    return (
      <p className="mt-2 text-xs text-muted-foreground">No slots needed.</p>
    );
  }
  const truncated =
    result.totalSlots > result.breakdown.length
      ? result.totalSlots - result.breakdown.length
      : 0;

  return (
    <div className="mt-3 space-y-2">
      {result.breakdown.map((slot) => {
        const pct =
          slot.capacity > 0 ? (slot.filled / slot.capacity) * 100 : 0;
        return (
          <div key={slot.index}>
            <div className="mb-0.5 flex justify-between text-[11px] text-muted-foreground">
              <span>
                Stack {slot.index}: {slot.filled}/{slot.capacity}
              </span>
              <span>{pct.toFixed(0)}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-primary"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        );
      })}
      {truncated > 0 ? (
        <p className="text-xs text-muted-foreground">
          …and {truncated} more full stacks (bars capped for display).
        </p>
      ) : null}
    </div>
  );
}

export function MinecraftStackForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const patch = (partial: Partial<MinecraftStackInput>) =>
    onChange({ ...input, ...partial });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">Calculator mode</h3>
        <div className="mt-3">
          <label className={labelClass} htmlFor="ms-mode">
            Mode
          </label>
          <select
            id="ms-mode"
            className={selectClass}
            value={input.mode}
            onChange={(e) =>
              patch({ mode: e.target.value as StackMode })
            }
          >
            <option value="items-to-stacks">Items to stacks</option>
            <option value="stacks-to-items">Stacks to items</option>
          </select>
        </div>
      </div>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          Maximum stack size
        </h3>
        <div className="mt-3 space-y-3">
          <div>
            <label className={labelClass} htmlFor="ms-preset">
              Preset
            </label>
            <select
              id="ms-preset"
              className={selectClass}
              value={input.sizePreset}
              onChange={(e) =>
                patch({ sizePreset: e.target.value as StackSizePreset })
              }
            >
              <option value="64">64 items (most blocks)</option>
              <option value="16">16 items</option>
              <option value="1">1 item (non-stackable)</option>
              <option value="custom">Custom…</option>
            </select>
          </div>
          {input.sizePreset === 'custom' ? (
            <div>
              <label className={labelClass} htmlFor="ms-custom">
                Custom size
              </label>
              <input
                id="ms-custom"
                className={inputClass}
                value={input.customSize}
                onChange={(e) => patch({ customSize: e.target.value })}
                inputMode="numeric"
              />
              <FieldError message={errors.customSize} />
            </div>
          ) : null}
        </div>
      </div>

      {input.mode === 'items-to-stacks' ? (
        <div className={sectionClass}>
          <h3 className="text-sm font-semibold text-accent">Total items</h3>
          <div className="mt-3">
            <label className={labelClass} htmlFor="ms-items">
              Quantity
            </label>
            <input
              id="ms-items"
              className={inputClass}
              value={input.totalItems}
              onChange={(e) => patch({ totalItems: e.target.value })}
              inputMode="numeric"
            />
            <FieldError message={errors.totalItems} />
          </div>
        </div>
      ) : (
        <div className={sectionClass}>
          <h3 className="text-sm font-semibold text-accent">Stacks to items</h3>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="ms-full">
                Full stacks
              </label>
              <input
                id="ms-full"
                className={inputClass}
                value={input.fullStacks}
                onChange={(e) => patch({ fullStacks: e.target.value })}
                inputMode="numeric"
              />
              <FieldError message={errors.fullStacks} />
            </div>
            <div>
              <label className={labelClass} htmlFor="ms-partial">
                Partial stack items
              </label>
              <input
                id="ms-partial"
                className={inputClass}
                value={input.partialItems}
                onChange={(e) => patch({ partialItems: e.target.value })}
                inputMode="numeric"
              />
              <p className="mt-1 text-xs text-muted-foreground">
                Must be less than max stack size.
              </p>
              <FieldError message={errors.partialItems} />
            </div>
          </div>
        </div>
      )}

      <div className={outClass}>
        <h3 className="text-sm font-semibold text-accent">Results</h3>
        {!result ? (
          <p className="mt-2 text-sm text-muted-foreground">
            Enter valid inputs to see the stack breakdown.
          </p>
        ) : (
          <>
            <div className="mt-2">
              <Stat
                label="Full stacks"
                value={String(result.fullStacks)}
              />
              <Stat
                label="Semi-full stack"
                value={`${result.remainingItems} items`}
              />
              <Stat
                label="Total items"
                value={String(result.totalItems)}
              />
              <Stat
                label="Total inventory slots"
                value={String(result.totalSlots)}
              />
              <Stat
                label="Total capacity"
                value={`${result.totalCapacity} items`}
              />
              <Stat
                label="Unused space"
                value={`${result.unusedCapacity} items`}
              />
            </div>
            <p className="mt-3 text-xs font-medium text-accent">
              Stack breakdown
            </p>
            <StackBars result={result} />
          </>
        )}
      </div>
    </div>
  );
}
