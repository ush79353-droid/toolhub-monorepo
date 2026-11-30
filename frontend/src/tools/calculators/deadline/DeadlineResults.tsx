'use client';

import {
  addMonthsToIsoDate,
  formatDateShort,
  isNonWorkingDay,
  weekdayUtc,
} from './calculation';
import type {
  DeadlineInput,
  DeadlineResult,
  Weekday,
} from './types';
import { WEEKDAY_LABELS } from './types';

interface Props {
  input: DeadlineInput;
  result: DeadlineResult | null;
  onChange: (next: DeadlineInput) => void;
}

function statusStyles(status: DeadlineResult['status']): string {
  if (status === 'today') return 'bg-amber-100 text-amber-900 border-amber-300';
  if (status === 'passed') return 'bg-rose-100 text-rose-900 border-rose-300';
  return 'bg-emerald-100 text-emerald-900 border-emerald-300';
}

function monthLabel(ym: string): string {
  const [y, m] = ym.split('-').map(Number);
  const d = new Date(Date.UTC(y, m - 1, 1));
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(d);
}

function daysInMonth(ym: string): number {
  const [y, m] = ym.split('-').map(Number);
  return new Date(Date.UTC(y, m, 0)).getUTCDate();
}

function buildMonthCells(ym: string): (string | null)[] {
  const [y, m] = ym.split('-').map(Number);
  const first = `${ym}-01`;
  const startDow = weekdayUtc(first); // 0=Sun
  const dim = daysInMonth(ym);
  const cells: (string | null)[] = [];
  for (let i = 0; i < startDow; i += 1) cells.push(null);
  for (let d = 1; d <= dim; d += 1) {
    cells.push(
      `${String(y).padStart(4, '0')}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`
    );
  }
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}

