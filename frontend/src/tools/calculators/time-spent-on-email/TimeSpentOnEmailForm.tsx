'use client';

import type { ReactNode } from 'react';
import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import type { SupportedCurrency } from '@/tools/shared/currency';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import {
  MONEY_CURRENCIES,
  SAVINGS_MODE_LABELS,
  TIME_UNIT_LABELS,
  type SavingsMode,
  type TimeSpentOnEmailFieldErrors,
  type TimeSpentOnEmailInput,
  type TimeUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';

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

function Accordion({
  title,
  open,
  onToggle,
  children,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <div className={sectionClass}>
      <button
        type="button"
        className="flex w-full items-center justify-between text-sm font-semibold text-accent"
        onClick={onToggle}
        aria-expanded={open}
      >
        {title}
        <span aria-hidden>{open ? '−' : '+'}</span>
      </button>
      {open ? <div className="mt-3 space-y-3">{children}</div> : null}
    </div>
  );
}

interface Props {
  input: TimeSpentOnEmailInput;
  errors: TimeSpentOnEmailFieldErrors;
  onChange: (next: TimeSpentOnEmailInput) => void;
}

export function TimeSpentOnEmailForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<TimeSpentOnEmailInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Email activity</p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <NumField
            label="Emails received per day"
            tip="Receiving ≠ reading. Use percent read below."
            value={input.emailsReceived}
            error={errors.emailsReceived}
            onChange={(v) => set({ emailsReceived: v })}
            suffix="emails/day"
          />
          <NumField
            label="% of received emails read"
            value={input.percentRead}
            error={errors.percentRead}
            onChange={(v) => set({ percentRead: v })}
            suffix="%"
          />
          <NumField
            label="Inbox checks per day"
            tip="How often you open the inbox — not emails read."
            value={input.checksPerDay}
            error={errors.checksPerDay}
            onChange={(v) => set({ checksPerDay: v })}
            suffix="checks/day"
          />
          <TimeField
            label="Avg reading time per email"
            value={input.readTime}
            unit={input.readUnit}
            error={errors.readTime}
            onChangeValue={(v) => set({ readTime: v })}
            onChangeUnit={(u) => set({ readUnit: u })}
          />
          <NumField
            label="Replies written per day"
            value={input.repliesPerDay}
            error={errors.repliesPerDay}
            onChange={(v) => set({ repliesPerDay: v })}
          />
          <TimeField
            label="Avg reply writing time"
            value={input.replyTime}
            unit={input.replyUnit}
            error={errors.replyTime}
            onChangeValue={(v) => set({ replyTime: v })}
            onChangeUnit={(u) => set({ replyUnit: u })}
          />
          <NumField
            label="New emails composed per day"
            value={input.newEmailsPerDay}
            error={errors.newEmailsPerDay}
            onChange={(v) => set({ newEmailsPerDay: v })}
          />
          <TimeField
            label="Avg new-email writing time"
            value={input.newEmailTime}
            unit={input.newEmailUnit}
            error={errors.newEmailTime}
            onChangeValue={(v) => set({ newEmailTime: v })}
            onChangeUnit={(u) => set({ newEmailUnit: u })}
          />
          <TimeField
            label="Additional time per inbox check"
            tip="Overhead only — opening inbox/scanning. Do not double-count reading or writing."
            value={input.checkOverhead}
            unit={input.checkOverheadUnit}
            error={errors.checkOverhead}
            onChangeValue={(v) => set({ checkOverhead: v })}
            onChangeUnit={(u) => set({ checkOverheadUnit: u })}
          />
        </div>
      </div>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Work schedule</p>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          <NumField
            label="Working days / week"
            value={input.workDaysPerWeek}
            error={errors.workDaysPerWeek}
            onChange={(v) => set({ workDaysPerWeek: v })}
          />
          <NumField
            label="Working weeks / year"
            value={input.workWeeksPerYear}
            error={errors.workWeeksPerYear}
            onChange={(v) => set({ workWeeksPerYear: v })}
          />
          <NumField
            label="Work hours / day"
            value={input.workHoursPerDay}
            error={errors.workHoursPerDay}
            onChange={(v) => set({ workHoursPerDay: v })}
          />
        </div>
        <button
          type="button"
          className="mt-3 text-xs font-semibold text-accent underline"
          onClick={() =>
            set({ showAdvancedSchedule: !input.showAdvancedSchedule })
          }
        >
          {input.showAdvancedSchedule ? 'Hide' : 'Show'} career / lifetime ages
        </button>
        {input.showAdvancedSchedule ? (
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <NumField
              label="Current age (optional)"
              value={input.currentAge}
              error={errors.currentAge}
              onChange={(v) => set({ currentAge: v })}
            />
            <NumField
              label="Retirement age (optional)"
              value={input.retirementAge}
              error={errors.retirementAge}
              onChange={(v) => set({ retirementAge: v })}
            />
            <NumField
              label="Age email use started (optional)"
              value={input.emailStartAge}
              error={errors.emailStartAge}
              onChange={(v) => set({ emailStartAge: v })}
            />
            <NumField
              label="Life expectancy (optional)"
              tip="Enter explicitly — we do not infer from sex/country."
              value={input.lifeExpectancy}
              error={errors.lifeExpectancy}
              onChange={(v) => set({ lifeExpectancy: v })}
            />
          </div>
        ) : null}
      </div>

      <Accordion
        title="How much time could you save?"
        open={input.showSavings}
        onToggle={() => set({ showSavings: !input.showSavings })}
      >
        <div>
          <p className={labelClass}>Reduce email time by</p>
          <select
            className={`${selectClass} w-full`}
            value={input.savingsMode}
            onChange={(e) =>
              set({ savingsMode: e.target.value as SavingsMode })
            }
          >
            {(Object.keys(SAVINGS_MODE_LABELS) as SavingsMode[]).map((m) => (
              <option key={m} value={m}>
                {SAVINGS_MODE_LABELS[m]}
              </option>
            ))}
          </select>
        </div>
        <NumField
          label="Savings value"
          value={input.savingsValue}
          error={errors.savingsValue}
          onChange={(v) => set({ savingsValue: v })}
        />
      </Accordion>

      <Accordion
        title="Monetary value of time (No FX)"
        open={input.showMoney}
        onToggle={() => set({ showMoney: !input.showMoney })}
      >
        <div>
          <p className={labelClass}>Currency</p>
          <CurrencySelect
            value={input.currency}
            onChange={(c: SupportedCurrency) => set({ currency: c })}
            allowedCodes={[...MONEY_CURRENCIES]}
          />
          <p className="mt-1 text-[11px] text-muted-foreground">
            Denomination only — not exchange-rate conversion.
          </p>
        </div>
        <NumField
          label="Hourly value of time"
          value={input.hourlyRate}
          error={errors.hourlyRate}
          onChange={(v) => set({ hourlyRate: v })}
        />
      </Accordion>

      <Accordion
        title="Alternative activity comparisons"
        open={input.showComparisons}
        onToggle={() => set({ showComparisons: !input.showComparisons })}
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <NumField
            label="Reading speed (pages/hour)"
            value={input.pagesPerHour}
            error={errors.pagesPerHour}
            onChange={(v) => set({ pagesPerHour: v })}
          />
          <NumField
            label="Avg book length (pages)"
            value={input.bookPages}
            error={errors.bookPages}
            onChange={(v) => set({ bookPages: v })}
          />
          <NumField
            label="Exercise session (minutes)"
            value={input.exerciseMinutes}
            error={errors.exerciseMinutes}
            onChange={(v) => set({ exerciseMinutes: v })}
          />
          <NumField
            label="Course length (hours)"
            value={input.courseHours}
            error={errors.courseHours}
            onChange={(v) => set({ courseHours: v })}
          />
          <NumField
            label="Movie/episode (minutes)"
            value={input.movieMinutes}
            error={errors.movieMinutes}
            onChange={(v) => set({ movieMinutes: v })}
          />
        </div>
      </Accordion>

      <Accordion
        title="Efficiency scenarios"
        open={input.showScenarios}
        onToggle={() => set({ showScenarios: !input.showScenarios })}
      >
        <label className="flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            checked={input.scenarioFewerChecks}
            onChange={(e) => set({ scenarioFewerChecks: e.target.checked })}
          />
          Reduce checks to 5/day
        </label>
        <label className="flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            checked={input.scenarioFasterRead}
            onChange={(e) => set({ scenarioFasterRead: e.target.checked })}
          />
          Read 20% faster
        </label>
        <label className="flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            checked={input.scenarioFewerEmails}
            onChange={(e) => set({ scenarioFewerEmails: e.target.checked })}
          />
          Fewer emails read/replied
        </label>
        {input.scenarioFewerEmails ? (
          <NumField
            label="Fewer emails %"
            value={input.fewerEmailsPercent}
            error={errors.fewerEmailsPercent}
            onChange={(v) => set({ fewerEmailsPercent: v })}
          />
        ) : null}
        <label className="flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            checked={input.scenarioTemplates}
            onChange={(e) => set({ scenarioTemplates: e.target.checked })}
          />
          Templates cut writing time
        </label>
        {input.scenarioTemplates ? (
          <NumField
            label="Writing-time reduction %"
            value={input.templateWriteReducePercent}
            error={errors.templateWriteReducePercent}
            onChange={(v) => set({ templateWriteReducePercent: v })}
          />
        ) : null}
      </Accordion>

      {errors.form ? (
        <p className="text-sm text-rose-600">{errors.form}</p>
      ) : null}
    </div>
  );
}

