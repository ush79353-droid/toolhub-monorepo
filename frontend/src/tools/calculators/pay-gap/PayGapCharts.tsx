import { COUNTRY_PAY_GAP_DATA } from '../gender-pay-gap/country-data';
import {
  US_2023_MEDIAN_EARNINGS,
  US_HISTORICAL_PAY_GAP,
  US_HISTORY_SOURCE,
} from './us-history';

const chartBox =
  'mt-4 rounded-xl border border-border bg-white px-3 py-4 sm:px-4';

export function UsHistoricalGapChart() {
  const points = US_HISTORICAL_PAY_GAP;
  const w = 560;
  const h = 220;
  const pad = { t: 16, r: 16, b: 36, l: 40 };
  const innerW = w - pad.l - pad.r;
  const innerH = h - pad.t - pad.b;
  const minY = 0;
  const maxY = 45;
  const minX = points[0]!.year;
  const maxX = points[points.length - 1]!.year;

  const x = (year: number) =>
    pad.l + ((year - minX) / (maxX - minX)) * innerW;
  const y = (gap: number) =>
    pad.t + (1 - (gap - minY) / (maxY - minY)) * innerH;

  const path = points
    .map(
      (p, i) =>
        `${i === 0 ? 'M' : 'L'} ${x(p.year).toFixed(1)} ${y(p.gapPercent).toFixed(1)}`
    )
    .join(' ');

  return (
    <div className={chartBox}>
      <p className="text-sm font-semibold text-accent">
        US unadjusted pay gap over time
      </p>
      <p className="mt-1 text-xs text-muted-foreground">
        Gap % = 100 − female-to-male median earnings ratio (full-time,
        year-round).
      </p>
      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="mt-3 h-auto w-full"
        role="img"
        aria-label="Line chart of US gender pay gap from 1960 to 2023"
      >
        {[0, 15, 30, 45].map((tick) => (
          <g key={tick}>
            <line
              x1={pad.l}
              x2={w - pad.r}
              y1={y(tick)}
              y2={y(tick)}
              stroke="#e2e8f0"
              strokeWidth={1}
            />
            <text
              x={pad.l - 6}
              y={y(tick) + 3}
              textAnchor="end"
              className="fill-slate-500"
              fontSize={10}
            >
              {tick}%
            </text>
          </g>
        ))}
        <path d={path} fill="none" stroke="#2563eb" strokeWidth={2.5} />
        {points.map((p) => (
          <circle
            key={p.year}
            cx={x(p.year)}
            cy={y(p.gapPercent)}
            r={3}
            fill="#2563eb"
          />
        ))}
        {[1960, 1980, 2000, 2023].map((year) => (
          <text
            key={year}
            x={x(year)}
            y={h - 12}
            textAnchor="middle"
            className="fill-slate-500"
            fontSize={10}
          >
            {year}
          </text>
        ))}
      </svg>
      <p className="mt-2 text-[11px] text-muted-foreground">{US_HISTORY_SOURCE}</p>
    </div>
  );
}

export function UsEarningsBarChart() {
  const { men, women, year, currency } = US_2023_MEDIAN_EARNINGS;
  const max = Math.max(men, women);
  const menPct = (men / max) * 100;
  const womenPct = (women / max) * 100;

  return (
    <div className={chartBox}>
      <p className="text-sm font-semibold text-accent">
        US median earnings comparison ({year})
      </p>
      <p className="mt-1 text-xs text-muted-foreground">
        Full-time, year-round workers · {currency} (2023 dollars)
      </p>
      <div className="mt-4 space-y-3">
        <div>
          <div className="mb-1 flex justify-between text-xs text-accent">
            <span>Men</span>
            <span className="tabular-nums">
              ${men.toLocaleString('en-US')}
            </span>
          </div>
          <div className="h-3 rounded-full bg-muted">
            <div
              className="h-3 rounded-full bg-sky-600"
              style={{ width: `${menPct}%` }}
            />
          </div>
        </div>
        <div>
          <div className="mb-1 flex justify-between text-xs text-accent">
            <span>Women</span>
            <span className="tabular-nums">
              ${women.toLocaleString('en-US')}
            </span>
          </div>
          <div className="h-3 rounded-full bg-muted">
            <div
              className="h-3 rounded-full bg-violet-500"
              style={{ width: `${womenPct}%` }}
            />
          </div>
        </div>
      </div>
      <p className="mt-3 text-[11px] text-muted-foreground">{US_HISTORY_SOURCE}</p>
    </div>
  );
}

export function CountryComparisonChart() {
  const rows = [...COUNTRY_PAY_GAP_DATA]
    .filter((c) => c.gapPercent != null)
    .sort((a, b) => (b.gapPercent ?? 0) - (a.gapPercent ?? 0))
    .slice(0, 12);
  const max = Math.max(...rows.map((r) => Math.abs(r.gapPercent ?? 0)), 1);

  return (
    <div className={chartBox}>
      <p className="text-sm font-semibold text-accent">
        OECD country gaps (largest 12 in this dataset)
      </p>
      <p className="mt-1 text-xs text-muted-foreground">
        Unadjusted full-time median gender wage gap · years vary by country
      </p>
      <ul className="mt-3 space-y-2">
        {rows.map((c) => {
          const gap = c.gapPercent ?? 0;
          const width = (Math.abs(gap) / max) * 100;
          return (
            <li key={c.id} className="text-xs">
              <div className="mb-0.5 flex justify-between text-accent">
                <span>
                  {c.name}{' '}
                  <span className="text-muted-foreground">({c.year})</span>
                </span>
                <span className="tabular-nums">{gap}%</span>
              </div>
              <div className="h-2 rounded-full bg-muted">
                <div
                  className={`h-2 rounded-full ${gap < 0 ? 'bg-emerald-500' : 'bg-amber-500'}`}
                  style={{ width: `${width}%` }}
                />
              </div>
            </li>
          );
        })}
      </ul>
      <p className="mt-3 text-[11px] text-muted-foreground">
        OECD Gender wage gap indicator · same dataset as the calculator country
        list
      </p>
    </div>
  );
}