export function DeadlineResults({ input, result, onChange }: Props) {
  if (!result) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground">
        Enter valid dates to see the deadline result.
      </div>
    );
  }

  const weekends = new Set(input.weekendDays);
  const holidays = new Set(input.customHolidays);
  const counted = new Set(
    result.breakdown.filter((b) => b.kind === 'counted').map((b) => b.iso)
  );

  const shiftMonth = (delta: number) => {
    const anchor = `${input.calendarMonth}-01`;
    const next = addMonthsToIsoDate(anchor, delta).slice(0, 7);
    onChange({ ...input, calendarMonth: next });
  };

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-border bg-gradient-to-br from-muted/40 to-white px-4 py-4 sm:px-5">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {result.calcMode === 'findStart'
            ? 'Required start date'
            : result.calcMode === 'daysBetween'
              ? 'End date'
              : 'Deadline'}
        </p>
        <p className="mt-1 text-xl font-bold text-accent sm:text-2xl">
          {result.resultDateDisplay}
        </p>
        {result.adjusted ? (
          <p className="mt-1 text-xs text-muted-foreground">
            Unadjusted: {result.unadjustedDateDisplay} → adjusted (
            {result.adjustment})
          </p>
        ) : null}
        <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
          {result.conventionNote}
        </p>
      </div>

      {result.calcMode === 'daysBetween' ? (
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          <Metric label="Calendar days" value={String(result.calendarDays)} />
          <Metric label="Business days" value={String(result.businessDays)} />
          <Metric label="Whole weeks" value={String(result.weeksWhole)} />
          <Metric
            label="Remainder days"
            value={String(result.weeksRemainderDays)}
          />
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          <Metric
            label="Span (calendar)"
            value={`${result.calendarDays ?? '—'} d`}
          />
          <Metric
            label="Countdown"
            value={
              result.countdownDays == null
                ? '—'
                : result.countdownDays === 0
                  ? 'Today'
                  : result.countdownDays > 0
                    ? `${result.countdownDays} d left`
                    : `${Math.abs(result.countdownDays)} d ago`
            }
          />
          <Metric
            label="Weeks left"
            value={
              result.countdownWeeks == null
                ? '—'
                : String(result.countdownWeeks)
            }
          />
        </div>
      )}

      {result.status ? (
        <div
          className={`rounded-lg border px-3 py-2 text-sm font-semibold ${statusStyles(result.status)}`}
          role="status"
        >
          Status: {result.status}
          {result.warnWithin1
            ? ' — within 1 day'
            : result.warnWithin7
              ? ' — within 7 days'
              : result.warnWithin30
                ? ' — within 30 days'
                : ''}
        </div>
      ) : null}

      <div className="rounded-xl border border-border bg-white px-3 py-3">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            className="rounded-lg border border-border px-2.5 py-1.5 text-xs font-semibold text-accent"
            onClick={() =>
              onChange({ ...input, showCalendar: !input.showCalendar })
            }
          >
            {input.showCalendar ? 'Hide calendar' : 'Show calendar'}
          </button>
          {input.showCalendar ? (
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous month"
                className="rounded-lg border border-border px-2 py-1 text-sm text-accent"
                onClick={() => shiftMonth(-1)}
              >
                ‹
              </button>
              <span className="min-w-[9rem] text-center text-sm font-semibold text-accent">
                {monthLabel(input.calendarMonth)}
              </span>
              <button
                type="button"
                aria-label="Next month"
                className="rounded-lg border border-border px-2 py-1 text-sm text-accent"
                onClick={() => shiftMonth(1)}
              >
                ›
              </button>
            </div>
          ) : null}
        </div>

        {input.showCalendar ? (
          <>
            <div className="mt-3 grid grid-cols-7 gap-1 text-center text-[10px] font-semibold uppercase text-muted-foreground">
              {([0, 1, 2, 3, 4, 5, 6] as Weekday[]).map((d) => (
                <div key={d}>{WEEKDAY_LABELS[d]}</div>
              ))}
            </div>
            <div className="mt-1 grid grid-cols-7 gap-1">
              {buildMonthCells(input.calendarMonth).map((iso, idx) => {
                if (!iso) {
                  return <div key={`e-${idx}`} className="h-9" />;
                }
                const isStart = iso === result.startDateIso;
                const isResult = iso === result.resultDateIso;
                const isUnadj =
                  result.adjusted && iso === result.unadjustedDateIso;
                const isHoliday = holidays.has(iso);
                const isWeekend = weekends.has(weekdayUtc(iso));
                const isCounted = counted.has(iso);
                let cls =
                  'h-9 rounded-md border text-xs tabular-nums flex items-center justify-center ';
                if (isResult) {
                  cls += 'border-accent bg-accent text-white font-bold';
                } else if (isStart) {
                  cls += 'border-sky-500 bg-sky-100 text-sky-900 font-semibold';
                } else if (isUnadj) {
                  cls +=
                    'border-violet-400 bg-violet-50 text-violet-900 font-semibold';
                } else if (isHoliday) {
                  cls += 'border-amber-300 bg-amber-50 text-amber-900';
                } else if (isCounted) {
                  cls += 'border-emerald-300 bg-emerald-50 text-emerald-900';
                } else if (isWeekend || isNonWorkingDay(iso, weekends, holidays)) {
                  cls += 'border-transparent bg-muted/40 text-muted-foreground';
                } else {
                  cls += 'border-transparent text-accent';
                }
                return (
                  <div
                    key={iso}
                    className={cls}
                    title={formatDateShort(iso)}
                  >
                    {Number(iso.slice(8, 10))}
                  </div>
                );
              })}
            </div>
            <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-muted-foreground">
              <li>
                <span className="mr-1 inline-block h-2.5 w-2.5 rounded-sm bg-sky-400" />
                Start
              </li>
              <li>
                <span className="mr-1 inline-block h-2.5 w-2.5 rounded-sm bg-accent" />
                Deadline / result
              </li>
              <li>
                <span className="mr-1 inline-block h-2.5 w-2.5 rounded-sm bg-emerald-300" />
                Counted
              </li>
              <li>
                <span className="mr-1 inline-block h-2.5 w-2.5 rounded-sm bg-amber-300" />
                Holiday
              </li>
              <li>
                <span className="mr-1 inline-block h-2.5 w-2.5 rounded-sm bg-muted" />
                Weekend
              </li>
            </ul>
          </>
        ) : null}
      </div>

      <div className="rounded-xl border border-border bg-white">
        <button
          type="button"
          className="flex w-full items-center justify-between px-3 py-2.5 text-sm font-semibold text-accent"
          onClick={() =>
            onChange({ ...input, showBreakdown: !input.showBreakdown })
          }
          aria-expanded={input.showBreakdown}
        >
          Calculation breakdown
          <span aria-hidden>{input.showBreakdown ? '−' : '+'}</span>
        </button>
        {input.showBreakdown ? (
          <ol className="space-y-1 border-t border-border px-3 py-3 text-xs leading-relaxed text-foreground/90">
            {result.formulaSteps.map((s) => (
              <li key={s}>{s}</li>
            ))}
            {result.breakdown.map((b) => (
              <li key={`${b.iso}-${b.label}`}>{b.label}</li>
            ))}
            <li className="font-semibold text-accent">
              Final: {result.resultDateDisplay}
            </li>
          </ol>
        ) : null}
      </div>

      {result.warnings.length > 0 ? (
        <ul className="space-y-1 text-xs text-amber-800">
          {result.warnings.map((w) => (
            <li key={w}>{w}</li>
          ))}
        </ul>
      ) : null}

      <p className="text-[11px] leading-relaxed text-muted-foreground">
        {result.legalNotice}
      </p>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border bg-muted/15 px-3 py-2">
      <p className="text-[11px] text-muted-foreground">{label}</p>
      <p className="text-sm font-semibold tabular-nums text-accent">{value}</p>
    </div>
  );
}
