'use client';

import { SECTION_LABELS, type GmatScoreResult } from './types';

interface Props {
  result: GmatScoreResult | null;
}

function SectionBar({
  label,
  score,
  max = 90,
}: {
  label: string;
  score: number;
  max?: number;
}) {
  const pct = Math.max(0, Math.min(100, ((score - 60) / (max - 60)) * 100));
  return (
    <div>
      <div className="mb-1 flex justify-between text-xs text-muted-foreground">
        <span>{label}</span>
        <span className="tabular-nums font-medium text-accent">
          {score} / {max}
        </span>
      </div>
      <div
        className="h-2.5 overflow-hidden rounded-full bg-muted"
        role="img"
        aria-label={`${label}: ${score} of ${max}`}
      >
        <div
          className="h-full rounded-full bg-accent"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

export function GmatScoreResults({ result }: Props) {
  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground"
        role="status"
      >
        Enter valid Quantitative, Verbal, and Data Insights scores (60–90) to
        see an estimated total.
      </div>
    );
  }

  const totalLabel = result.isOfficialReported
    ? 'Official GMAT Score (user-reported)'
    : 'Estimated GMAT Score';
  const total = result.displayedTotal;

  const maxSection = Math.max(
    ...result.sections.map((s) => s.score),
    1
  );

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-xl border border-border bg-muted/15 px-4 py-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {totalLabel}
        </p>
        <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
          {total !== null ? `${total} / 805` : '—'}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Scale 205–805 · {result.methodLabel}
        </p>
        {!result.isOfficialReported ? (
          <p className="mt-2 text-xs text-muted-foreground">{result.disclaimer}</p>
        ) : (
          <p className="mt-2 text-xs text-muted-foreground">
            Section analysis below still uses your entered section scores. The
            official total is shown as you reported it and is not recalculated.
          </p>
        )}
      </div>

      <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-3">
        <div>
          <dt className="text-xs text-muted-foreground">
            {SECTION_LABELS.quant}
          </dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {result.quant} / 90
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">
            {SECTION_LABELS.verbal}
          </dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {result.verbal} / 90
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">
            {SECTION_LABELS.dataInsights}
          </dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {result.dataInsights} / 90
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Average section</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {result.averageSection}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Strongest</dt>
          <dd className="text-sm text-accent">
            {SECTION_LABELS[result.strongest]}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Weakest</dt>
          <dd className="text-sm text-accent">
            {SECTION_LABELS[result.weakest]}
            {result.sectionSpread > 0
              ? ` (−${result.sectionSpread})`
              : ''}
          </dd>
        </div>
      </dl>

      <div className="rounded-xl border border-border bg-white px-4 py-3 space-y-3">
        <p className="text-xs font-semibold text-accent">Section scores</p>
        {result.sections.map((s) => (
          <SectionBar key={s.key} label={s.label} score={s.score} />
        ))}
        <svg
          viewBox="0 0 300 120"
          className="mt-2 w-full max-w-md"
          role="img"
          aria-label="Bar chart of section scores"
        >
          {result.sections.map((s, i) => {
            const h = ((s.score - 60) / 30) * 80;
            const x = 40 + i * 90;
            return (
              <g key={s.key}>
                <rect
                  x={x}
                  y={100 - h}
                  width={50}
                  height={Math.max(h, 1)}
                  className="fill-accent"
                  rx={4}
                />
                <text
                  x={x + 25}
                  y={112}
                  textAnchor="middle"
                  className="fill-current text-[9px]"
                >
                  {s.key === 'dataInsights' ? 'DI' : s.key === 'quant' ? 'Q' : 'V'}
                </text>
                <text
                  x={x + 25}
                  y={96 - h}
                  textAnchor="middle"
                  className="fill-current text-[10px] font-semibold"
                >
                  {s.score}
                </text>
              </g>
            );
          })}
          <line
            x1={20}
            y1={100}
            x2={290}
            y2={100}
            className="stroke-border"
            strokeWidth={1}
          />
        </svg>
        <p className="text-xs text-muted-foreground">
          Section-score gaps are not the same as percentile gaps.
        </p>
      </div>

      <div className="rounded-xl border border-border bg-white px-4 py-3">
        <p className="text-xs font-semibold text-accent">Percentile</p>
        {result.totalPercentile !== null ? (
          <p className="mt-1 text-sm text-accent">
            Total{' '}
            <span className="font-semibold tabular-nums">
              {result.totalPercentile}%
            </span>{' '}
            (approx. percentage of recent test takers scoring lower)
          </p>
        ) : (
          <p className="mt-1 text-sm text-muted-foreground">
            Official percentile data is currently unavailable.
          </p>
        )}
        <p className="mt-1 text-xs text-muted-foreground">
          {result.percentileNote}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          {result.sectionPercentileNote}
        </p>
      </div>

      {result.targetTotal !== null && result.scoreGap !== null ? (
        <div className="rounded-xl border border-border bg-white px-4 py-3">
          <p className="text-xs font-semibold text-accent">Target planner</p>
          <p className="mt-1 text-sm text-accent">
            Current {total} → Target {result.targetTotal}:{' '}
            <span className="font-semibold tabular-nums">
              {result.scoreGap > 0
                ? `${result.scoreGap}-point gap`
                : result.scoreGap === 0
                  ? 'At target'
                  : `${Math.abs(result.scoreGap)} points above target`}
            </span>
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Raising a section does not guarantee a matching official total
            increase.
          </p>
        </div>
      ) : null}

      {result.simulatedTotal !== null && result.simulatedDelta !== null ? (
        <div className="rounded-xl border border-border bg-white px-4 py-3">
          <p className="text-xs font-semibold text-accent">
            Improvement simulator
          </p>
          <p className="mt-1 text-sm text-accent">
            Baseline estimate {result.estimatedTotal} → simulated{' '}
            {result.simulatedTotal} (
            {result.simulatedDelta >= 0 ? '+' : ''}
            {result.simulatedDelta})
          </p>
          <svg
            viewBox="0 0 280 80"
            className="mt-2 w-full max-w-sm"
            role="img"
            aria-label="Current vs simulated estimated totals"
          >
            <rect
              x={40}
              y={20}
              width={
                ((result.estimatedTotal ?? 205) - 205) / 600 * 200
              }
              height={18}
              className="fill-muted-foreground/40"
              rx={3}
            />
            <rect
              x={40}
              y={48}
              width={(result.simulatedTotal - 205) / 600 * 200}
              height={18}
              className="fill-accent"
              rx={3}
            />
            <text x={4} y={33} className="fill-current text-[9px]">
              Now
            </text>
            <text x={4} y={61} className="fill-current text-[9px]">
              Sim
            </text>
          </svg>
        </div>
      ) : null}

      {result.combinations.length > 0 ? (
        <div className="rounded-xl border border-border bg-white px-4 py-3 overflow-x-auto">
          <p className="text-xs font-semibold text-accent">
            Section combinations (unofficial estimate = target)
          </p>
          <table className="mt-2 w-full min-w-[280px] text-left text-xs">
            <thead>
              <tr className="text-muted-foreground">
                <th className="py-1 pr-2 font-medium">Q</th>
                <th className="py-1 pr-2 font-medium">V</th>
                <th className="py-1 pr-2 font-medium">DI</th>
                <th className="py-1 font-medium">Est. total</th>
              </tr>
            </thead>
            <tbody>
              {result.combinations.map((c, i) => (
                <tr key={`${c.quant}-${c.verbal}-${c.dataInsights}-${i}`}>
                  <td className="py-0.5 tabular-nums">{c.quant}</td>
                  <td className="py-0.5 tabular-nums">{c.verbal}</td>
                  <td className="py-0.5 tabular-nums">{c.dataInsights}</td>
                  <td className="py-0.5 tabular-nums font-medium">
                    {c.estimatedTotal}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-1 text-xs text-muted-foreground">
            Showing up to {result.combinations.length} matches. Not official
            GMAC conversions.
          </p>
        </div>
      ) : null}

      {result.compare ? (
        <div className="rounded-xl border border-border bg-white px-4 py-3">
          <p className="text-xs font-semibold text-accent">
            Practice-test comparison
          </p>
          <dl className="mt-2 grid gap-2 sm:grid-cols-2 text-sm">
            <div>
              <dt className="text-xs text-muted-foreground">Attempt A estimate</dt>
              <dd className="font-semibold tabular-nums text-accent">
                {result.compare.a.estimated}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Attempt B estimate</dt>
              <dd className="font-semibold tabular-nums text-accent">
                {result.compare.b.estimated}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Δ Quant / Verbal / DI</dt>
              <dd className="tabular-nums text-accent">
                {result.compare.deltaQuant >= 0 ? '+' : ''}
                {result.compare.deltaQuant} /{' '}
                {result.compare.deltaVerbal >= 0 ? '+' : ''}
                {result.compare.deltaVerbal} /{' '}
                {result.compare.deltaData >= 0 ? '+' : ''}
                {result.compare.deltaData}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Δ Estimated total</dt>
              <dd className="font-semibold tabular-nums text-accent">
                {result.compare.deltaTotal >= 0 ? '+' : ''}
                {result.compare.deltaTotal}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Strongest gain</dt>
              <dd className="text-accent">{result.compare.strongest}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Weakest change</dt>
              <dd className="text-accent">{result.compare.weakest}</dd>
            </div>
          </dl>
          <svg
            viewBox="0 0 300 100"
            className="mt-2 w-full max-w-md"
            role="img"
            aria-label="Attempt A vs B section scores"
          >
            {[
              { label: 'Q', a: result.compare.a.quant, b: result.compare.b.quant },
              {
                label: 'V',
                a: result.compare.a.verbal,
                b: result.compare.b.verbal,
              },
              {
                label: 'DI',
                a: result.compare.a.data,
                b: result.compare.b.data,
              },
            ].map((row, i) => {
              const x = 50 + i * 85;
              const ha = ((row.a - 60) / 30) * 60;
              const hb = ((row.b - 60) / 30) * 60;
              return (
                <g key={row.label}>
                  <rect
                    x={x}
                    y={80 - ha}
                    width={28}
                    height={Math.max(ha, 1)}
                    className="fill-muted-foreground/40"
                    rx={2}
                  />
                  <rect
                    x={x + 32}
                    y={80 - hb}
                    width={28}
                    height={Math.max(hb, 1)}
                    className="fill-accent"
                    rx={2}
                  />
                  <text
                    x={x + 30}
                    y={94}
                    textAnchor="middle"
                    className="fill-current text-[9px]"
                  >
                    {row.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      ) : null}

      {result.study ? (
        <div className="rounded-xl border border-border bg-white px-4 py-3">
          <p className="text-xs font-semibold text-accent">Study-time plan</p>
          <p className="mt-1 text-sm text-accent">
            {result.study.weeksUntilExam} weeks ·{' '}
            <span className="font-semibold tabular-nums">
              {result.study.availableHours} h
            </span>{' '}
            available
          </p>
          <ul className="mt-2 space-y-1 text-xs text-accent">
            <li>
              Quant allocation: {result.study.allocation.quant} h
            </li>
            <li>
              Verbal allocation: {result.study.allocation.verbal} h
            </li>
            <li>
              Data Insights allocation:{' '}
              {result.study.allocation.dataInsights} h
            </li>
          </ul>
          <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-muted-foreground">
            {result.study.priorities.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-muted-foreground">
            Study hours estimate available time only—not a predicted score
            gain.
          </p>
          <svg
            viewBox="0 0 200 200"
            className="mx-auto mt-3 w-40"
            role="img"
            aria-label="Study hour allocation"
          >
            {(() => {
              const a = result.study!.allocation;
              const total = a.quant + a.verbal + a.dataInsights || 1;
              const parts = [
                { v: a.quant, color: '#163c43' },
                { v: a.verbal, color: '#5b8a8f' },
                { v: a.dataInsights, color: '#a8c5c8' },
              ];
              let angle = -Math.PI / 2;
              const slices = parts.map((p) => {
                const sweep = (p.v / total) * Math.PI * 2;
                const x1 = 100 + 70 * Math.cos(angle);
                const y1 = 100 + 70 * Math.sin(angle);
                angle += sweep;
                const x2 = 100 + 70 * Math.cos(angle);
                const y2 = 100 + 70 * Math.sin(angle);
                const large = sweep > Math.PI ? 1 : 0;
                return { ...p, d: `M100,100 L${x1},${y1} A70,70 0 ${large} 1 ${x2},${y2} Z` };
              });
              return slices.map((s, i) => (
                <path key={i} d={s.d} fill={s.color} />
              ));
            })()}
          </svg>
        </div>
      ) : null}

      {/* silence unused if chart max unused */}
      <span className="sr-only">{maxSection}</span>
    </div>
  );
}
