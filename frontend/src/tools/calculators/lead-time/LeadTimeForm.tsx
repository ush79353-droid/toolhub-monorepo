'use client';

import type { ReactNode } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import {
  CALC_MODE_LABELS,
  DAY_MODE_LABELS,
  TIME_UNIT_LABELS,
  type CalcMode,
  type DayMode,
  type LeadTimeFieldErrors,
  type LeadTimeInput,
  type StageInput,
  type TimeUnit,
  type Weekday,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const checkClass = 'h-4 w-4 rounded border-border text-accent';

function FieldShell({
  error,
  children,
}: {
  error?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring ${
        error ? 'border-rose-400' : ''
      }`}
    >
      {children}
    </div>
  );
}

function StageRow({
  id,
  label,
  stage,
  error,
  onChange,
}: {
  id: string;
  label: string;
  stage: StageInput;
  error?: string;
  onChange: (next: StageInput) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <div className="flex gap-2">
        <FieldShell error={error}>
          <input
            id={id}
            className={inputClass}
            inputMode="decimal"
            value={stage.value}
            onChange={(e) => onChange({ ...stage, value: e.target.value })}
          />
        </FieldShell>
        <select
          className={`${selectClass} w-[7.5rem] shrink-0`}
          value={stage.unit}
          onChange={(e) =>
            onChange({ ...stage, unit: e.target.value as TimeUnit })
          }
          aria-label={`${label} unit`}
        >
          {(Object.keys(TIME_UNIT_LABELS) as TimeUnit[]).map((u) => (
            <option key={u} value={u}>
              {TIME_UNIT_LABELS[u]}
            </option>
          ))}
        </select>
      </div>
      {error ? (
        <p className="mt-1 text-xs text-rose-600" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

interface Props {
  input: LeadTimeInput;
  errors: LeadTimeFieldErrors;
  onChange: (next: LeadTimeInput) => void;
}

const WEEKDAY_OPTS: { v: Weekday; l: string }[] = [
  { v: 0, l: 'Sun' },
  { v: 1, l: 'Mon' },
  { v: 2, l: 'Tue' },
  { v: 3, l: 'Wed' },
  { v: 4, l: 'Thu' },
  { v: 5, l: 'Fri' },
  { v: 6, l: 'Sat' },
];

export function LeadTimeForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<LeadTimeInput>) =>
    onChange({ ...input, ...patch });

  const toggleWeekend = (d: Weekday) => {
    const has = input.weekendDays.includes(d);
    set({
      weekendDays: has
        ? input.weekendDays.filter((x) => x !== d)
        : [...input.weekendDays, d].sort((a, b) => a - b),
    });
  };

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Calculate manufacturing, order, and supply chain lead times with time
        conversions and delivery estimates.
      </p>

      <div>
        <p className={`${labelClass} mb-2`}>What do you want to calculate?</p>
        <div className="grid gap-2">
          {(Object.keys(CALC_MODE_LABELS) as CalcMode[]).map((m) => (
            <label
              key={m}
              className="flex items-center gap-2 rounded-lg border border-border bg-white px-3 py-2 text-sm text-accent"
            >
              <input
                type="radio"
                name="lead-mode"
                className={checkClass}
                checked={input.mode === m}
                onChange={() => set({ mode: m })}
              />
              {CALC_MODE_LABELS[m]}
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="lt-result-unit">
          Result unit
        </label>
        <select
          id="lt-result-unit"
          className={selectClass}
          value={input.resultUnit}
          onChange={(e) => set({ resultUnit: e.target.value as TimeUnit })}
        >
          {(Object.keys(TIME_UNIT_LABELS) as TimeUnit[]).map((u) => (
            <option key={u} value={u}>
              {TIME_UNIT_LABELS[u]}
            </option>
          ))}
        </select>
      </div>

      {input.mode === 'manufacturing' ? (
        <div className={`${sectionClass} space-y-3`}>
          <StageRow
            id="lt-pre"
            label="Pre-production time"
            stage={input.preProduction}
            error={errors.preProduction}
            onChange={(preProduction) => set({ preProduction })}
          />
          <StageRow
            id="lt-prod"
            label="Production time"
            stage={input.production}
            error={errors.production}
            onChange={(production) => set({ production })}
          />
          <StageRow
            id="lt-post"
            label="Post-production time"
            stage={input.postProduction}
            error={errors.postProduction}
            onChange={(postProduction) => set({ postProduction })}
          />
        </div>
      ) : null}

      {input.mode === 'order' ? (
        <div className={`${sectionClass} space-y-3`}>
          <div>
            <label className={labelClass} htmlFor="lt-order">
              Order placement date
            </label>
            <FieldShell error={errors.orderDate}>
              <input
                id="lt-order"
                type="date"
                className={inputClass}
                value={input.orderDate}
                onChange={(e) => set({ orderDate: e.target.value })}
              />
            </FieldShell>
            {errors.orderDate ? (
              <p className="mt-1 text-xs text-rose-600" role="alert">
                {errors.orderDate}
              </p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="lt-receipt">
              Order receipt date
            </label>
            <FieldShell error={errors.receiptDate}>
              <input
                id="lt-receipt"
                type="date"
                className={inputClass}
                value={input.receiptDate}
                onChange={(e) => set({ receiptDate: e.target.value })}
              />
            </FieldShell>
            {errors.receiptDate ? (
              <p className="mt-1 text-xs text-rose-600" role="alert">
                {errors.receiptDate}
              </p>
            ) : (
              <p className="mt-1 text-xs text-muted-foreground">
                Calendar span = receipt − order (start is day 0).
              </p>
            )}
          </div>
          <div>
            <label className={labelClass} htmlFor="lt-order-mode">
              Day counting
            </label>
            <select
              id="lt-order-mode"
              className={selectClass}
              value={input.orderDayMode}
              onChange={(e) =>
                set({ orderDayMode: e.target.value as DayMode })
              }
            >
              {(Object.keys(DAY_MODE_LABELS) as DayMode[]).map((d) => (
                <option key={d} value={d}>
                  {DAY_MODE_LABELS[d]}
                </option>
              ))}
            </select>
          </div>
        </div>
      ) : null}

      {input.mode === 'supply' ? (
        <div className={`${sectionClass} space-y-3`}>
          <p className="text-xs text-muted-foreground">
            Sequential estimate — stages are summed without overlap.
          </p>
          <StageRow
            id="lt-sup"
            label="Supplier processing"
            stage={input.supplier}
            error={errors.supplier}
            onChange={(supplier) => set({ supplier })}
          />
          <StageRow
            id="lt-proc"
            label="Procurement"
            stage={input.procurement}
            error={errors.procurement}
            onChange={(procurement) => set({ procurement })}
          />
          <StageRow
            id="lt-mfg"
            label="Manufacturing"
            stage={input.manufacturing}
            error={errors.manufacturing}
            onChange={(manufacturing) => set({ manufacturing })}
          />
          <StageRow
            id="lt-ship"
            label="Shipping / transportation"
            stage={input.shipping}
            error={errors.shipping}
            onChange={(shipping) => set({ shipping })}
          />
          <label className="flex items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              className={checkClass}
              checked={input.includeCustoms}
              onChange={(e) => set({ includeCustoms: e.target.checked })}
            />
            Include customs clearance
          </label>
          {input.includeCustoms ? (
            <StageRow
              id="lt-customs"
              label="Customs clearance"
              stage={input.customs}
              error={errors.customs}
              onChange={(customs) => set({ customs })}
            />
          ) : null}
          <label className="flex items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              className={checkClass}
              checked={input.includeReceiving}
              onChange={(e) => set({ includeReceiving: e.target.checked })}
            />
            Include receiving &amp; inspection
          </label>
          {input.includeReceiving ? (
            <StageRow
              id="lt-recv"
              label="Receiving & inspection"
              stage={input.receiving}
              error={errors.receiving}
              onChange={(receiving) => set({ receiving })}
            />
          ) : null}
        </div>
      ) : null}

      <div className={sectionClass}>
        <p className="mb-2 text-sm font-semibold text-accent">
          Working calendar
          <InfoTooltip content="Used for business-day order lead time, completion, and reverse start." />
        </p>
        <p className="mb-2 text-xs text-muted-foreground">Weekend days</p>
        <div className="mb-3 flex flex-wrap gap-2">
          {WEEKDAY_OPTS.map((w) => (
            <label
              key={w.v}
              className="inline-flex items-center gap-1 text-xs text-accent"
            >
              <input
                type="checkbox"
                className={checkClass}
                checked={input.weekendDays.includes(w.v)}
                onChange={() => toggleWeekend(w.v)}
              />
              {w.l}
            </label>
          ))}
        </div>
        <label className={labelClass} htmlFor="lt-holidays">
          Holidays (YYYY-MM-DD, comma-separated)
        </label>
        <textarea
          id="lt-holidays"
          className="min-h-[64px] w-full rounded-lg border border-border bg-white p-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring"
          value={input.holidaysCsv}
          onChange={(e) => set({ holidaysCsv: e.target.value })}
          placeholder="2026-12-25, 2027-01-01"
        />
      </div>

      <label className="flex items-center gap-2 text-sm text-accent">
        <input
          type="checkbox"
          className={checkClass}
          checked={input.showCompletion}
          onChange={(e) => set({ showCompletion: e.target.checked })}
        />
        Estimated completion date
      </label>
      {input.showCompletion ? (
        <div className={`${sectionClass} grid gap-3 sm:grid-cols-2`}>
          <div>
            <label className={labelClass} htmlFor="lt-start">
              Start date
            </label>
            <FieldShell error={errors.startDate}>
              <input
                id="lt-start"
                type="date"
                className={inputClass}
                value={input.startDate}
                onChange={(e) => set({ startDate: e.target.value })}
              />
            </FieldShell>
          </div>
          <div>
            <label className={labelClass} htmlFor="lt-c-lead">
              Lead time
            </label>
            <div className="flex gap-2">
              <FieldShell error={errors.completionLeadValue}>
                <input
                  id="lt-c-lead"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.completionLeadValue}
                  onChange={(e) =>
                    set({ completionLeadValue: e.target.value })
                  }
                />
              </FieldShell>
              <select
                className={`${selectClass} w-28 shrink-0`}
                value={input.completionLeadUnit}
                onChange={(e) =>
                  set({
                    completionLeadUnit: e.target.value as TimeUnit,
                  })
                }
              >
                {(Object.keys(TIME_UNIT_LABELS) as TimeUnit[]).map((u) => (
                  <option key={u} value={u}>
                    {u}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="sm:col-span-2">
            <label className={labelClass} htmlFor="lt-c-mode">
              Day mode
            </label>
            <select
              id="lt-c-mode"
              className={selectClass}
              value={input.completionDayMode}
              onChange={(e) =>
                set({ completionDayMode: e.target.value as DayMode })
              }
            >
              {(Object.keys(DAY_MODE_LABELS) as DayMode[]).map((d) => (
                <option key={d} value={d}>
                  {DAY_MODE_LABELS[d]}
                </option>
              ))}
            </select>
          </div>
        </div>
      ) : null}

      <label className="flex items-center gap-2 text-sm text-accent">
        <input
          type="checkbox"
          className={checkClass}
          checked={input.showReverse}
          onChange={(e) => set({ showReverse: e.target.checked })}
        />
        Required start date (reverse)
      </label>
      {input.showReverse ? (
        <div className={`${sectionClass} grid gap-3 sm:grid-cols-2`}>
          <div>
            <label className={labelClass} htmlFor="lt-target">
              Target completion date
            </label>
            <FieldShell error={errors.targetDate}>
              <input
                id="lt-target"
                type="date"
                className={inputClass}
                value={input.targetDate}
                onChange={(e) => set({ targetDate: e.target.value })}
              />
            </FieldShell>
          </div>
          <div>
            <label className={labelClass} htmlFor="lt-r-lead">
              Lead time
            </label>
            <div className="flex gap-2">
              <FieldShell error={errors.reverseLeadValue}>
                <input
                  id="lt-r-lead"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.reverseLeadValue}
                  onChange={(e) =>
                    set({ reverseLeadValue: e.target.value })
                  }
                />
              </FieldShell>
              <select
                className={`${selectClass} w-28 shrink-0`}
                value={input.reverseLeadUnit}
                onChange={(e) =>
                  set({ reverseLeadUnit: e.target.value as TimeUnit })
                }
              >
                {(Object.keys(TIME_UNIT_LABELS) as TimeUnit[]).map((u) => (
                  <option key={u} value={u}>
                    {u}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="sm:col-span-2">
            <select
              className={selectClass}
              value={input.reverseDayMode}
              onChange={(e) =>
                set({ reverseDayMode: e.target.value as DayMode })
              }
              aria-label="Reverse day mode"
            >
              {(Object.keys(DAY_MODE_LABELS) as DayMode[]).map((d) => (
                <option key={d} value={d}>
                  {DAY_MODE_LABELS[d]}
                </option>
              ))}
            </select>
          </div>
        </div>
      ) : null}

      <label className="flex items-center gap-2 text-sm text-accent">
        <input
          type="checkbox"
          className={checkClass}
          checked={input.showCompare}
          onChange={(e) => set({ showCompare: e.target.checked })}
        />
        Compare lead times
      </label>
      {input.showCompare ? (
        <div className={`${sectionClass} grid gap-3 sm:grid-cols-2`}>
          <div>
            <label className={labelClass}>Original lead time</label>
            <div className="flex gap-2">
              <FieldShell error={errors.originalLead}>
                <input
                  className={inputClass}
                  inputMode="decimal"
                  value={input.originalLead}
                  onChange={(e) => set({ originalLead: e.target.value })}
                />
              </FieldShell>
              <select
                className={`${selectClass} w-28 shrink-0`}
                value={input.originalUnit}
                onChange={(e) =>
                  set({ originalUnit: e.target.value as TimeUnit })
                }
              >
                {(Object.keys(TIME_UNIT_LABELS) as TimeUnit[]).map((u) => (
                  <option key={u} value={u}>
                    {u}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className={labelClass}>New lead time</label>
            <div className="flex gap-2">
              <FieldShell error={errors.newLead}>
                <input
                  className={inputClass}
                  inputMode="decimal"
                  value={input.newLead}
                  onChange={(e) => set({ newLead: e.target.value })}
                />
              </FieldShell>
              <select
                className={`${selectClass} w-28 shrink-0`}
                value={input.newUnit}
                onChange={(e) =>
                  set({ newUnit: e.target.value as TimeUnit })
                }
              >
                {(Object.keys(TIME_UNIT_LABELS) as TimeUnit[]).map((u) => (
                  <option key={u} value={u}>
                    {u}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      ) : null}

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </div>
  );
}
