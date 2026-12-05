'use client';

import { formatPopulation, formatRatio } from './calculation';
import type { DayPoint } from './types';

const HUMAN = '#2563eb';
const ZOMBIE = '#dc2626';
const EXPOSED = '#ca8a04';
const INFECT = '#ea580c';
const SUSCEPT = '#0ea5e9';

interface Props {
  points: DayPoint[];
  logScale?: boolean;
}

function safeLog(n: number): number {
  return Math.log10(Math.max(n, 1e-12));
}

function LineChart({
  points,
  series,
  ariaLabel,
  logScale = false,
  yFormat = formatPopulation,
}: {
  points: DayPoint[];
  series: { key: keyof DayPoint; color: string; label: string }[];
  ariaLabel: string;
  logScale?: boolean;
  yFormat?: (n: number) => string;
}) {
  if (points.length < 2) {
    return (
      <div className="flex h-44 items-center justify-center rounded-lg border border-dashed border-border bg-muted/10 text-sm text-muted-foreground">
        No simulation data
      </div>
    );
  }

  const width = 560;
  const height = 220;
  const padL = 56;
  const padR = 14;
  const padT = 16;
  const padB = 36;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const tMax = Math.max(...points.map((p) => p.day), 1);
  const rawMax = Math.max(
    ...points.flatMap((p) =>
      series.map((s) => {
        const v = p[s.key];
        return typeof v === 'number' && Number.isFinite(v) ? v : 0;
      })
    ),
    1
  );
  const yMin = logScale ? safeLog(1) : 0;
  const yMax = logScale ? safeLog(rawMax) : rawMax;

  const mapY = (v: number) => {
    const yv = logScale ? safeLog(Math.max(v, 0)) : Math.max(v, 0);
    const span = yMax - yMin || 1;
    return padT + plotH - ((yv - yMin) / span) * plotH;
  };
  const mapX = (t: number) => padL + (t / tMax) * plotW;

  const ticks = [0, 0.25, 0.5, 0.75, 1];

  return (
    <div className="space-y-2">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-auto w-full"
        role="img"
        aria-label={ariaLabel}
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
                {yFormat(val)}
              </text>
            </g>
          );
        })}
        {[0, 0.5, 1].map((t) => (
          <text
            key={t}
            x={mapX(t * tMax)}
            y={height - 10}
            textAnchor="middle"
            className="fill-muted-foreground"
            fontSize={10}
          >
            Day {Math.round(t * tMax)}
          </text>
        ))}
        {series.map((s) => {
          const poly = points
            .map((p) => {
              const raw = p[s.key];
              const v =
                typeof raw === 'number' && Number.isFinite(raw) ? raw : 0;
              return `${mapX(p.day).toFixed(1)},${mapY(v).toFixed(1)}`;
            })
            .join(' ');
          return (
            <polyline
              key={s.key}
              fill="none"
              stroke={s.color}
              strokeWidth={2}
              points={poly}
            />
          );
        })}
      </svg>
      <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
        {series.map((s) => (
          <span key={s.key} className="inline-flex items-center gap-1.5">
            <span
              className="inline-block h-2 w-3 rounded-sm"
              style={{ background: s.color }}
            />
            {s.label}
          </span>
        ))}
      </div>
    </div>
  );
}

export function HumanVsZombieChart({ points, logScale }: Props) {
  const last = points[points.length - 1];
  return (
    <LineChart
      points={points}
      logScale={logScale}
      ariaLabel={`Humans vs zombies. Day ${last?.day ?? 0}: humans ${formatPopulation(last?.humans ?? 0)}, zombies ${formatPopulation(last?.zombies ?? 0)}.`}
      series={[
        { key: 'humans', color: HUMAN, label: 'Humans (S+E+I)' },
        { key: 'zombies', color: ZOMBIE, label: 'Zombies' },
      ]}
    />
  );
}

export function InfectionProgressionChart({ points, logScale }: Props) {
  return (
    <LineChart
      points={points}
      logScale={logScale}
      ariaLabel="Infection progression by compartment"
      series={[
        { key: 'S', color: SUSCEPT, label: 'Susceptible' },
        { key: 'E', color: EXPOSED, label: 'Exposed' },
        { key: 'I', color: INFECT, label: 'Infectious' },
        { key: 'Z', color: ZOMBIE, label: 'Zombies' },
      ]}
    />
  );
}

export function DailyInfectionsChart({ points }: Props) {
  return (
    <LineChart
      points={points}
      ariaLabel="New infections and conversions per day"
      series={[
        { key: 'newInfections', color: EXPOSED, label: 'New infections' },
        { key: 'newConversions', color: ZOMBIE, label: 'New conversions' },
      ]}
    />
  );
}

export function RatioChart({ points }: Props) {
  // Map null ratios to 0 for display; legend notes n/a when humans = 0
  const mapped = points.map((p) => ({
    ...p,
    ratio: p.ratio == null ? 0 : p.ratio,
  }));
  const last = points[points.length - 1];
  return (
    <div className="space-y-1">
      <LineChart
        points={mapped}
        ariaLabel={`Zombie-to-human ratio. Final: ${formatRatio(last?.ratio ?? null)}.`}
        yFormat={(n) => (n >= 10 ? n.toFixed(0) : n.toFixed(2))}
        series={[{ key: 'ratio', color: ZOMBIE, label: 'Zombies per human' }]}
      />
      {last?.humans === 0 ? (
        <p className="text-xs text-muted-foreground">
          Ratio undefined when surviving humans reach zero (shown as 0 on chart).
        </p>
      ) : null}
    </div>
  );
}
