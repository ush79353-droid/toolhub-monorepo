'use client';

import { formatMoney, formatQty } from './calculation';
import type { BeautyProductsResult } from './types';

interface Props {
  result: BeautyProductsResult | null;
  productBName: string;
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-white px-3 py-3">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-1 text-lg font-semibold tabular-nums text-accent">
        {value}
      </p>
    </div>
  );
}

function BarRow({
  label,
  value,
  max,
  display,
}: {
  label: string;
  value: number;
  max: number;
  display: string;
}) {
  const pct = max > 0 ? Math.min(100, (value / max) * 100) : 0;
  return (
    <li>
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>{label}</span>
        <span>{display}</span>
      </div>
      <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-primary/80"
          style={{ width: `${pct}%` }}
          role="presentation"
        />
      </div>
    </li>
  );
}

export function BeautyProductsResults({ result, productBName }: Props) {
  if (!result) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground">
        Enter product quantity, usable %, habits, and price to estimate
        applications, lifespan, and cost.
      </div>
    );
  }

  const p = result.primary;
  const c = result.currency;
  const unit = p.canonicalUnitLabel;
  const costMax = Math.max(
    p.costPerUsageDay ?? 0,
    p.weeklyCost,
    p.monthlyCost,
    p.annualCost,
    0.01
  );
  const usageMax = Math.max(p.weeklyUsage, p.monthlyUsage, p.annualUsage, 0.01);

  return (
    <div className="space-y-4" aria-live="polite">
      <div className="rounded-xl border border-border bg-accent px-4 py-4 text-white sm:px-5">
        <p className="text-xs font-medium uppercase tracking-wide text-white/80">
          Applications & lifespan
        </p>
        <p className="mt-1 text-2xl font-semibold tabular-nums sm:text-3xl">
          {p.completeApplications} complete uses
        </p>
        <p className="mt-1 text-sm text-white/85">
          Theoretical {Number.isFinite(p.theoreticalApplications) ? p.theoreticalApplications.toFixed(2) : '—'}{' '}
          applications from{' '}
          {formatQty(p.usableQuantity, unit)} usable
          {p.estimatedCalendarLifespanDays != null
            ? ` · ~${p.estimatedCalendarLifespanDays.toFixed(1)} calendar days`
            : ' · lifespan n/a (no usage)'}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <Metric
          label="Cost / application"
          value={
            p.costPerApplication != null
              ? formatMoney(p.costPerApplication, c)
              : '—'
          }
        />
        <Metric
          label="Cost / usage day"
          value={
            p.costPerUsageDay != null
              ? formatMoney(p.costPerUsageDay, c)
              : '—'
          }
        />
        <Metric
          label="Monthly amortized"
          value={formatMoney(p.monthlyCost, c)}
        />
        <Metric
          label="Annual amortized"
          value={formatMoney(p.annualCost, c)}
        />
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <Metric
          label="Remaining after complete apps"
          value={formatQty(p.remainingAfterComplete, unit)}
        />
        <Metric
          label="Est. final usable day"
          value={p.estimatedRunOutDate ?? '—'}
        />
        <Metric
          label="Est. replacement day"
          value={p.estimatedReplacementDate ?? '—'}
        />
        <Metric
          label="Whole packs / year (cash)"
          value={
            p.wholeContainersYear != null && p.wholeContainerCashCost != null
              ? `${p.wholeContainersYear} · ${formatMoney(p.wholeContainerCashCost, c)}`
              : '—'
          }
        />
      </div>

      <div className="rounded-xl border border-border bg-white px-3 py-3 sm:px-4">
        <p className="text-sm font-semibold text-accent">
          Amortized cost breakdown
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Usage-weighted costs—not necessarily what you spend buying bottles in
          a given month.
        </p>
        <ul className="mt-3 space-y-2" aria-label="Cost breakdown chart">
          <BarRow
            label="Per usage day"
            value={p.costPerUsageDay ?? 0}
            max={costMax}
            display={
              p.costPerUsageDay != null
                ? formatMoney(p.costPerUsageDay, c)
                : '—'
            }
          />
          <BarRow
            label="Weekly"
            value={p.weeklyCost}
            max={costMax}
            display={formatMoney(p.weeklyCost, c)}
          />
          <BarRow
            label="Monthly"
            value={p.monthlyCost}
            max={costMax}
            display={formatMoney(p.monthlyCost, c)}
          />
          <BarRow
            label="Annual"
            value={p.annualCost}
            max={costMax}
            display={formatMoney(p.annualCost, c)}
          />
        </ul>
      </div>

      <div className="rounded-xl border border-border bg-white px-3 py-3 sm:px-4">
        <p className="text-sm font-semibold text-accent">
          Product consumption ({unit})
        </p>
        <ul className="mt-3 space-y-2" aria-label="Consumption chart">
          <BarRow
            label="Per week"
            value={p.weeklyUsage}
            max={usageMax}
            display={formatQty(p.weeklyUsage, unit)}
          />
          <BarRow
            label="Per month (avg)"
            value={p.monthlyUsage}
            max={usageMax}
            display={formatQty(p.monthlyUsage, unit)}
          />
          <BarRow
            label="Per year"
            value={p.annualUsage}
            max={usageMax}
            display={formatQty(p.annualUsage, unit)}
          />
        </ul>
        {p.annualContainerEquivalents != null ? (
          <p className="mt-2 text-xs text-muted-foreground">
            ≈ {p.annualContainerEquivalents.toFixed(2)} usable-container
            equivalents per year
            {p.wholeContainersYear != null
              ? ` → ceil ${p.wholeContainersYear} whole purchase${p.wholeContainersYear === 1 ? '' : 's'}`
              : ''}
            .
          </p>
        ) : null}
      </div>

      {result.compare ? (
        <div className="rounded-xl border border-border bg-white px-3 py-3 sm:px-4">
          <p className="text-sm font-semibold text-accent">Product comparison</p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-border px-3 py-2">
              <p className="text-xs text-muted-foreground">Product A</p>
              <p className="text-sm font-medium text-accent">
                {p.completeApplications} apps ·{' '}
                {p.costPerApplication != null
                  ? formatMoney(p.costPerApplication, c)
                  : '—'}
                /app
              </p>
              <p className="text-xs text-muted-foreground">
                Lifespan{' '}
                {p.estimatedCalendarLifespanDays != null
                  ? `${p.estimatedCalendarLifespanDays.toFixed(1)} d`
                  : 'n/a'}{' '}
                · monthly {formatMoney(p.monthlyCost, c)}
              </p>
            </div>
            <div className="rounded-lg border border-border px-3 py-2">
              <p className="text-xs text-muted-foreground">
                {productBName || 'Product B'}
              </p>
              <p className="text-sm font-medium text-accent">
                {result.compare.completeApplications} apps ·{' '}
                {result.compare.costPerApplication != null
                  ? formatMoney(result.compare.costPerApplication, c)
                  : '—'}
                /app
              </p>
              <p className="text-xs text-muted-foreground">
                Lifespan{' '}
                {result.compare.estimatedCalendarLifespanDays != null
                  ? `${result.compare.estimatedCalendarLifespanDays.toFixed(1)} d`
                  : 'n/a'}{' '}
                · monthly {formatMoney(result.compare.monthlyCost, c)}
              </p>
            </div>
          </div>
          <ul
            className="mt-3 space-y-2"
            aria-label="Comparison cost per application"
          >
            <BarRow
              label="A cost / app"
              value={p.costPerApplication ?? 0}
              max={Math.max(
                p.costPerApplication ?? 0,
                result.compare.costPerApplication ?? 0,
                0.01
              )}
              display={
                p.costPerApplication != null
                  ? formatMoney(p.costPerApplication, c)
                  : '—'
              }
            />
            <BarRow
              label="B cost / app"
              value={result.compare.costPerApplication ?? 0}
              max={Math.max(
                p.costPerApplication ?? 0,
                result.compare.costPerApplication ?? 0,
                0.01
              )}
              display={
                result.compare.costPerApplication != null
                  ? formatMoney(result.compare.costPerApplication, c)
                  : '—'
              }
            />
          </ul>
          <p className="mt-2 text-sm text-accent">
            {result.cheaperPerApp === 'tie'
              ? 'Cost per application is essentially the same.'
              : result.cheaperPerApp === 'A'
                ? 'Lower cost per application: Product A'
                : result.cheaperPerApp === 'B'
                  ? `Lower cost per application: ${productBName || 'Product B'}`
                  : null}
            {result.costDiffPerApp != null && result.cheaperPerApp !== 'tie'
              ? ` (Δ ${formatMoney(result.costDiffPerApp, c)})`
              : null}
          </p>
        </div>
      ) : null}

      {(result.shelfLimitDate || result.earlierConstraintDate) && (
        <div className="rounded-xl border border-border bg-muted/20 px-3 py-3 text-sm text-accent sm:px-4">
          <p className="font-semibold">Shelf life vs consumption</p>
          {result.shelfLimitDate ? (
            <p className="mt-1 text-muted-foreground">
              Shelf / PAO limit: {result.shelfLimitDate}
            </p>
          ) : null}
          {result.earlierConstraintDate ? (
            <p className="mt-1 text-muted-foreground">
              Earlier applicable date: {result.earlierConstraintDate}
              {result.earlierConstraintLabel
                ? ` — ${result.earlierConstraintLabel}`
                : ''}
            </p>
          ) : null}
        </div>
      )}

      <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
        {result.recommendations.map((r) => (
          <li key={r}>{r}</li>
        ))}
      </ul>
      <p className="text-xs text-muted-foreground">{result.modelNote}</p>
      <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
    </div>
  );
}
