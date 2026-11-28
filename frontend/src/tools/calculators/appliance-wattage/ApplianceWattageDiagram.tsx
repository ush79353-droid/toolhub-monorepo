'use client';

import type { ApplianceWattageResult } from './types';

interface ApplianceWattageDiagramProps {
  result: ApplianceWattageResult | null;
}

export function ApplianceWattageDiagram({
  result,
}: ApplianceWattageDiagramProps) {
  const rows = result?.applianceResults ?? [];
  const max = Math.max(...rows.map((r) => r.monthlyKWh), 1);

  return (
    <div className="rounded-xl border border-border bg-white p-3">
      <p className="mb-2 text-[13px] font-semibold text-accent">
        Monthly energy by appliance
      </p>
      {rows.length === 0 ? (
        <p className="text-xs text-muted-foreground">No data yet</p>
      ) : (
        <svg
          viewBox={`0 0 240 ${Math.max(80, rows.length * 28 + 20)}`}
          className="mx-auto h-auto w-full max-w-[240px]"
          role="img"
          aria-label="Bar chart of monthly kilowatt-hours by appliance."
        >
          {rows.map((r, i) => {
            const y = 10 + i * 28;
            const w = (r.monthlyKWh / max) * 140;
            const hot = r.applianceId === result?.highestConsumerId;
            return (
              <g key={r.applianceId}>
                <text x="4" y={y + 12} fontSize="9" fill="#163c43">
                  {(r.name || 'App').slice(0, 10)}
                </text>
                <rect
                  x="70"
                  y={y}
                  width={Math.max(2, w)}
                  height="14"
                  rx="2"
                  fill={hot ? '#c45c26' : '#163c43'}
                  opacity={0.85}
                />
                <text
                  x={78 + Math.max(2, w)}
                  y={y + 11}
                  fontSize="8"
                  fill="#163c43"
                >
                  {r.monthlyKWh.toFixed(1)}
                </text>
              </g>
            );
          })}
        </svg>
      )}
      {result?.highestConsumerName ? (
        <p className="mt-2 text-xs text-muted-foreground">
          Highest: {result.highestConsumerName}
        </p>
      ) : null}
    </div>
  );
}
