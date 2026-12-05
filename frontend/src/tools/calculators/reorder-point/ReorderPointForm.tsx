'use client';

import { formatNum } from './calculation';
import {
  GUIDANCE_NOTE,
  type ReorderPointInput,
  type ReorderPointResult,
  type RopFieldErrors,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const unitClass =
  'flex h-11 items-center rounded-lg border border-border bg-muted/30 px-3 text-sm text-muted-foreground';
const outClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';

interface Props {
  input: ReorderPointInput;
  errors: RopFieldErrors;
  result: ReorderPointResult | null;
  onChange: (next: ReorderPointInput) => void;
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

function DayField({
  id,
  label,
  hint,
  value,
  error,
  onChange,
}: {
  id: string;
  label: string;
  hint: string;
  value: string;
  error?: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <div className="grid grid-cols-[1fr_5.5rem] gap-2">
        <input
          id={id}
          className={inputClass}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          inputMode="decimal"
        />
        <div className={unitClass}>days</div>
      </div>
      <p className="mt-1 text-xs text-muted-foreground">{hint}</p>
      <FieldError message={error} />
    </div>
  );
}

export function ReorderPointForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const patch = (partial: Partial<ReorderPointInput>) =>
    onChange({ ...input, ...partial });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">Inventory inputs</h3>
        <div className="mt-3 space-y-3">
          <DayField
            id="rop-basic"
            label="Basic stock"
            hint="Normal inventory coverage in days of demand."
            value={input.basicStockDays}
            error={errors.basicStockDays}
            onChange={(v) => patch({ basicStockDays: v })}
          />
          <DayField
            id="rop-safety"
            label="Safety stock"
            hint="Extra buffer days against demand or supply uncertainty."
            value={input.safetyStockDays}
            error={errors.safetyStockDays}
            onChange={(v) => patch({ safetyStockDays: v })}
          />
          <DayField
            id="rop-lead"
            label="Lead time"
            hint="Days from placing an order until inventory arrives."
            value={input.leadTimeDays}
            error={errors.leadTimeDays}
            onChange={(v) => patch({ leadTimeDays: v })}
          />
          <div>
            <label className={labelClass} htmlFor="rop-sales">
              Unit sales
            </label>
            <div className="grid grid-cols-[1fr_5.5rem] gap-2">
              <input
                id="rop-sales"
                className={inputClass}
                value={input.unitSalesPerDay}
                onChange={(e) => patch({ unitSalesPerDay: e.target.value })}
                inputMode="decimal"
              />
              <div className={unitClass}>units/day</div>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              Average units sold (or used) per day.
            </p>
            <FieldError message={errors.unitSalesPerDay} />
          </div>
        </div>
      </div>

      <div className={outClass}>
        <h3 className="text-sm font-semibold text-accent">Reorder point</h3>
        {!result ? (
          <p className="mt-2 text-sm text-muted-foreground">
            Enter basic stock, safety stock, lead time, and unit sales to see
            the reorder threshold.
          </p>
        ) : (
          <>
            <p className="mt-2 text-3xl font-semibold tabular-nums text-accent">
              {result.reorderPointItems}
            </p>
            <p className="text-sm text-muted-foreground">items</p>
            <div className="mt-3">
              <p className="mb-1 text-xs font-medium text-accent">
                Calculation breakdown
              </p>
              <Stat
                label="Basic stock"
                value={`${formatNum(result.basicStockDays)} days`}
              />
              <Stat
                label="Safety stock"
                value={`${formatNum(result.safetyStockDays)} days`}
              />
              <Stat
                label="Lead time"
                value={`${formatNum(result.leadTimeDays)} days`}
              />
              <Stat
                label="Daily sales"
                value={`${formatNum(result.unitSalesPerDay)} items/day`}
              />
              <Stat
                label="Total coverage"
                value={`${formatNum(result.totalCoverageDays)} days`}
              />
              <Stat
                label="Basic stock units"
                value={formatNum(result.basicStockUnits)}
              />
              <Stat
                label="Safety stock units"
                value={formatNum(result.safetyStockUnits)}
              />
              <Stat
                label="Lead time demand"
                value={formatNum(result.leadTimeDemand)}
              />
              <Stat
                label="Reorder point (exact)"
                value={formatNum(result.reorderPointExact)}
              />
              <Stat
                label="Reorder point (ceil)"
                value={`${result.reorderPointItems} items`}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