function NumField({
  label,
  value,
  error,
  onChange,
  tip,
  suffix,
}: {
  label: string;
  value: string;
  error?: string;
  onChange: (v: string) => void;
  tip?: string;
  suffix?: string;
}) {
  return (
    <div>
      <label className={labelClass}>
        {label}
        {tip ? <InfoTooltip text={tip} /> : null}
      </label>
      <FieldShell error={error}>
        <input
          type="text"
          inputMode="decimal"
          className={inputClass}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        {suffix ? (
          <span className="pr-3 text-[10px] text-muted-foreground whitespace-nowrap">
            {suffix}
          </span>
        ) : null}
      </FieldShell>
      {error ? <p className="mt-1 text-xs text-rose-600">{error}</p> : null}
    </div>
  );
}

function TimeField({
  label,
  value,
  unit,
  error,
  onChangeValue,
  onChangeUnit,
  tip,
}: {
  label: string;
  value: string;
  unit: TimeUnit;
  error?: string;
  onChangeValue: (v: string) => void;
  onChangeUnit: (u: TimeUnit) => void;
  tip?: string;
}) {
  return (
    <div>
      <label className={labelClass}>
        {label}
        {tip ? <InfoTooltip text={tip} /> : null}
      </label>
      <div className="flex gap-2">
        <FieldShell error={error}>
          <input
            type="text"
            inputMode="decimal"
            className={inputClass}
            value={value}
            onChange={(e) => onChangeValue(e.target.value)}
          />
        </FieldShell>
        <select
          className={selectClass}
          value={unit}
          onChange={(e) => onChangeUnit(e.target.value as TimeUnit)}
          aria-label={`${label} unit`}
        >
          {(Object.keys(TIME_UNIT_LABELS) as TimeUnit[]).map((u) => (
            <option key={u} value={u}>
              {TIME_UNIT_LABELS[u]}
            </option>
          ))}
        </select>
      </div>
      {error ? <p className="mt-1 text-xs text-rose-600">{error}</p> : null}
    </div>
  );
}
