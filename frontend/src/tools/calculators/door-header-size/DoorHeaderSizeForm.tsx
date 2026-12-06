'use client';

import type {
  DoorHeaderFieldErrors,
  DoorHeaderInput,
  DoorHeaderResult,
  HeaderSizeKey,
  LengthUnit,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const resultRowClass =
  'flex items-baseline justify-between gap-3 border-b border-border/60 py-2 last:border-0';

const SIZES: HeaderSizeKey[] = ['4x4', '4x6', '4x8', '4x10', '4x12'];
const UNITS: LengthUnit[] = ['m', 'ft', 'in'];

interface Props {
  input: DoorHeaderInput;
  errors: DoorHeaderFieldErrors;
  result: DoorHeaderResult | null;
  onChange: (input: DoorHeaderInput) => void;
}

export function DoorHeaderSizeForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<DoorHeaderInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Chart-based estimate of door header span vs nominal size. Not engineered
        design.
      </p>

      <div>
        <label className={labelClass} htmlFor="dh-goal">
          I want to find the…
        </label>
        <select
          id="dh-goal"
          className={selectClass}
          value={input.goal}
          onChange={(e) =>
            set({
              goal: e.target.value as DoorHeaderInput['goal'],
            })
          }
        >
          <option value="max-span">maximum header span</option>
          <option value="recommended-size">recommended header size</option>
        </select>
      </div>

      {input.goal === 'max-span' ? (
        <div>
          <label className={labelClass} htmlFor="dh-size">
            Header size
          </label>
          <select
            id="dh-size"
            className={selectClass}
            value={input.headerSize}
            onChange={(e) =>
              set({ headerSize: e.target.value as HeaderSizeKey })
            }
          >
            {SIZES.map((s) => (
              <option key={s} value={s}>
                {s.replace('x', ' in × ')} in
              </option>
            ))}
          </select>
        </div>
      ) : (
        <div>
          <label className={labelClass} htmlFor="dh-open">
            Rough opening
          </label>
          <div className="flex gap-2">
            <div className={shellClass}>
              <input
                id="dh-open"
                className={inputClass}
                inputMode="decimal"
                value={input.roughOpening}
                onChange={(e) => set({ roughOpening: e.target.value })}
                aria-invalid={Boolean(errors.roughOpening)}
                autoComplete="off"
              />
            </div>
            <select
              className={`${selectClass} w-24 shrink-0`}
              value={input.roughOpeningUnit}
              onChange={(e) =>
                set({ roughOpeningUnit: e.target.value as LengthUnit })
              }
              aria-label="Rough opening unit"
            >
              {UNITS.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          </div>
          {errors.roughOpening ? (
            <p className="mt-1 text-xs text-rose-600">{errors.roughOpening}</p>
          ) : null}
        </div>
      )}

      <div>
        <label className={labelClass} htmlFor="dh-span-unit">
          Span display unit
        </label>
        <select
          id="dh-span-unit"
          className={selectClass}
          value={input.spanUnit}
          onChange={(e) => set({ spanUnit: e.target.value as LengthUnit })}
        >
          {UNITS.map((u) => (
            <option key={u} value={u}>
              {u}
            </option>
          ))}
        </select>
      </div>

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        {input.goal === 'max-span' ? (
          <div className={resultRowClass}>
            <span className="text-sm text-muted-foreground">
              Maximum header span
            </span>
            <span className="text-base font-semibold tabular-nums text-accent">
              {result ? `${result.maxSpanDisplay} ${result.spanUnit}` : '—'}
            </span>
          </div>
        ) : (
          <div className={resultRowClass}>
            <span className="text-sm text-muted-foreground">
              Recommended header size
            </span>
            <span className="text-base font-semibold tabular-nums text-accent">
              {result
                ? result.recommendedSize
                  ? result.recommendedSize
                  : 'None in chart'
                : '—'}
            </span>
          </div>
        )}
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
