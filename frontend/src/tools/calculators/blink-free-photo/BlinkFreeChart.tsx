'use client';

import type { ChartPoint } from './types';

interface Props {
  points: ChartPoint[];
}

export function BlinkFreeChart({ points }: Props) {
  const usable = points.filter(
    (p) =>
      Number.isFinite(p.photosGood) &&
      Number.isFinite(p.photosBad) &&
      p.people >= 1,
  );
  if (usable.length < 2) {
    return (
      <p className="text-xs text-muted-foreground">
        Expand the chart range to at least two group sizes to plot lines.
      </p>
    );
  }

  const width = 560;
  const height = 240;
  const padL = 44;
  const padR = 14;
  const padT = 16;
  const padB = 40;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const minX = Math.min(...usable.map((p) => p.people));
  const maxX = Math.max(...usable.map((p) => p.people));
  const maxY = Math.max(
    1,
    ...usable.map((p) => Math.max(p.photosGood, p.photosBad)),
  );
  const minY = 0;

  const toX = (v: number) =>
    padL + ((v - minX) / Math.max(1, maxX - minX)) * plotW;
  const toY = (v: number) =>
    padT + plotH - ((v - minY) / Math.max(1, maxY - minY)) * plotH;

  const poly = (key: 'photosGood' | 'photosBad') =>
    usable
      .map((p) => `${toX(p.people).toFixed(1)},${toY(p[key]).toFixed(1)}`)
      .join(' ');

  const yTicks = Array.from({ length: 5 }, (_, i) =>
    Math.round((maxY * i) / 4),
  );
  const xTicks = [
    minX,
    Math.round((minX + maxX) / 2),
    maxX,
  ].filter((v, i, arr) => arr.indexOf(v) === i);

  return (
    <div
      className="space-y-2"
      role="img"
      aria-label="Line chart of photos needed versus number of people for good and bad light"
    >
      <svg viewBox={`0 0 ${width} ${height}`} className="h-auto w-full">
        {yTicks.map((y) => (
          <g key={`y-${y}`}>
            <line
              x1={padL}
              x2={width - padR}
              y1={toY(y)}
              y2={toY(y)}
              stroke="#e5e7eb"
              strokeWidth={1}
            />
            <text
              x={padL - 6}
              y={toY(y) + 3}
              textAnchor="end"
              className="fill-muted-foreground"
              fontSize={9}
            >
              {y}
            </text>
          </g>
        ))}
        {xTicks.map((x) => (
          <text
            key={`x-${x}`}
            x={toX(x)}
            y={height - 14}
            textAnchor="middle"
            className="fill-muted-foreground"
            fontSize={9}
          >
            {x}
          </text>
        ))}
        <polyline
          fill="none"
          stroke="#087E8B"
          strokeWidth={2.25}
          points={poly('photosGood')}
        />
        <polyline
          fill="none"
          stroke="#DC2626"
          strokeWidth={2.25}
          points={poly('photosBad')}
        />
        <text
          x={width / 2}
          y={height - 2}
          textAnchor="middle"
          className="fill-muted-foreground"
          fontSize={10}
        >
          Number of people
        </text>
        <text
          x={12}
          y={padT + 8}
          className="fill-muted-foreground"
          fontSize={10}
          transform={`rotate(-90 12 ${padT + 60})`}
        >
          Photos
        </text>
      </svg>
      <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-accent">
        <span className="inline-flex items-center gap-1.5">
          <span
            className="inline-block h-0.5 w-5 rounded bg-[#087E8B]"
            aria-hidden
          />
          Good light
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span
            className="inline-block h-0.5 w-5 rounded bg-[#DC2626]"
            aria-hidden
          />
          Bad light
        </span>
      </div>
      <p className="text-center text-xs text-muted-foreground">
        Photos needed for 99% blink-free probability vs group size
      </p>
    </div>
  );
}
