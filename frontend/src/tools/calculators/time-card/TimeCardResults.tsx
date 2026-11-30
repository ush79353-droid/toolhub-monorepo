'use client';

import {
  decimalHoursToMinutes,
  formatDecimalHours,
  formatMinutesColon,
  formatMinutesHm,
  formatMoney,
  minutesToDecimalHours,
  timesheetCsv,
} from './calculation';
import type { TimeCardInput, TimeCardResult } from './types';

interface Props {
  result: TimeCardResult | null;
  input: TimeCardInput;
  onDownloadCsv?: () => void;
}

export function TimeCardResults({ result, input, onDownloadCsv }: Props) {
  const convMin = Number(input.convertMinutes);
  const convDec = Number(input.convertDecimalHours);
  const showMinConv =
    input.convertMinutes.trim() !== '' && Number.isFinite(convMin) && convMin >= 0;
  const showDecConv =
    input.convertDecimalHours.trim() !== '' &&
    Number.isFinite(convDec) &&
    convDec >= 0;

  if (!result) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground">
        Enter valid daily clock times to see weekly totals
        {showMinConv || showDecConv ? (
          <div className="mt-3 space-y-1 text-left text-xs text-accent">
            {showMinConv ? (
              <p>
                {convMin} minutes = {minutesToDecimalHours(convMin).toFixed(2)}{' '}
                decimal hours
              </p>
            ) : null}
            {showDecConv ? (
              <p>
                {convDec} decimal hours = {decimalHoursToMinutes(convDec)}{' '}
                minutes ({formatMinutesHm(decimalHoursToMinutes(convDec))})
              </p>
            ) : null}
          </div>
        ) : null}
      </div>
    );
  }

  const enabledDays = result.days.filter((d) => d.enabled);

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-border bg-accent px-4 py-4 text-white sm:px-5">
        <p className="text-xs font-medium uppercase tracking-wide text-white/80">
          Total weekly working hours
          {result.weekCount === 2 ? ' (biweekly)' : ''}
        </p>
        <p className="mt-1 text-2xl font-semibold tabular-nums sm:text-3xl">
          {formatMinutesHm(result.totalPaidMinutes)}
        </p>
        <p className="mt-1 text-sm text-white/85">
          {formatDecimalHours(result.totalPaidMinutes)} decimal hours
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <Metric
          label="Gross shifts"
          value={formatMinutesHm(result.totalGrossMinutes)}
        />
        <Metric
          label="Unpaid breaks"
          value={formatMinutesHm(result.totalBreakMinutes)}
        />
        <Metric
          label="Paid hours"
          value={formatMinutesColon(result.totalPaidMinutes)}
        />
        <Metric
          label="Decimal"
          value={formatDecimalHours(result.totalPaidMinutes)}
        />
      </div>

      {result.totalGrossPay != null ? (
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          <Metric
            label="Regular"
            value={formatMinutesHm(result.regularMinutes)}
          />
          <Metric
            label="Overtime"
            value={formatMinutesHm(result.overtimeMinutes)}
          />
          {result.doubleTimeMinutes > 0 ? (
            <Metric
              label="Double-time"
              value={formatMinutesHm(result.doubleTimeMinutes)}
            />
          ) : (
            <Metric
              label="Regular pay"
              value={formatMoney(result.regularPay ?? 0, result.currency)}
            />
          )}
          <Metric
            label="Gross pay"
            value={formatMoney(result.totalGrossPay, result.currency)}
          />
        </div>
      ) : null}

      {result.totalGrossPay != null ? (
        <div className="rounded-xl border border-border bg-muted/10 px-3 py-3 text-sm text-accent sm:px-4">
          <p>
            Regular pay:{' '}
            <strong>
              {formatMoney(result.regularPay ?? 0, result.currency)}
            </strong>
          </p>
          <p>
            Overtime pay:{' '}
            <strong>
              {formatMoney(result.overtimePay ?? 0, result.currency)}
            </strong>
            {result.overtimeEnabled
              ? ` (×${result.overtimeMultiplier})`
              : ''}
          </p>
          {result.doubleTimeMinutes > 0 ? (
            <p>
              Double-time pay:{' '}
              <strong>
                {formatMoney(result.doubleTimePay ?? 0, result.currency)}
              </strong>
              {` (×${result.doubleTimeMultiplier})`}
            </p>
          ) : null}
        </div>
      ) : null}

      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full min-w-[320px] text-left text-sm">
          <thead className="bg-muted/40 text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th className="px-3 py-2 font-medium">Day</th>
              <th className="px-3 py-2 font-medium">Gross</th>
              <th className="px-3 py-2 font-medium">Break</th>
              <th className="px-3 py-2 font-medium">Paid</th>
            </tr>
          </thead>
          <tbody>
            {enabledDays.map((d) => (
              <tr key={d.day} className="border-t border-border">
                <td className="px-3 py-2 text-accent">{d.label}</td>
                <td className="px-3 py-2 tabular-nums">
                  {formatMinutesColon(d.grossMinutes)}
                </td>
                <td className="px-3 py-2 tabular-nums">
                  {formatMinutesColon(d.breakMinutes)}
                </td>
                <td className="px-3 py-2 tabular-nums font-medium text-accent">
                  {formatMinutesColon(d.paidMinutes)}
                </td>
              </tr>
            ))}
            <tr className="border-t border-border bg-muted/20 font-semibold">
              <td className="px-3 py-2">Total</td>
              <td className="px-3 py-2 tabular-nums">
                {formatMinutesColon(
                  result.weekCount === 1
                    ? result.totalGrossMinutes
                    : result.totalGrossMinutes / result.weekCount
                )}
                {result.weekCount === 2 ? ' ×2' : ''}
              </td>
              <td className="px-3 py-2 tabular-nums">
                {formatMinutesColon(
                  result.weekCount === 1
                    ? result.totalBreakMinutes
                    : result.totalBreakMinutes / result.weekCount
                )}
                {result.weekCount === 2 ? ' ×2' : ''}
              </td>
              <td className="px-3 py-2 tabular-nums text-accent">
                {formatMinutesColon(result.totalPaidMinutes)}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {onDownloadCsv ? (
        <button
          type="button"
          onClick={onDownloadCsv}
          className="h-10 w-full rounded-lg border border-border bg-white text-sm font-medium text-accent hover:bg-muted/20"
        >
          Download timesheet CSV
        </button>
      ) : null}

      {(showMinConv || showDecConv) && (
        <div className="rounded-xl border border-border bg-muted/10 px-3 py-3 text-xs text-accent sm:px-4">
          {showMinConv ? (
            <p>
              {convMin} minutes = {minutesToDecimalHours(convMin).toFixed(2)}{' '}
              decimal hours
            </p>
          ) : null}
          {showDecConv ? (
            <p>
              {convDec} decimal hours = {decimalHoursToMinutes(convDec)} minutes
              ({formatMinutesHm(decimalHoursToMinutes(convDec))})
            </p>
          ) : null}
        </div>
      )}

      <p className="text-sm text-muted-foreground">{result.explanation}</p>
      <p className="text-xs text-muted-foreground">{result.modelNote}</p>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-white px-3 py-2.5">
      <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </p>
      <p className="mt-0.5 text-sm font-semibold tabular-nums text-accent">
        {value}
      </p>
    </div>
  );
}

export function downloadTimesheetCsv(result: TimeCardResult): void {
  const csv = timesheetCsv(result);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'time-card-timesheet.csv';
  a.click();
  URL.revokeObjectURL(url);
}
