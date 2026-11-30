'use client';

import { roundN } from './calculation';
import type { EnglishLearningTimeResult } from './types';

interface Props {
  result: EnglishLearningTimeResult | null;
}

export function EnglishLearningTimeResults({ result }: Props) {
  if (!result) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground">
        Enter lesson and level details to see CEFR study estimates.
      </div>
    );
  }

  const maxH = Math.max(...result.transitions.map((t) => t.hours), 1);
  const maxW = Math.max(...result.intensity.map((i) => i.weeksCeil || 1), 1);
  const allocEntries = Object.entries(result.allocationHours) as [
    string,
    number,
  ][];

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-border bg-gradient-to-br from-muted/40 to-white px-4 py-4 sm:px-5">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          English learning plan
        </p>
        <p className="mt-1 text-sm text-accent">
          <span className="rounded-md border border-border bg-white px-2 py-0.5 font-semibold">
            {result.currentLevel}
          </span>
          <span className="mx-2 text-muted-foreground">→</span>
          <span className="rounded-md border border-accent bg-accent/10 px-2 py-0.5 font-semibold">
            {result.targetLevel}
          </span>
        </p>
        <dl className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
          <Metric
            label="Weekly study"
            value={`${roundN(result.totalWeeklyHours, 2)} h`}
          />
          <Metric
            label="Remaining hours"
            value={`${roundN(result.remainingHours, 1)} h`}
          />
          <Metric
            label="Est. weeks (ceil)"
            value={
              result.weeksCeil != null ? String(result.weeksCeil) : '—'
            }
          />
          <Metric
            label="~Months"
            value={
              result.monthsApprox != null
                ? String(result.monthsApprox)
                : '—'
            }
          />
          <Metric
            label="Completion"
            value={result.completionDate ?? '—'}
          />
          <Metric
            label="Daily plan"
            value={
              result.dailyHours != null
                ? `${roundN(result.dailyHours, 2)} h (${result.dailyMinutes} min)`
                : '—'
            }
          />
        </dl>
        {result.levelMessage ? (
          <p className="mt-2 text-xs text-amber-800">{result.levelMessage}</p>
        ) : (
          <p className="mt-2 text-xs text-muted-foreground">
            {result.explanation} Approximate only — hours ≠ guaranteed
            proficiency.
          </p>
        )}
        {result.warnings.map((w) => (
          <p key={w} className="mt-1 text-xs text-amber-800">
            {w}
          </p>
        ))}
        {result.reverseWeeklyHours != null ? (
          <p className="mt-2 text-xs text-accent">
            To hit your target date: ≈{' '}
            <strong>{roundN(result.reverseWeeklyHours, 2)} h/week</strong>{' '}
            (active study).
          </p>
        ) : null}
      </div>

      <div className="rounded-xl border border-border bg-white px-3 py-3 overflow-x-auto">
        <p className="text-xs font-semibold text-accent">
          Time to next CEFR level (at current weekly hours
          {result.totalWeeklyHours > 0
            ? ''
            : ' — showing table with 6 h placeholder for display'}
          )
        </p>
        <table className="mt-2 w-full min-w-[18rem] text-left text-xs">
          <thead>
            <tr className="border-b border-border text-muted-foreground">
              <th className="py-1 pr-2">Transition</th>
              <th className="py-1 pr-2">Hours</th>
              <th className="py-1">Weeks (ceil)</th>
            </tr>
          </thead>
          <tbody>
            {result.transitions.map((t) => (
              <tr key={t.label} className="border-b border-border/60">
                <td className="py-1.5 pr-2">
                  <span className="font-medium text-accent">{t.label}</span>
                  {t.examHint ? (
                    <span className="block text-[10px] text-muted-foreground">
                      {t.examHint}
                    </span>
                  ) : null}
                </td>
                <td className="py-1.5 pr-2 tabular-nums">{t.hours}</td>
                <td className="py-1.5 tabular-nums">
                  {t.weeksCeil != null ? t.weeksCeil : '—'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <figure className="rounded-xl border border-border bg-white px-3 py-3">
        <figcaption className="text-xs font-semibold text-accent">
          CEFR transition hours ({result.hourProfile})
        </figcaption>
        <svg
          viewBox="0 0 340 150"
          className="mt-2 h-auto w-full"
          role="img"
          aria-label="Bar chart of CEFR transition hour estimates"
        >
          {result.transitions.slice(0, 5).map((t, i) => {
            const y = 8 + i * 28;
            const w = (t.hours / maxH) * 220;
            return (
              <g key={t.label}>
                <text x="0" y={y + 12} fontSize="9" fill="#163c43">
                  {t.label}
                </text>
                <rect
                  x="70"
                  y={y}
                  width={Math.max(2, w)}
                  height="16"
                  rx="3"
                  fill="#0f766e"
                />
                <text x="74" y={y + 12} fontSize="9" fill="#fff">
                  {t.hours}h
                </text>
              </g>
            );
          })}
        </svg>
      </figure>

      {result.intensity.length > 0 ? (
        <figure className="rounded-xl border border-border bg-white px-3 py-3">
          <figcaption className="text-xs font-semibold text-accent">
            Intensity comparison (weeks to target)
          </figcaption>
          <svg
            viewBox="0 0 340 130"
            className="mt-2 h-auto w-full"
            role="img"
            aria-label="Bar chart comparing study intensity plans"
          >
            {result.intensity.map((row, i) => {
              const y = 8 + i * 28;
              const w = ((row.weeksCeil || 0) / maxW) * 200;
              return (
                <g key={row.name}>
                  <text x="0" y={y + 12} fontSize="9" fill="#163c43">
                    {row.name} ({row.weeklyHours}h)
                  </text>
                  <rect
                    x="110"
                    y={y}
                    width={Math.max(row.weeklyHours > 0 ? 2 : 0, w)}
                    height="16"
                    rx="3"
                    fill="#163c43"
                  />
                  <text x="114" y={y + 12} fontSize="9" fill="#fff">
                    {row.weeksCeil}w
                  </text>
                </g>
              );
            })}
          </svg>
        </figure>
      ) : null}

      {allocEntries.some(([, v]) => v > 0) ? (
        <figure className="rounded-xl border border-border bg-white px-3 py-3">
          <figcaption className="text-xs font-semibold text-accent">
            Weekly activity allocation (hours)
          </figcaption>
          <ul className="mt-2 grid grid-cols-2 gap-1 text-xs sm:grid-cols-3">
            {allocEntries.map(([k, v]) => (
              <li key={k} className="rounded-md border border-border px-2 py-1">
                <span className="capitalize text-muted-foreground">{k}</span>
                <span className="ml-1 font-semibold tabular-nums text-accent">
                  {roundN(v, 2)}h
                </span>
              </li>
            ))}
          </ul>
        </figure>
      ) : null}

      <ol className="space-y-1 rounded-xl border border-border px-3 py-3 text-[11px] text-foreground/90">
        {result.formulaSteps.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ol>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border bg-muted/15 px-3 py-2">
      <dt className="text-[11px] text-muted-foreground">{label}</dt>
      <dd className="text-sm font-semibold tabular-nums text-accent break-all">
        {value}
      </dd>
    </div>
  );
}
