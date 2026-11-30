'use client';

import { formatCurrencyValue } from '@/tools/shared/currency';
import { round2 } from './calculation';
import { VALUE_DISCLAIMER, type SocialMediaBanImpactResult } from './types';

interface Props {
  result: SocialMediaBanImpactResult | null;
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="font-semibold text-accent">{value}</dd>
    </div>
  );
}

function UsageBars({ result }: { result: SocialMediaBanImpactResult }) {
  const current = result.weeklyHours;
  const reduced = current * (1 - result.reductionPercent / 100);
  const recovered = current - reduced;
  const max = Math.max(current, 1);
  const rows = [
    { label: 'Current weekly', hours: current, color: 'bg-accent' },
    { label: 'After reduction', hours: reduced, color: 'bg-accent/50' },
    { label: 'Recovered weekly', hours: recovered, color: 'bg-emerald-600' },
  ];
  return (
    <div
      className="space-y-2 rounded-xl border border-border bg-white px-4 py-3"
      role="img"
      aria-label={`Weekly usage ${round2(current)} hours; after reduction ${round2(reduced)}; recovered ${round2(recovered)}.`}
    >
      <p className="text-xs font-semibold text-accent">
        Current vs reduced weekly usage
      </p>
      {rows.map((r) => (
        <div key={r.label}>
          <div className="mb-0.5 flex justify-between text-[11px]">
            <span>{r.label}</span>
            <span>{round2(r.hours)} h</span>
          </div>
          <div className="h-2 rounded-full bg-muted">
            <div
              className={`h-full rounded-full ${r.color}`}
              style={{ width: `${Math.min(100, (r.hours / max) * 100)}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function AnnualSplit({ result }: { result: SocialMediaBanImpactResult }) {
  const total = Math.max(result.annualHours, 0.0001);
  const remainingPct = (result.remainingAnnualHours / total) * 100;
  const recoveredPct = (result.recoverableAnnualHours / total) * 100;
  return (
    <div
      className="rounded-xl border border-border bg-white px-4 py-3"
      role="img"
      aria-label={`Annual remaining social media ${round2(result.remainingAnnualHours)} hours; potentially recovered ${round2(result.recoverableAnnualHours)} hours.`}
    >
      <p className="text-xs font-semibold text-accent">Annual time allocation</p>
      <div className="mt-2 flex h-3 overflow-hidden rounded-full">
        <div
          className="bg-accent/40"
          style={{ width: `${remainingPct}%` }}
          title="Remaining"
        />
        <div
          className="bg-emerald-600"
          style={{ width: `${recoveredPct}%` }}
          title="Recovered"
        />
      </div>
      <div className="mt-2 flex flex-wrap gap-3 text-[11px] text-muted-foreground">
        <span>Remaining {round2(result.remainingAnnualHours)} h</span>
        <span>Recovered {round2(result.recoverableAnnualHours)} h</span>
      </div>
    </div>
  );
}

function PlatformDonut({ result }: { result: SocialMediaBanImpactResult }) {
  if (result.platforms.length === 0) return null;
  const colors = [
    '#163c43',
    '#2a6f7a',
    '#4c9aa5',
    '#7eb8c0',
    '#a8d0d6',
    '#cfe6e9',
    '#ef4444',
    '#f59e0b',
  ];
  let angle = 0;
  const slices = result.platforms.map((p, i) => {
    const start = angle;
    const sweep = (p.percent / 100) * 360;
    angle += sweep;
    return { ...p, start, sweep, color: colors[i % colors.length] };
  });

  function arc(startDeg: number, sweepDeg: number) {
    if (sweepDeg <= 0) return '';
    const r = 40;
    const cx = 50;
    const cy = 50;
    const toRad = (d: number) => ((d - 90) * Math.PI) / 180;
    const x1 = cx + r * Math.cos(toRad(startDeg));
    const y1 = cy + r * Math.sin(toRad(startDeg));
    const x2 = cx + r * Math.cos(toRad(startDeg + sweepDeg));
    const y2 = cy + r * Math.sin(toRad(startDeg + sweepDeg));
    const large = sweepDeg > 180 ? 1 : 0;
    if (sweepDeg >= 359.99) {
      return `M ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${cx - 0.01} ${cy - r} Z`;
    }
    return `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2} Z`;
  }

  return (
    <div className="rounded-xl border border-border bg-white px-4 py-3">
      <p className="text-xs font-semibold text-accent">
        Platform usage breakdown
      </p>
      <div className="mt-2 flex flex-wrap items-center gap-4">
        <svg
          viewBox="0 0 100 100"
          className="h-28 w-28"
          role="img"
          aria-label={result.platforms
            .map((p) => `${p.name} ${p.percent}%`)
            .join(', ')}
        >
          {slices.map((s) => (
            <path
              key={s.name + s.start}
              d={arc(s.start, s.sweep)}
              fill={s.color}
            />
          ))}
        </svg>
        <ul className="space-y-1 text-[11px] text-muted-foreground">
          {slices.map((s) => (
            <li key={s.name} className="flex items-center gap-2">
              <span
                className="inline-block h-2.5 w-2.5 rounded-sm"
                style={{ background: s.color }}
              />
              {s.name}: {round2(s.dailyHours)} h ({s.percent}%)
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function SocialMediaBanImpactResults({ result }: Props) {
  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground"
        role="status"
      >
        Enter usage and a reduction percentage to see potential time recovered.
      </div>
    );
  }

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-xl border border-border bg-muted/10 px-4 py-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Potential time recovered
        </p>
        <p className="mt-1 text-3xl font-bold tracking-tight text-accent">
          {round2(result.recoverablePeriodHours)} hours
        </p>
        <p className="text-xs text-muted-foreground">
          over {result.periodLabel}
          {result.periodLabel.includes('365')
            ? ''
            : ` · ${round2(result.recoverableAnnualHours)} h / reference year`}
        </p>
      </div>

      <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 text-sm sm:grid-cols-2">
        <Metric
          label="Current daily usage"
          value={`${round2(result.totalDailyHours)} h`}
        />
        <Metric
          label="Weekly usage"
          value={`${round2(result.weeklyHours)} h`}
        />
        <Metric
          label="Annual usage (365-day ref.)"
          value={`${round2(result.annualHours)} h`}
        />
        <Metric
          label="Reduced daily usage"
          value={`${round2(result.reducedDailyHours)} h`}
        />
        <Metric
          label="Hours recovered (year)"
          value={`${round2(result.recoverableAnnualHours)} h`}
        />
        <Metric
          label="Equivalent 24-hour days"
          value={`${round2(result.equivalentDays)}`}
        />
        <Metric
          label={`Equivalent ${result.workingHoursPerDay}-hour workdays`}
          value={`${round2(result.equivalentWorkdays)}`}
        />
        <Metric
          label="Remaining annual usage"
          value={`${round2(result.remainingAnnualHours)} h`}
        />
      </dl>

      {result.groupRecoverableAnnualHours != null ? (
        <p className="rounded-xl border border-border bg-white px-4 py-3 text-sm text-accent">
          <span className="font-semibold">
            {round2(result.groupRecoverableAnnualHours).toLocaleString('en-US')}
          </span>{' '}
          potentially recoverable group hours per reference year (
          {result.groupSize} people). Not claimed economic output.
        </p>
      ) : null}

      {result.hypotheticalTimeValue != null && result.valuedHours != null ? (
        <div className="rounded-xl border border-amber-200 bg-amber-50/80 px-4 py-3 text-sm">
          <p className="font-semibold text-amber-950">
            Estimated hypothetical time value:{' '}
            {formatCurrencyValue(
              result.hypotheticalTimeValue,
              result.currency
            )}
          </p>
          <p className="mt-1 text-xs text-amber-900">
            {round2(result.valuedHours)} valued hours × hourly rate
            (denomination only; No FX).
          </p>
          <p className="mt-2 text-xs text-amber-900">{VALUE_DISCLAIMER}</p>
        </div>
      ) : null}

      <p className="text-xs leading-relaxed text-muted-foreground">
        {result.interpretation} {result.disclaimer}
      </p>

      <UsageBars result={result} />
      <AnnualSplit result={result} />
      <PlatformDonut result={result} />

      <div className="rounded-xl border border-border bg-white px-4 py-3 text-xs text-muted-foreground">
        <p className="font-semibold text-accent">Time conversion (annual)</p>
        <ul className="mt-1 list-inside list-disc">
          <li>{round2(result.recoverableAnnualHours)} hours</li>
          <li>{round2(result.equivalentDays)} full 24-hour days</li>
          <li>
            {round2(result.equivalentWorkdays)} eight-hour-equivalent workdays
            (at {result.workingHoursPerDay} h/day setting)
          </li>
        </ul>
      </div>
    </div>
  );
}
