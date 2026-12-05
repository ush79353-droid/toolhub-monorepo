'use client';

import { formatPopulation, formatYears } from './calculation';
import type { SimPoint } from './types';

const HUMAN = '#2563eb';
const VAMPIRE = '#dc2626';
const CROSS = '#ca8a04';

interface ChartProps {
  points: SimPoint[];
  crossoverYear: number | null;
  logScale?: boolean;
}

function safeLog(n: number): number {
  return Math.log10(Math.max(n, 1e-12));
}

export function PopulationOverTimeChart({
  points,
  crossoverYear,
  logScale = false,
}: ChartProps) {
  if (points.length < 2) {
    return (
      <div className="flex h-48 items-center justify-center rounded-lg border border-dashed border-border bg-muted/10 text-sm text-muted-foreground">
        No simulation data
      </div>
    );
  }

  const width = 560;
  const height = 240;
  const padL = 56;
  const padR = 14;
  const padT = 16;
  const padB = 40;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const tMax = Math.max(...points.map((p) => p.t), 1e-9);
  const rawMax = Math.max(...points.flatMap((p) => [p.H, p.V]), 1);
  const yMin = logScale ? safeLog(1) : 0;
  const yMax = logScale ? safeLog(rawMax) : rawMax;

  const mapY = (v: number) => {
    const yv = logScale ? safeLog(v) : v;
    const span = yMax - yMin || 1;
    return padT + plotH - ((yv - yMin) / span) * plotH;
  };
  const mapX = (t: number) => padL + (t / tMax) * plotW;

  const humanPoly = points
    .map((p) => `${mapX(p.t).toFixed(1)},${mapY(p.H).toFixed(1)}`)
    .join(' ');
  const vampPoly = points
    .map((p) => `${mapX(p.t).toFixed(1)},${mapY(p.V).toFixed(1)}`)
    .join(' ');

  const crossX =
    crossoverYear != null && crossoverYear >= 0 && crossoverYear <= tMax
      ? mapX(crossoverYear)
      : null;

  const ticks = [0, 0.25, 0.5, 0.75, 1];

  return (
    <div className="space-y-2">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-auto w-full"
        role="img"
        aria-label={`Population over time. Humans end near ${formatPopulation(points[points.length - 1]!.H)}; vampires near ${formatPopulation(points[points.length - 1]!.V)}.`}
      >
        {ticks.map((t) => {
          const y = padT + plotH * (1 - t);
          const val = logScale
            ? Math.pow(10, yMin + t * (yMax - yMin))
            : t * rawMax;
          return (
            <g key={t}>
              <line
                x1={padL}
                x2={width - padR}
                y1={y}
                y2={y}
                stroke="#e5e7eb"
                strokeWidth={1}
              />
              <text
                x={padL - 6}
                y={y + 3}
                textAnchor="end"
                className="fill-muted-foreground"
                fontSize={9}
              >
                {formatPopulation(val)}
              </text>
            </g>
          );
        })}
        {[0, 0.5, 1].map((t) => (
          <text
            key={t}
            x={mapX(t * tMax)}
            y={height - 12}
            textAnchor="middle"
            className="fill-muted-foreground"
            fontSize={10}
          >
            {formatYears(t * tMax)}
          </text>
        ))}
        {crossX != null ? (
          <line
            x1={crossX}
            x2={crossX}
            y1={padT}
            y2={padT + plotH}
            stroke={CROSS}
            strokeWidth={1.5}
            strokeDasharray="4 3"
          />
        ) : null}
        <polyline fill="none" stroke={HUMAN} strokeWidth={2.5} points={humanPoly} />
        <polyline fill="none" stroke={VAMPIRE} strokeWidth={2.5} points={vampPoly} />
      </svg>
      <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <span
            className="inline-block h-2.5 w-2.5 rounded-full"
            style={{ background: HUMAN }}
          />
          Humans
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span
            className="inline-block h-2.5 w-2.5 rounded-full"
            style={{ background: VAMPIRE }}
          />
          Vampires
        </span>
        {crossoverYear != null ? (
          <span className="inline-flex items-center gap-1.5">
            <span
              className="inline-block h-2.5 w-0.5"
              style={{ background: CROSS }}
            />
            Crossover ~{formatYears(crossoverYear)}
          </span>
        ) : (
          <span>No crossover in this window</span>
        )}
      </div>
    </div>
  );
}

/** Proportion of total population that is vampire vs human over time. */
export function PopulationProportionChart({
  points,
  crossoverYear,
}: Omit<ChartProps, 'logScale'>) {
  if (points.length < 2) {
    return (
      <div className="flex h-40 items-center justify-center rounded-lg border border-dashed border-border bg-muted/10 text-sm text-muted-foreground">
        No simulation data
      </div>
    );
  }

  const width = 560;
  const height = 200;
  const padL = 48;
  const padR = 14;
  const padT = 14;
  const padB = 36;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const tMax = Math.max(...points.map((p) => p.t), 1e-9);

  const mapX = (t: number) => padL + (t / tMax) * plotW;
  const mapY = (share: number) => padT + plotH - share * plotH;

  const humanPoly = points
    .map((p) => {
      const tot = p.H + p.V;
      const share = tot > 0 ? p.H / tot : 0.5;
      return `${mapX(p.t).toFixed(1)},${mapY(share).toFixed(1)}`;
    })
    .join(' ');
  const vampPoly = points
    .map((p) => {
      const tot = p.H + p.V;
      const share = tot > 0 ? p.V / tot : 0.5;
      return `${mapX(p.t).toFixed(1)},${mapY(share).toFixed(1)}`;
    })
    .join(' ');

  const crossX =
    crossoverYear != null && crossoverYear >= 0 && crossoverYear <= tMax
      ? mapX(crossoverYear)
      : null;

  return (
    <div className="space-y-2">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-auto w-full"
        role="img"
        aria-label="Share of total population that is human versus vampire over time."
      >
        {[0, 0.5, 1].map((t) => {
          const y = mapY(t);
          return (
            <g key={t}>
              <line
                x1={padL}
                x2={width - padR}
                y1={y}
                y2={y}
                stroke="#e5e7eb"
                strokeWidth={1}
              />
              <text
                x={padL - 6}
                y={y + 3}
                textAnchor="end"
                className="fill-muted-foreground"
                fontSize={9}
              >
                {(t * 100).toFixed(0)}%
              </text>
            </g>
          );
        })}
        {crossX != null ? (
          <line
            x1={crossX}
            x2={crossX}
            y1={padT}
            y2={padT + plotH}
            stroke={CROSS}
            strokeWidth={1.5}
            strokeDasharray="4 3"
          />
        ) : null}
        <polyline fill="none" stroke={HUMAN} strokeWidth={2.5} points={humanPoly} />
        <polyline fill="none" stroke={VAMPIRE} strokeWidth={2.5} points={vampPoly} />
        <text
          x={padL + plotW / 2}
          y={height - 10}
          textAnchor="middle"
          className="fill-muted-foreground"
          fontSize={10}
        >
          Time (years)
        </text>
      </svg>
      <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <span
            className="inline-block h-2.5 w-2.5 rounded-full"
            style={{ background: HUMAN }}
          />
          Human share of total
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span
            className="inline-block h-2.5 w-2.5 rounded-full"
            style={{ background: VAMPIRE }}
          />
          Vampire share of total
        </span>
      </div>
    </div>
  );
}
