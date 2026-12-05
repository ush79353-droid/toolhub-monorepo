'use client';

import type { PlotMode, SweepPoint } from './types';

const REAL = '#2563eb';
const IMAG = '#dc2626';
const MAG = '#0d9488';
const PHASE = '#7c3aed';

interface Props {
  points: SweepPoint[];
  mode: PlotMode;
  designHz: number;
}

function formatFreq(hz: number): string {
  if (hz >= 1e9) return `${(hz / 1e9).toFixed(2)} GHz`;
  if (hz >= 1e6) return `${(hz / 1e6).toFixed(1)} MHz`;
  if (hz >= 1e3) return `${(hz / 1e3).toFixed(1)} kHz`;
  return `${hz.toFixed(0)} Hz`;
}

export function ImpedanceMatchingChart({ points, mode, designHz }: Props) {
  if (points.length < 2) {
    return (
      <div className="flex h-44 items-center justify-center rounded-lg border border-dashed border-border bg-muted/10 text-sm text-muted-foreground">
        No plot data
      </div>
    );
  }

  const width = 560;
  const height = 220;
  const padL = 52;
  const padR = 14;
  const padT = 16;
  const padB = 36;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const series: { key: keyof SweepPoint; color: string; label: string }[] =
    mode === 'real-imag'
      ? [
          { key: 'real', color: REAL, label: 'Real' },
          { key: 'imag', color: IMAG, label: 'Imag' },
        ]
      : mode === 'real'
        ? [{ key: 'real', color: REAL, label: 'Real' }]
        : mode === 'imag'
          ? [{ key: 'imag', color: IMAG, label: 'Imag' }]
          : mode === 'mag'
            ? [{ key: 'mag', color: MAG, label: '|Z|' }]
            : [{ key: 'phaseDeg', color: PHASE, label: 'Phase (°)' }];

  const vals = points.flatMap((p) =>
    series.map((s) => {
      const v = p[s.key];
      return typeof v === 'number' && Number.isFinite(v) ? v : 0;
    })
  );
  let yMin = Math.min(...vals, 0);
  let yMax = Math.max(...vals, 0);
  if (yMax - yMin < 1e-9) {
    yMin -= 1;
    yMax += 1;
  }
  const pad = (yMax - yMin) * 0.08;
  yMin -= pad;
  yMax += pad;

  const f0 = points[0]!.freqHz;
  const f1 = points[points.length - 1]!.freqHz;

  const mapX = (f: number) => padL + ((f - f0) / (f1 - f0 || 1)) * plotW;
  const mapY = (v: number) =>
    padT + plotH - ((v - yMin) / (yMax - yMin || 1)) * plotH;

  const pathFor = (key: keyof SweepPoint) =>
    points
      .map((p, i) => {
        const v = p[key];
        const n = typeof v === 'number' ? v : 0;
        return `${i === 0 ? 'M' : 'L'}${mapX(p.freqHz)} ${mapY(n)}`;
      })
      .join(' ');

  const zeroY = mapY(0);
  const designX = mapX(designHz);

  return (
    <div className="space-y-2">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-auto w-full"
        role="img"
        aria-label="Impedance frequency response"
      >
        {[0, 0.25, 0.5, 0.75, 1].map((t) => {
          const y = padT + plotH * (1 - t);
          const val = yMin + t * (yMax - yMin);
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
                fontSize={10}
              >
                {val.toFixed(1)}
              </text>
            </g>
          );
        })}
        {yMin < 0 && yMax > 0 ? (
          <line
            x1={padL}
            x2={width - padR}
            y1={zeroY}
            y2={zeroY}
            stroke="#94a3b8"
            strokeWidth={1}
            strokeDasharray="4 3"
          />
        ) : null}
        <line
          x1={designX}
          x2={designX}
          y1={padT}
          y2={padT + plotH}
          stroke="#94a3b8"
          strokeWidth={1}
          strokeDasharray="3 3"
        />
        {series.map((s) => (
          <path
            key={s.key}
            d={pathFor(s.key)}
            fill="none"
            stroke={s.color}
            strokeWidth={2}
          />
        ))}
        <text
          x={padL}
          y={height - 8}
          className="fill-muted-foreground"
          fontSize={10}
        >
          {formatFreq(f0)}
        </text>
        <text
          x={width - padR}
          y={height - 8}
          textAnchor="end"
          className="fill-muted-foreground"
          fontSize={10}
        >
          {formatFreq(f1)}
        </text>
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
        <span>Dashed: design f</span>
      </div>
    </div>
  );
}
