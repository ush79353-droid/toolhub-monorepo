'use client';

import { useState } from 'react';
import { roundN } from './calculation';
import {
  SELECTIVITY_LABELS,
  type AcceptanceRateResult,
} from './types';

interface Props {
  result: AcceptanceRateResult | null;
}

export function AcceptanceRateResults({ result }: Props) {
  const [showSteps, setShowSteps] = useState(false);

  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground"
        role="status"
      >
        Enter two of: total applicants, accepted applicants, or acceptance rate.
      </div>
    );
  }

  const b = result.breakdown;
  const totalSeg = Math.max(b.chartAccepted + b.chartRejected, 1);
  const accPct = (b.chartAccepted / totalSeg) * 100;
  const rejPct = (b.chartRejected / totalSeg) * 100;
  const histMax = Math.max(...b.historyRates.map((h) => h.rate), 1);

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-xl border border-border bg-muted/15 px-4 py-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Acceptance rate
        </p>
        <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
          {roundN(b.ratePercent, 2)}%
        </p>
        <p className="mt-1 text-sm text-accent">{result.explanation}</p>
      </div>

      <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
        <div>
          <dt className="text-xs text-muted-foreground">Total applicants</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {b.total.toLocaleString()}
            {b.totalIsEstimate ? ' (est.)' : ''}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Accepted</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {b.accepted.toLocaleString()}
            {b.acceptedIsEstimate ? ' (est.)' : ''}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Rejected</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {b.rejected.toLocaleString()}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Rejection rate</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {roundN(b.rejectionPercent, 2)}%
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">
            Acceptance : rejection
          </dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {b.ratioSimplified}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">
            Illustrative selectivity
          </dt>
          <dd className="text-sm text-accent">
            {SELECTIVITY_LABELS[b.selectivity]}
          </dd>
        </div>
      </dl>

      <div className="rounded-xl border border-border bg-white px-4 py-3">
        <p className="text-xs font-semibold text-accent">
          What does your acceptance rate mean?
        </p>
        <p className="mt-1 text-sm text-accent">{b.interpretation}</p>
        <p className="mt-2 text-xs text-muted-foreground">
          Applicant qualifications, program choice, and policies also matter.
          Acceptance rate alone does not measure academic quality or predict an
          individual outcome.
        </p>
      </div>

      <div className="rounded-xl border border-border bg-white px-3 py-3">
        <p className="text-xs font-semibold text-accent">
          Accepted vs rejected
        </p>
        <div
          className="mt-2 flex h-4 overflow-hidden rounded-full"
          role="img"
          aria-label={`Accepted ${roundN(accPct, 1)} percent, rejected ${roundN(rejPct, 1)} percent`}
        >
          <div
            className="bg-emerald-600"
            style={{ width: `${accPct}%` }}
            title={`Accepted ${b.accepted.toLocaleString()}`}
          />
          <div
            className="bg-rose-400"
            style={{ width: `${rejPct}%` }}
            title={`Rejected ${b.rejected.toLocaleString()}`}
          />
        </div>
        <ul className="mt-2 flex flex-wrap gap-4 text-xs text-muted-foreground">
          <li>
            <span className="mr-1 inline-block h-2 w-2 rounded-full bg-emerald-600" />
            Accepted {b.accepted.toLocaleString()} ({roundN(accPct, 1)}%)
          </li>
          <li>
            <span className="mr-1 inline-block h-2 w-2 rounded-full bg-rose-400" />
            Rejected {b.rejected.toLocaleString()} ({roundN(rejPct, 1)}%)
          </li>
        </ul>
      </div>

      {b.historyRates.length > 0 ? (
        <div className="rounded-xl border border-border bg-white px-3 py-3">
          <p className="text-xs font-semibold text-accent">
            Historical acceptance rates
          </p>
          <ul className="mt-2 space-y-1.5">
            {b.historyRates.map((h) => (
              <li
                key={h.year}
                className="grid grid-cols-[4rem_1fr_auto] items-center gap-2 text-xs"
              >
                <span className="text-muted-foreground">{h.year}</span>
                <div className="h-2 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-accent"
                    style={{
                      width: `${Math.min(100, (h.rate / histMax) * 100)}%`,
                    }}
                  />
                </div>
                <span className="tabular-nums text-accent">
                  {roundN(h.rate, 2)}%
                </span>
              </li>
            ))}
          </ul>
          {b.yoyPp != null ? (
            <p className="mt-2 text-xs text-muted-foreground">
              Latest change: {roundN(b.yoyPp, 2)} percentage points
              {b.yoyRelative != null
                ? ` · relative ${roundN(b.yoyRelative, 2)}%`
                : ' · relative change undefined (zero baseline)'}
              .
            </p>
          ) : null}
        </div>
      ) : null}

      {b.scenario ? (
        <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
          <div className="sm:col-span-2 text-xs font-semibold text-accent">
            Scenario (hypothetical)
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">New total / accepted</dt>
            <dd className="text-sm tabular-nums text-accent">
              {b.scenario.newTotal.toLocaleString()} /{' '}
              {b.scenario.newAccepted.toLocaleString()}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">
              New rate · Δ pp
            </dt>
            <dd className="text-sm tabular-nums text-accent">
              {roundN(b.scenario.newRate, 2)}% ·{' '}
              {roundN(b.scenario.changePp, 2)} pp
            </dd>
          </div>
        </dl>
      ) : null}

      {b.target ? (
        <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
          <div className="sm:col-span-2 text-xs font-semibold text-accent">
            Target rate (hypothetical)
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">
              Target accepted
            </dt>
            <dd className="text-sm tabular-nums text-accent">
              {b.target.targetAccepted.toLocaleString()}
              {b.target.rounded ? ' (rounded)' : ''}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">
              Target rejected
            </dt>
            <dd className="text-sm tabular-nums text-accent">
              {b.target.targetRejected.toLocaleString()}
            </dd>
          </div>
        </dl>
      ) : null}

      {result.warnings.length > 0 ? (
        <ul className="space-y-1 text-xs text-muted-foreground">
          {result.warnings.map((w) => (
            <li key={w}>{w}</li>
          ))}
        </ul>
      ) : null}

      <button
        type="button"
        className="text-xs font-semibold text-accent underline-offset-2 hover:underline"
        onClick={() => setShowSteps((s) => !s)}
      >
        {showSteps ? 'Hide' : 'Show'} formula steps
      </button>
      {showSteps ? (
        <ol className="list-decimal space-y-1 pl-5 text-xs text-muted-foreground">
          {result.formulaSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      ) : null}
    </div>
  );
}
