'use client';

import type { ReactNode } from 'react';
import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import {
  CURRENCY_DENOMINATION_NOTE,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import {
  DURATION_UNIT_LABELS,
  EXPENSE_MODE_LABELS,
  MEETING_TYPE_LABELS,
  PREP_MODE_LABELS,
  RECURRENCE_LABELS,
  SALARY_MODE_LABELS,
  SALARY_PERIOD_LABELS,
  createAttendeeRow,
  createExpenseRow,
  type DurationUnit,
  type ExpenseMode,
  type MeetingCostFieldErrors,
  type MeetingCostInput,
  type MeetingType,
  type PrepMode,
  type RecurrenceMode,
  type SalaryMode,
  type SalaryPeriod,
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

interface Props {
  input: MeetingCostInput;
  errors: MeetingCostFieldErrors;
  onChange: (next: MeetingCostInput) => void;
}

export function MeetingCostForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<MeetingCostInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Estimate meeting cost from attendee compensation, duration, preparation,
        and expenses. Figures are opportunity-cost estimates, not cash invoices.
      </p>

      <div>
        <label className={labelClass} htmlFor="mc-currency">
          Currency
          <InfoTooltip content={CURRENCY_DENOMINATION_NOTE} />
        </label>
        <CurrencySelect
          id="mc-currency"
          value={input.currency}
          onChange={(currency: SupportedCurrency) => set({ currency })}
        />
        <p className="mt-1 text-xs text-muted-foreground">
          {CURRENCY_DENOMINATION_NOTE}
        </p>
      </div>

      <div>
        <p className={`${labelClass} mb-2`}>Calculate meeting cost for a</p>
        <div className="grid gap-2 sm:grid-cols-2">
          {(Object.keys(MEETING_TYPE_LABELS) as MeetingType[]).map((m) => (
            <label
              key={m}
              className="flex items-center gap-2 rounded-lg border border-border bg-white px-3 py-2 text-sm text-accent"
            >
              <input
                type="radio"
                name="mc-meeting-type"
                className={checkClass}
                checked={input.meetingType === m}
                onChange={() => set({ meetingType: m })}
              />
              {MEETING_TYPE_LABELS[m]}
            </label>
          ))}
        </div>
      </div>

      <div>
        <p className={`${labelClass} mb-2`}>Specify attendees&apos; salaries by</p>
        <div className="grid gap-2 sm:grid-cols-2">
          {(Object.keys(SALARY_MODE_LABELS) as SalaryMode[]).map((m) => (
            <label
              key={m}
              className="flex items-center gap-2 rounded-lg border border-border bg-white px-3 py-2 text-sm text-accent"
            >
              <input
                type="radio"
                name="mc-salary-mode"
                className={checkClass}
                checked={input.salaryMode === m}
                onChange={() => set({ salaryMode: m })}
              />
              {SALARY_MODE_LABELS[m]}
            </label>
          ))}
        </div>
      </div>

      {input.salaryMode === 'average' ? (
        <section className={sectionClass}>
          <h3 className="text-sm font-semibold text-accent">Average salary</h3>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="mc-avg-salary">
                Average salary
              </label>
              <div className="flex gap-2">
                <FieldShell error={errors.averageSalary}>
                  <input
                    id="mc-avg-salary"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.averageSalary}
                    onChange={(e) => set({ averageSalary: e.target.value })}
                  />
                </FieldShell>
                <select
                  className={`${selectClass} w-[7rem] shrink-0`}
                  value={input.averagePeriod}
                  onChange={(e) =>
                    set({ averagePeriod: e.target.value as SalaryPeriod })
                  }
                  aria-label="Salary period"
                >
                  {(Object.keys(SALARY_PERIOD_LABELS) as SalaryPeriod[]).map(
                    (p) => (
                      <option key={p} value={p}>
                        {SALARY_PERIOD_LABELS[p]}
                      </option>
                    )
                  )}
                </select>
              </div>
              {errors.averageSalary ? (
                <p className="mt-1 text-xs text-rose-600" role="alert">
                  {errors.averageSalary}
                </p>
              ) : null}
            </div>
            <div>
              <label className={labelClass} htmlFor="mc-attendees">
                Number of attendees
              </label>
              <FieldShell error={errors.attendeeCount}>
                <input
                  id="mc-attendees"
                  className={inputClass}
                  inputMode="numeric"
                  value={input.attendeeCount}
                  onChange={(e) => set({ attendeeCount: e.target.value })}
                />
              </FieldShell>
              {errors.attendeeCount ? (
                <p className="mt-1 text-xs text-rose-600" role="alert">
                  {errors.attendeeCount}
                </p>
              ) : null}
            </div>
          </div>
        </section>
      ) : (
        <section className={sectionClass}>
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-accent">
              Individual salaries
            </h3>
            <button
              type="button"
              className="rounded-lg border border-border bg-white px-2.5 py-1.5 text-xs font-medium text-accent hover:bg-muted/20"
              onClick={() =>
                set({ attendees: [...input.attendees, createAttendeeRow()] })
              }
            >
              Add attendee
            </button>
          </div>
          {errors.attendees ? (
            <p className="mt-2 text-xs text-rose-600" role="alert">
              {errors.attendees}
            </p>
          ) : null}
          <ul className="mt-3 space-y-3">
            {input.attendees.map((a, i) => (
              <li
                key={a.id}
                className="rounded-lg border border-border bg-white p-3"
              >
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-muted-foreground">
                    Attendee {i + 1}
                  </span>
                  <button
                    type="button"
                    className="text-xs text-rose-600 hover:underline"
                    onClick={() =>
                      set({
                        attendees: input.attendees.filter((x) => x.id !== a.id),
                      })
                    }
                    disabled={input.attendees.length <= 1}
                  >
                    Remove
                  </button>
                </div>
                <div className="grid gap-2 sm:grid-cols-[1fr_1fr_7rem]">
                  <div>
                    <label className={labelClass} htmlFor={`mc-lab-${a.id}`}>
                      Label (optional)
                    </label>
                    <FieldShell>
                      <input
                        id={`mc-lab-${a.id}`}
                        className={inputClass}
                        value={a.label}
                        onChange={(e) =>
                          set({
                            attendees: input.attendees.map((x) =>
                              x.id === a.id
                                ? { ...x, label: e.target.value }
                                : x
                            ),
                          })
                        }
                      />
                    </FieldShell>
                  </div>
                  <div>
                    <label className={labelClass} htmlFor={`mc-sal-${a.id}`}>
                      Compensation
                    </label>
                    <FieldShell error={errors[`attendee-${a.id}`]}>
                      <input
                        id={`mc-sal-${a.id}`}
                        className={inputClass}
                        inputMode="decimal"
                        value={a.salary}
                        onChange={(e) =>
                          set({
                            attendees: input.attendees.map((x) =>
                              x.id === a.id
                                ? { ...x, salary: e.target.value }
                                : x
                            ),
                          })
                        }
                      />
                    </FieldShell>
                    {errors[`attendee-${a.id}`] ? (
                      <p className="mt-1 text-xs text-rose-600" role="alert">
                        {errors[`attendee-${a.id}`]}
                      </p>
                    ) : null}
                  </div>
                  <div>
                    <label className={labelClass} htmlFor={`mc-per-${a.id}`}>
                      Period
                    </label>
                    <select
                      id={`mc-per-${a.id}`}
                      className={selectClass}
                      value={a.period}
                      onChange={(e) =>
                        set({
                          attendees: input.attendees.map((x) =>
                            x.id === a.id
                              ? {
                                  ...x,
                                  period: e.target.value as SalaryPeriod,
                                }
                              : x
                          ),
                        })
                      }
                    >
                      {(Object.keys(SALARY_PERIOD_LABELS) as SalaryPeriod[]).map(
                        (p) => (
                          <option key={p} value={p}>
                            {SALARY_PERIOD_LABELS[p]}
                          </option>
                        )
                      )}
                    </select>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">Meeting duration</h3>
        <div className="mt-3 flex gap-2">
          <FieldShell error={errors.durationValue}>
            <input
              id="mc-duration"
              className={inputClass}
              inputMode="decimal"
              value={input.durationValue}
              onChange={(e) => set({ durationValue: e.target.value })}
              aria-label="Meeting duration"
            />
          </FieldShell>
          <select
            className={`${selectClass} w-[7.5rem] shrink-0`}
            value={input.durationUnit}
            onChange={(e) =>
              set({ durationUnit: e.target.value as DurationUnit })
            }
            aria-label="Duration unit"
          >
            {(Object.keys(DURATION_UNIT_LABELS) as DurationUnit[]).map((u) => (
              <option key={u} value={u}>
                {DURATION_UNIT_LABELS[u]}
              </option>
            ))}
          </select>
        </div>
        {errors.durationValue ? (
          <p className="mt-1 text-xs text-rose-600" role="alert">
            {errors.durationValue}
          </p>
        ) : null}
      </section>

      <section className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          Working-time assumptions
        </h3>
        <p className="mt-1 text-xs text-muted-foreground">
          Used to convert daily/weekly/monthly/annual pay into an hourly rate
          (default 8×5×52 = 2,080 hours/year).
        </p>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          <div>
            <label className={labelClass} htmlFor="mc-hpd">
              Hours / day
            </label>
            <FieldShell error={errors.hoursPerDay}>
              <input
                id="mc-hpd"
                className={inputClass}
                inputMode="decimal"
                value={input.hoursPerDay}
                onChange={(e) => set({ hoursPerDay: e.target.value })}
              />
            </FieldShell>
            {errors.hoursPerDay ? (
              <p className="mt-1 text-xs text-rose-600">{errors.hoursPerDay}</p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="mc-dpw">
              Days / week
            </label>
            <FieldShell error={errors.daysPerWeek}>
              <input
                id="mc-dpw"
                className={inputClass}
                inputMode="decimal"
                value={input.daysPerWeek}
                onChange={(e) => set({ daysPerWeek: e.target.value })}
              />
            </FieldShell>
            {errors.daysPerWeek ? (
              <p className="mt-1 text-xs text-rose-600">{errors.daysPerWeek}</p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="mc-wpy">
              Weeks / year
            </label>
            <FieldShell error={errors.weeksPerYear}>
              <input
                id="mc-wpy"
                className={inputClass}
                inputMode="decimal"
                value={input.weeksPerYear}
                onChange={(e) => set({ weeksPerYear: e.target.value })}
              />
            </FieldShell>
            {errors.weeksPerYear ? (
              <p className="mt-1 text-xs text-rose-600">{errors.weeksPerYear}</p>
            ) : null}
          </div>
        </div>
      </section>

      <section className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          Preparation / setup
        </h3>
        <div className="mt-3 space-y-3">
          <div>
            <p className={`${labelClass} mb-2`}>Who prepares?</p>
            <div className="grid gap-2">
              {(Object.keys(PREP_MODE_LABELS) as PrepMode[]).map((m) => (
                <label
                  key={m}
                  className="flex items-center gap-2 rounded-lg border border-border bg-white px-3 py-2 text-sm text-accent"
                >
                  <input
                    type="radio"
                    name="mc-prep-mode"
                    className={checkClass}
                    checked={input.prepMode === m}
                    onChange={() => set({ prepMode: m })}
                  />
                  {PREP_MODE_LABELS[m]}
                </label>
              ))}
            </div>
          </div>
          <div className="flex gap-2">
            <FieldShell error={errors.prepValue}>
              <input
                id="mc-prep"
                className={inputClass}
                inputMode="decimal"
                value={input.prepValue}
                onChange={(e) => set({ prepValue: e.target.value })}
                aria-label="Preparation time"
              />
            </FieldShell>
            <select
              className={`${selectClass} w-[7.5rem] shrink-0`}
              value={input.prepUnit}
              onChange={(e) =>
                set({ prepUnit: e.target.value as DurationUnit })
              }
              aria-label="Prep unit"
            >
              {(Object.keys(DURATION_UNIT_LABELS) as DurationUnit[]).map(
                (u) => (
                  <option key={u} value={u}>
                    {DURATION_UNIT_LABELS[u]}
                  </option>
                )
              )}
            </select>
          </div>
          {errors.prepValue ? (
            <p className="text-xs text-rose-600" role="alert">
              {errors.prepValue}
            </p>
          ) : null}
          {input.prepMode === 'organizer' ? (
            <div>
              <label className={labelClass} htmlFor="mc-org-sal">
                Organizer compensation
              </label>
              <div className="flex gap-2">
                <FieldShell error={errors.organizerSalary}>
                  <input
                    id="mc-org-sal"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.organizerSalary}
                    onChange={(e) => set({ organizerSalary: e.target.value })}
                  />
                </FieldShell>
                <select
                  className={`${selectClass} w-[7rem] shrink-0`}
                  value={input.organizerPeriod}
                  onChange={(e) =>
                    set({
                      organizerPeriod: e.target.value as SalaryPeriod,
                    })
                  }
                  aria-label="Organizer period"
                >
                  {(Object.keys(SALARY_PERIOD_LABELS) as SalaryPeriod[]).map(
                    (p) => (
                      <option key={p} value={p}>
                        {SALARY_PERIOD_LABELS[p]}
                      </option>
                    )
                  )}
                </select>
              </div>
              {errors.organizerSalary ? (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.organizerSalary}
                </p>
              ) : null}
            </div>
          ) : null}
          {input.prepMode === 'custom' ? (
            <div>
              <label className={labelClass} htmlFor="mc-prep-n">
                Number of preparers
              </label>
              <FieldShell error={errors.customPrepCount}>
                <input
                  id="mc-prep-n"
                  className={inputClass}
                  inputMode="numeric"
                  value={input.customPrepCount}
                  onChange={(e) => set({ customPrepCount: e.target.value })}
                />
              </FieldShell>
              {errors.customPrepCount ? (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.customPrepCount}
                </p>
              ) : null}
            </div>
          ) : null}
        </div>
      </section>

      <section className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          Additional meeting expenses
        </h3>
        <div className="mt-3 space-y-3">
          <div className="grid gap-2 sm:grid-cols-2">
            {(Object.keys(EXPENSE_MODE_LABELS) as ExpenseMode[]).map((m) => (
              <label
                key={m}
                className="flex items-center gap-2 rounded-lg border border-border bg-white px-3 py-2 text-sm text-accent"
              >
                <input
                  type="radio"
                  name="mc-expense-mode"
                  className={checkClass}
                  checked={input.expenseMode === m}
                  onChange={() => set({ expenseMode: m })}
                />
                {EXPENSE_MODE_LABELS[m]}
              </label>
            ))}
          </div>
          {input.expenseMode === 'total' ? (
            <div>
              <label className={labelClass} htmlFor="mc-supp">
                Supplementary cost per meeting
              </label>
              <FieldShell error={errors.supplementaryTotal}>
                <input
                  id="mc-supp"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.supplementaryTotal}
                  onChange={(e) => set({ supplementaryTotal: e.target.value })}
                />
              </FieldShell>
              {errors.supplementaryTotal ? (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.supplementaryTotal}
                </p>
              ) : null}
            </div>
          ) : (
            <div className="space-y-2">
              <div className="flex justify-end">
                <button
                  type="button"
                  className="rounded-lg border border-border bg-white px-2.5 py-1.5 text-xs font-medium text-accent"
                  onClick={() =>
                    set({
                      expenses: [
                        ...input.expenses,
                        createExpenseRow('Other expenses', '0'),
                      ],
                    })
                  }
                >
                  Add expense
                </button>
              </div>
              {input.expenses.map((e) => (
                <div key={e.id} className="flex gap-2">
                  <FieldShell>
                    <input
                      className={inputClass}
                      value={e.label}
                      onChange={(ev) =>
                        set({
                          expenses: input.expenses.map((x) =>
                            x.id === e.id
                              ? { ...x, label: ev.target.value }
                              : x
                          ),
                        })
                      }
                      aria-label="Expense label"
                    />
                  </FieldShell>
                  <FieldShell error={errors[`expense-${e.id}`]}>
                    <input
                      className={inputClass}
                      inputMode="decimal"
                      value={e.amount}
                      onChange={(ev) =>
                        set({
                          expenses: input.expenses.map((x) =>
                            x.id === e.id
                              ? { ...x, amount: ev.target.value }
                              : x
                          ),
                        })
                      }
                      aria-label={`${e.label} amount`}
                    />
                  </FieldShell>
                  <button
                    type="button"
                    className="shrink-0 px-2 text-xs text-rose-600"
                    onClick={() =>
                      set({
                        expenses: input.expenses.filter((x) => x.id !== e.id),
                      })
                    }
                    aria-label={`Remove ${e.label}`}
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {input.meetingType === 'recurring' ? (
        <section className={sectionClass}>
          <h3 className="text-sm font-semibold text-accent">Recurrence</h3>
          <p className="mt-1 text-xs text-muted-foreground">
            Monthly figures use annualized ÷12 (not weeks×4). Weekly annual =
            meetings/week × weeks/year.
          </p>
          <div className="mt-3 space-y-3">
            <div>
              <label className={labelClass} htmlFor="mc-rec">
                Frequency mode
              </label>
              <select
                id="mc-rec"
                className={selectClass}
                value={input.recurrenceMode}
                onChange={(e) =>
                  set({
                    recurrenceMode: e.target.value as RecurrenceMode,
                  })
                }
              >
                {(Object.keys(RECURRENCE_LABELS) as RecurrenceMode[]).map(
                  (r) => (
                    <option key={r} value={r}>
                      {RECURRENCE_LABELS[r]}
                    </option>
                  )
                )}
              </select>
            </div>
            {input.recurrenceMode === 'weekly' ? (
              <div>
                <label className={labelClass} htmlFor="mc-mpw">
                  Meetings per week
                </label>
                <FieldShell error={errors.meetingsPerWeek}>
                  <input
                    id="mc-mpw"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.meetingsPerWeek}
                    onChange={(e) => set({ meetingsPerWeek: e.target.value })}
                  />
                </FieldShell>
                {errors.meetingsPerWeek ? (
                  <p className="mt-1 text-xs text-rose-600">
                    {errors.meetingsPerWeek}
                  </p>
                ) : null}
              </div>
            ) : null}
            {input.recurrenceMode === 'monthly' ||
            input.recurrenceMode === 'yearly' ? (
              <div>
                <label className={labelClass} htmlFor="mc-mpy">
                  Meetings per year
                </label>
                <FieldShell error={errors.meetingsPerYear}>
                  <input
                    id="mc-mpy"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.meetingsPerYear}
                    onChange={(e) => set({ meetingsPerYear: e.target.value })}
                  />
                </FieldShell>
                {errors.meetingsPerYear ? (
                  <p className="mt-1 text-xs text-rose-600">
                    {errors.meetingsPerYear}
                  </p>
                ) : null}
              </div>
            ) : null}
            {input.recurrenceMode === 'custom' ? (
              <div>
                <label className={labelClass} htmlFor="mc-custom-n">
                  Number of meetings
                </label>
                <FieldShell error={errors.customMeetingCount}>
                  <input
                    id="mc-custom-n"
                    className={inputClass}
                    inputMode="numeric"
                    value={input.customMeetingCount}
                    onChange={(e) =>
                      set({ customMeetingCount: e.target.value })
                    }
                  />
                </FieldShell>
                {errors.customMeetingCount ? (
                  <p className="mt-1 text-xs text-rose-600">
                    {errors.customMeetingCount}
                  </p>
                ) : null}
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      <section className={sectionClass}>
        <label className="flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            className={checkClass}
            checked={input.showCompare}
            onChange={(e) => set({ showCompare: e.target.checked })}
          />
          Compare meeting scenarios
        </label>
        {input.showCompare ? (
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="mc-cmp-o">
                Original cost
              </label>
              <FieldShell error={errors.compareOriginal}>
                <input
                  id="mc-cmp-o"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.compareOriginal}
                  onChange={(e) => set({ compareOriginal: e.target.value })}
                />
              </FieldShell>
            </div>
            <div>
              <label className={labelClass} htmlFor="mc-cmp-n">
                Revised cost
              </label>
              <FieldShell error={errors.compareNew}>
                <input
                  id="mc-cmp-n"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.compareNew}
                  onChange={(e) => set({ compareNew: e.target.value })}
                />
              </FieldShell>
            </div>
          </div>
        ) : null}
      </section>

      <section className={sectionClass}>
        <label className="flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            className={checkClass}
            checked={input.showEfficiency}
            onChange={(e) => set({ showEfficiency: e.target.checked })}
          />
          Meeting efficiency analysis
        </label>
        {input.showEfficiency ? (
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="mc-plan-d">
                Planned duration (min)
              </label>
              <FieldShell error={errors.plannedDurationMin}>
                <input
                  id="mc-plan-d"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.plannedDurationMin}
                  onChange={(e) => set({ plannedDurationMin: e.target.value })}
                />
              </FieldShell>
            </div>
            <div>
              <label className={labelClass} htmlFor="mc-act-d">
                Actual duration (min)
              </label>
              <FieldShell error={errors.actualDurationMin}>
                <input
                  id="mc-act-d"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.actualDurationMin}
                  onChange={(e) => set({ actualDurationMin: e.target.value })}
                />
              </FieldShell>
            </div>
            <div>
              <label className={labelClass} htmlFor="mc-plan-a">
                Planned attendees
              </label>
              <FieldShell error={errors.plannedAttendees}>
                <input
                  id="mc-plan-a"
                  className={inputClass}
                  inputMode="numeric"
                  value={input.plannedAttendees}
                  onChange={(e) => set({ plannedAttendees: e.target.value })}
                />
              </FieldShell>
            </div>
            <div>
              <label className={labelClass} htmlFor="mc-act-a">
                Actual attendees
              </label>
              <FieldShell error={errors.actualAttendees}>
                <input
                  id="mc-act-a"
                  className={inputClass}
                  inputMode="numeric"
                  value={input.actualAttendees}
                  onChange={(e) => set({ actualAttendees: e.target.value })}
                />
              </FieldShell>
            </div>
            <div className="sm:col-span-2">
              <label className={labelClass} htmlFor="mc-eff-h">
                Average hourly rate
              </label>
              <FieldShell error={errors.efficiencyHourly}>
                <input
                  id="mc-eff-h"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.efficiencyHourly}
                  onChange={(e) => set({ efficiencyHourly: e.target.value })}
                />
              </FieldShell>
            </div>
          </div>
        ) : null}
      </section>
    </div>
  );
}
