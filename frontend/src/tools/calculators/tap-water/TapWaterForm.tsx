'use client';

import type {
  TapWaterFieldErrors,
  TapWaterInput,
  TapWaterResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center justify-between gap-2 rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: TapWaterInput;
  errors: TapWaterFieldErrors;
  result: TapWaterResult | null;
  onChange: (input: TapWaterInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

function Num({
  id,
  label,
  value,
  unit,
  error,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  unit: string;
  error?: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={id}
          className={inputClass}
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
          {unit}
        </span>
      </div>
      <FieldError message={error} />
    </div>
  );
}

function money(n: number | undefined): string {
  if (n == null) return '—';
  return n.toLocaleString('en-PK', { maximumFractionDigits: 2 });
}

export function TapWaterForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<TapWaterInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <div className={sectionClass}>
        <Num
          id="tw-w"
          label="Water you drink"
          value={input.waterLitersPerDay}
          unit="L/day"
          error={errors.waterLitersPerDay}
          onChange={(waterLitersPerDay) => set({ waterLitersPerDay })}
        />
        <Num
          id="tw-p"
          label="People in household"
          value={input.peopleInHousehold}
          unit="people"
          error={errors.peopleInHousehold}
          onChange={(peopleInHousehold) => set({ peopleInHousehold })}
        />
      </div>

      <div className={sectionClass}>
        <p className="text-[13px] font-medium text-accent">Tap water</p>
        <Num
          id="tw-tc"
          label="Cost"
          value={input.tapCostPkrPerM3}
          unit="PKR/m³"
          error={errors.tapCostPkrPerM3}
          onChange={(tapCostPkrPerM3) => set({ tapCostPkrPerM3 })}
        />
        <div>
          <p className={labelClass}>Money spent</p>
          <div className={readClass}>
            <span>{money(result?.tapCostPerYearPkr)}</span>
            <span className="text-xs text-muted-foreground">PKR/year</span>
          </div>
        </div>
      </div>

      <div className={sectionClass}>
        <p className="text-[13px] font-medium text-accent">Bottled water</p>
        <Num
          id="tw-cap"
          label="Bottle capacity"
          value={input.bottleCapacityMl}
          unit="mL"
          error={errors.bottleCapacityMl}
          onChange={(bottleCapacityMl) => set({ bottleCapacityMl })}
        />
        <Num
          id="tw-bc"
          label="Cost"
          value={input.bottleCostPkr}
          unit="PKR/bottle"
          error={errors.bottleCostPkr}
          onChange={(bottleCostPkr) => set({ bottleCostPkr })}
        />
        <div>
          <p className={labelClass}>Money spent</p>
          <div className={readClass}>
            <span>{money(result?.bottledCostPerYearPkr)}</span>
            <span className="text-xs text-muted-foreground">PKR/year</span>
          </div>
        </div>
      </div>

      <div className={sectionClass}>
        <p className="text-[13px] font-medium text-accent">Costs comparison</p>
        <div>
          <p className={labelClass}>Bottled water is</p>
          <div className={readClass}>
            <span>
              {result?.bottledMoreExpensivePct != null
                ? String(result.bottledMoreExpensivePct)
                : '—'}
            </span>
            <span className="text-xs text-muted-foreground">% more expensive</span>
          </div>
        </div>
        {(
          [
            ['5 years', result?.savings5y],
            ['10 years', result?.savings10y],
            ['20 years', result?.savings20y],
            ['50 years', result?.savings50y],
          ] as const
        ).map(([label, value]) => (
          <div key={label}>
            <p className={labelClass}>Savings in {label}</p>
            <div className={readClass}>
              <span>{money(value)}</span>
              <span className="text-xs text-muted-foreground">PKR</span>
            </div>
          </div>
        ))}
      </div>

      {result ? (
        <p className="text-sm text-accent">{result.interpretation}</p>
      ) : null}
      <p className="text-xs text-muted-foreground">
        {result?.disclaimer ??
          'Compares drinking-water cost only. Quality and deposits are not included.'}
      </p>
    </div>
  );
}
