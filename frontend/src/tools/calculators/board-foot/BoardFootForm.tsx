'use client';

import type {
  BoardFootFieldErrors,
  BoardFootInput,
  BoardFootResult,
  LengthUnit,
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
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';

interface Props {
  input: BoardFootInput;
  errors: BoardFootFieldErrors;
  result: BoardFootResult | null;
  onChange: (input: BoardFootInput) => void;
}

function Field({
  id,
  label,
  unit,
  value,
  error,
  onChange,
}: {
  id: string;
  label: string;
  unit: string;
  value: string;
  error?: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={`bf-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`bf-${id}`}
          className={inputClass}
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(error)}
          autoComplete="off"
        />
        <span className={unitClass}>{unit}</span>
      </div>
      {error ? <p className="mt-1 text-xs text-rose-600">{error}</p> : null}
    </div>
  );
}

function ResultRow({
  label,
  value,
  unit,
}: {
  label: string;
  value: string;
  unit?: string;
}) {
  return (
    <div className={resultRowClass}>
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="text-sm font-semibold tabular-nums text-accent">
        {value}
        {unit ? (
          <span className="ml-1 text-xs font-normal text-muted-foreground">
            {unit}
          </span>
        ) : null}
      </span>
    </div>
  );
}

export function BoardFootForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<BoardFootInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Board feet = thickness(in) × width(in) × length(in) ÷ 144, times board
        count. Optional PKR price per board foot.
      </p>

      <div className={sectionClass}>
        <Field
          id="n"
          label="Number of boards"
          unit="—"
          value={input.boardCount}
          error={errors.boardCount}
          onChange={(boardCount) => set({ boardCount })}
        />
        <div className="grid gap-3 sm:grid-cols-2">
          <Field
            id="t"
            label="Thickness"
            unit="in"
            value={input.thicknessIn}
            error={errors.thicknessIn}
            onChange={(thicknessIn) => set({ thicknessIn })}
          />
          <Field
            id="w"
            label="Width"
            unit="in"
            value={input.widthIn}
            error={errors.widthIn}
            onChange={(widthIn) => set({ widthIn })}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="bf-len">
            Length
          </label>
          <div className={shellClass}>
            <input
              id="bf-len"
              className={inputClass}
              inputMode="decimal"
              value={input.length}
              onChange={(e) => set({ length: e.target.value })}
              aria-invalid={Boolean(errors.length)}
              autoComplete="off"
            />
            <select
              className="h-11 shrink-0 border-l border-border bg-transparent px-2 text-xs text-muted-foreground outline-none"
              value={input.lengthUnit}
              onChange={(e) =>
                set({ lengthUnit: e.target.value as LengthUnit })
              }
              aria-label="Length unit"
            >
              <option value="ft">ft</option>
              <option value="in">in</option>
            </select>
          </div>
          {errors.length ? (
            <p className="mt-1 text-xs text-rose-600">{errors.length}</p>
          ) : null}
        </div>
        {result ? (
          <ResultRow
            label="Total"
            value={String(result.totalBoardFeet)}
            unit="BF"
          />
        ) : null}
      </div>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">Cost</h3>
        <Field
          id="p"
          label="Price"
          unit="PKR/BF"
          value={input.pricePerBfPkr}
          error={errors.pricePerBfPkr}
          onChange={(pricePerBfPkr) => set({ pricePerBfPkr })}
        />
        {result?.totalCostPkr != null ? (
          <ResultRow
            label="Total cost"
            value={String(result.totalCostPkr)}
            unit="PKR"
          />
        ) : null}
        {result ? (
          <p className="pt-1 text-xs text-muted-foreground">
            {result.interpretation}
          </p>
        ) : null}
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </div>
  );
}
