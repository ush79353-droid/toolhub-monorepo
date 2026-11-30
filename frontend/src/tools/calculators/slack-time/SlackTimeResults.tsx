'use client';

import { formatSlackValue } from './calculation';
import { UNIT_LABELS, type SlackTimeResult } from './types';

interface Props {
  result: SlackTimeResult | null;
}

function Timeline({ result }: { result: Extract<SlackTimeResult, { kind: 'dates' }> }) {
  const { status, earliestDisplay, latestDisplay, slackDays } = result;
  if (status === 'zero') {
    return (
      <div
        className="rounded-xl border border-border bg-white px-4 py-3"
        role="img"
        aria-label={`Earliest and latest start align on ${earliestDisplay}. Slack is zero.`}
      >
        <p className="text-xs font-semibold text-accent">Timeline</p>
        <div className="mt-3 flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-accent" />
          <div className="h-0.5 flex-1 bg-accent/40" />
          <div className="h-3 w-3 rounded-full bg-accent ring-2 ring-accent/30" />
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          EST and LST coincide ({earliestDisplay}). No start-time buffer.
        </p>
      </div>
    );
  }

  if (status === 'negative') {
    return (
      <div
        className="rounded-xl border border-rose-200 bg-rose-50/70 px-4 py-3"
        role="img"
        aria-label={`Scheduling conflict: latest start ${latestDisplay} is before earliest start ${earliestDisplay}. Slack ${slackDays} days.`}
      >
        <p className="text-xs font-semibold text-rose-900">
          Timeline — scheduling conflict
        </p>
        <div className="mt-3 flex items-center gap-2">
          <span className="text-[10px] font-medium text-rose-800">LST</span>
          <div className="h-3 w-3 rounded-full bg-rose-600" />
          <div className="h-0.5 flex-1 border-t-2 border-dashed border-rose-400" />
          <div className="h-3 w-3 rounded-full bg-accent" />
          <span className="text-[10px] font-medium text-accent">EST</span>
        </div>
        <p className="mt-2 text-xs text-rose-900">
          LST ({latestDisplay}) is before EST ({earliestDisplay}). Slack{' '}
          {slackDays} days.
        </p>
      </div>
    );
  }

  return (
    <div
      className="rounded-xl border border-border bg-white px-4 py-3"
      role="img"
      aria-label={`Slack interval of ${slackDays} days between ${earliestDisplay} and ${latestDisplay}.`}
    >
      <p className="text-xs font-semibold text-accent">Timeline</p>
      <div className="mt-3 flex items-center gap-2">
        <span className="text-[10px] font-medium text-accent">EST</span>
        <div className="h-3 w-3 shrink-0 rounded-full bg-accent" />
        <div className="relative h-2 flex-1 rounded-full bg-accent/20">
          <div className="absolute inset-y-0 left-0 right-0 rounded-full bg-accent/50" />
        </div>
        <div className="h-3 w-3 shrink-0 rounded-full bg-accent" />
        <span className="text-[10px] font-medium text-accent">LST</span>
      </div>
      <p className="mt-2 text-xs text-muted-foreground">
        Flexibility window: {earliestDisplay} → {latestDisplay} ({slackDays}{' '}
        days on the selected basis).
      </p>
    </div>
  );
}

export function SlackTimeResults({ result }: Props) {
  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground"
        role="status"
      >
        Enter earliest and latest start values to calculate slack time.
      </div>
    );
  }

  const statusLabel =
    result.status === 'positive'
      ? 'Positive Slack'
      : result.status === 'negative'
        ? 'Negative Slack'
        : 'Zero Slack';

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-xl border border-border bg-muted/10 px-4 py-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Slack Time (S)
        </p>
        <p className="mt-1 text-3xl font-bold tracking-tight text-accent">
          {formatSlackValue(result)}
        </p>
        <p className="mt-1 text-sm font-semibold text-accent">{statusLabel}</p>
      </div>

      {result.kind === 'dates' ? (
        <>
          <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-muted-foreground">Earliest Start</dt>
              <dd className="font-medium text-accent">{result.earliestDisplay}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Latest Start</dt>
              <dd className="font-medium text-accent">{result.latestDisplay}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Difference</dt>
              <dd className="font-medium text-accent">
                {result.slackDays} day{Math.abs(result.slackDays) === 1 ? '' : 's'}
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Basis</dt>
              <dd className="font-medium text-accent">{result.basisLabel}</dd>
            </div>
          </dl>
          <Timeline result={result} />
        </>
      ) : (
        <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-muted-foreground">Earliest Start</dt>
            <dd className="font-medium text-accent">
              {result.earliest} {UNIT_LABELS[result.unit].toLowerCase()}
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Latest Start</dt>
            <dd className="font-medium text-accent">
              {result.latest} {UNIT_LABELS[result.unit].toLowerCase()}
            </dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-muted-foreground">Unit</dt>
            <dd className="font-medium text-accent">
              {UNIT_LABELS[result.unit]}
            </dd>
          </div>
        </dl>
      )}

      <p className="rounded-xl border border-border bg-white px-4 py-3 text-xs leading-relaxed text-muted-foreground">
        {result.interpretation}
      </p>
    </div>
  );
}
