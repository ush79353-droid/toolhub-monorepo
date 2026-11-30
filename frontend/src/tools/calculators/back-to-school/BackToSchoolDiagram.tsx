'use client';

import { CATEGORIES, CATEGORY_LABELS, type BackToSchoolResult } from './types';
import { formatMoney, fmt } from './calculation';

const COLORS = [
  '#0d9488',
  '#2563eb',
  '#ca8a04',
  '#db2777',
  '#7c3aed',
] as const;

interface BackToSchoolDiagramProps {
  result: BackToSchoolResult;
}

export function BackToSchoolDiagram({ result }: BackToSchoolDiagramProps) {
  const c = result.currency;
  const maxCat = Math.max(...CATEGORIES.map((k) => result.categoryTotals[k]), 1);
  const budgetMax = Math.max(result.plannedBudget, result.totalCost, 1);

  let pieAccum = 0;
  const slices = CATEGORIES.map((cat, i) => {
    const value = result.categoryTotals[cat];
    const pct =
      result.totalCost > 0 ? (value / result.totalCost) * 100 : 0;
    const start = pieAccum;
    pieAccum += pct;
    return { cat, value, pct, start, color: COLORS[i]! };
  });

  const polar = (frac: number, r: number) => {
    const a = (frac / 100) * Math.PI * 2 - Math.PI / 2;
    return { x: 50 + r * Math.cos(a), y: 50 + r * Math.sin(a) };
  };

  return (
    <div className="space-y-4" aria-hidden={false}>
      <div>
        <p className="mb-2 text-xs font-medium text-muted-foreground">
          Category spending
        </p>
        <svg
          viewBox="0 0 320 140"
          className="h-auto w-full"
          role="img"
          aria-label="Bar chart of spending by category"
        >
          {CATEGORIES.map((cat, i) => {
            const v = result.categoryTotals[cat];
            const h = (v / maxCat) * 100;
            const x = 24 + i * 58;
            return (
              <g key={cat}>
                <rect
                  x={x}
                  y={110 - h}
                  width={40}
                  height={h}
                  fill={COLORS[i]}
                  rx={4}
                />
                <text
                  x={x + 20}
                  y={126}
                  textAnchor="middle"
                  className="fill-muted-foreground"
                  style={{ fontSize: 8 }}
                >
                  {CATEGORY_LABELS[cat].split(' ')[0]}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <p className="mb-2 text-xs font-medium text-muted-foreground">
            Budget distribution
          </p>
          {result.totalCost <= 0 ? (
            <p className="text-sm text-muted-foreground">
              No spending to chart yet.
            </p>
          ) : (
            <svg
              viewBox="0 0 100 100"
              className="mx-auto h-36 w-36"
              role="img"
              aria-label="Doughnut chart of category share"
            >
              {slices.map((s) => {
                if (s.pct <= 0) return null;
                const end = s.start + s.pct;
                const large = s.pct > 50 ? 1 : 0;
                const p0 = polar(s.start, 40);
                const p1 = polar(end, 40);
                const d = `M 50 50 L ${p0.x} ${p0.y} A 40 40 0 ${large} 1 ${p1.x} ${p1.y} Z`;
                return <path key={s.cat} d={d} fill={s.color} />;
              })}
              <circle cx={50} cy={50} r={22} fill="white" />
            </svg>
          )}
        </div>

        <div>
          <p className="mb-2 text-xs font-medium text-muted-foreground">
            Budget vs spending
          </p>
          <svg
            viewBox="0 0 220 80"
            className="h-auto w-full"
            role="img"
            aria-label="Planned budget versus estimated spending"
          >
            <rect
              x={10}
              y={16}
              width={(result.plannedBudget / budgetMax) * 160}
              height={18}
              fill="#94a3b8"
              rx={3}
            />
            <text x={175} y={29} style={{ fontSize: 9 }} className="fill-accent">
              Budget
            </text>
            <rect
              x={10}
              y={46}
              width={(result.totalCost / budgetMax) * 160}
              height={18}
              fill="#0d9488"
              rx={3}
            />
            <text x={175} y={59} style={{ fontSize: 9 }} className="fill-accent">
              Spend
            </text>
          </svg>
          {result.currentSavings > 0 || result.savingsRequired > 0 ? (
            <p className="mt-2 text-xs text-muted-foreground">
              Savings on hand {formatMoney(result.currentSavings, c)} · still
              need {formatMoney(result.savingsRequired, c)}
            </p>
          ) : null}
        </div>
      </div>

      <table className="w-full min-w-[280px] border-collapse text-left text-xs">
        <caption className="sr-only">Category totals and shares</caption>
        <thead>
          <tr className="border-b border-border text-muted-foreground">
            <th className="py-1.5 pr-2 font-medium">Category</th>
            <th className="py-1.5 pr-2 font-medium">Total</th>
            <th className="py-1.5 font-medium">Share</th>
          </tr>
        </thead>
        <tbody>
          {CATEGORIES.map((cat, i) => (
            <tr key={cat} className="border-b border-border/60">
              <td className="py-1.5 pr-2">
                <span
                  className="mr-1.5 inline-block h-2 w-2 rounded-sm"
                  style={{ background: COLORS[i] }}
                />
                {CATEGORY_LABELS[cat]}
              </td>
              <td className="py-1.5 pr-2 tabular-nums">
                {formatMoney(result.categoryTotals[cat], c)}
              </td>
              <td className="py-1.5 tabular-nums">
                {result.categoryPercents[cat] == null
                  ? '—'
                  : `${fmt(result.categoryPercents[cat]!, 1)}%`}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
