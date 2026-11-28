'use client';

import { useState } from 'react';
import { formatVolumeDisplay } from './calculation';
import {
  CONVENTION_LABELS,
  type DilutionRatioResult,
} from './types';

interface DilutionRatioResultsProps {
  result: DilutionRatioResult | null;
}

function MixtureBar({ pc }: { pc: number }) {
  const c = Math.min(100, Math.max(0, pc));
  const s = 100 - c;
  return (
    <div className="space-y-1.5">
      <div
        className="flex h-4 overflow-hidden rounded-full border border-border"
        role="img"
        aria-label={`Concentrate ${c.toFixed(1)} percent, solvent ${s.toFixed(1)} percent`}
      >
        <div
          className="bg-accent transition-[width]"
          style={{ width: `${c}%` }}
        />
        <div
          className="bg-sky-300 transition-[width]"
          style={{ width: `${s}%` }}
        />
      </div>
      <div className="flex justify-between text-[11px] text-muted-foreground">
        <span>Concentrate {c.toFixed(1)}%</span>
        <span>Solvent {s.toFixed(1)}%</span>
      </div>
    </div>
  );
}

function Doughnut({ pc }: { pc: number }) {
  const c = Math.min(100, Math.max(0, pc));
  const r = 36;
  const circ = 2 * Math.PI * r;
  const cLen = (c / 100) * circ;
  return (
    <svg viewBox="0 0 100 100" className="mx-auto h-28 w-28" aria-hidden>
      <circle
        cx="50"
        cy="50"
        r={r}
        fill="none"
        stroke="#e2e8f0"
        strokeWidth="14"
      />
      <circle
        cx="50"
        cy="50"
        r={r}
        fill="none"
        stroke="var(--accent, #163c43)"
        strokeWidth="14"
        strokeDasharray={`${cLen} ${circ - cLen}`}
        strokeLinecap="butt"
        transform="rotate(-90 50 50)"
      />
      <text
        x="50"
        y="52"
        textAnchor="middle"
        className="fill-accent text-[11px] font-semibold"
      >
        {c.toFixed(0)}%
      </text>
    </svg>
  );
}

function downloadChartCsv(result: DilutionRatioResult) {
  const rows = [
    ['Ratio', 'Concentrate', 'Solvent', CONVENTION_LABELS[result.convention]],
    ...result.chart.map((r) => [
      r.ratio,
      r.concentrateDisplay,
      r.solventDisplay,
      '',
    ]),
  ];
  const csv = rows.map((r) => r.map((c) => `"${c}"`).join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'dilution-ratio-chart.csv';
  a.click();
  URL.revokeObjectURL(url);
}

export function DilutionRatioResults({ result }: DilutionRatioResultsProps) {
  const [showSteps, setShowSteps] = useState(false);
  const [showChart, setShowChart] = useState(true);
  const [showDonut, setShowDonut] = useState(false);

  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground"
        role="status"
      >
        Enter valid volumes and a dilution ratio to see concentrate, solvent,
        and mixing results.
      </div>
    );
  }

  const unit = result.volumeUnit;

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-xl border border-border bg-muted/15 px-4 py-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Mixture summary
        </p>
        <p className="mt-1 text-lg font-semibold text-accent sm:text-xl">
          {formatVolumeDisplay(result.concentrateVolumeLiters, unit)} concentrate
          {' + '}
          {formatVolumeDisplay(result.solventVolumeLiters, unit)} solvent
        </p>
        <p className="mt-1 text-sm text-accent">
          = {formatVolumeDisplay(result.finalVolumeLiters, unit)} final ·{' '}
          {CONVENTION_LABELS[result.convention]} {result.concentrateParts}:
          {result.otherParts}
        </p>
      </div>

      <MixtureBar pc={result.concentratePercentage} />

      <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-muted-foreground">
        <input
          type="checkbox"
          checked={showDonut}
          onChange={(e) => setShowDonut(e.target.checked)}
          className="accent-primary"
        />
        Show doughnut chart
      </label>
      {showDonut ? <Doughnut pc={result.concentratePercentage} /> : null}

      <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
        <div>
          <dt className="text-xs text-muted-foreground">Concentrate %</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {result.concentratePercentage.toFixed(2)}%
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Solvent %</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {result.solventPercentage.toFixed(2)}%
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Dilution factor (Vf/Vc)</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {result.dilutionFactor.toFixed(4)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Concentrate : solvent</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {result.concentrateToSolventRatio}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Concentrate : final</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {result.concentrateToFinalRatio}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Simplified c:s</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {result.simplifiedConcentrateToSolvent}
          </dd>
        </div>
      </dl>

      <div className="rounded-xl border border-border bg-white px-4 py-3">
        <p className="text-sm font-semibold text-accent">Mixing instructions</p>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-xs text-muted-foreground sm:text-sm">
          {result.mixingSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </div>

      <p className="text-xs leading-relaxed text-muted-foreground">
        {result.explanation}
      </p>

      {result.warnings.length > 0 ? (
        <ul className="space-y-1 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
          {result.warnings.map((w) => (
            <li key={w}>{w}</li>
          ))}
        </ul>
      ) : null}

      <button
        type="button"
        className="text-xs font-medium text-primary underline"
        onClick={() => setShowSteps((s) => !s)}
      >
        {showSteps ? 'Hide' : 'Show'} calculation steps
      </button>
      {showSteps ? (
        <ol className="list-decimal space-y-1 pl-5 text-xs text-muted-foreground">
          {result.formulaSteps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      ) : null}

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          className="text-xs font-medium text-primary underline"
          onClick={() => setShowChart((s) => !s)}
        >
          {showChart ? 'Hide' : 'Show'} dilution chart
        </button>
        {showChart && result.chart.length > 0 ? (
          <button
            type="button"
            className="text-xs font-medium text-primary underline"
            onClick={() => downloadChartCsv(result)}
          >
            Download chart CSV
          </button>
        ) : null}
      </div>

      {showChart && result.chart.length > 0 ? (
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="min-w-full text-left text-xs sm:text-sm">
            <caption className="border-b border-border bg-muted/20 px-3 py-2 text-left text-xs text-muted-foreground">
              Reference for {CONVENTION_LABELS[result.convention]} (chart volume)
            </caption>
            <thead className="bg-muted/30 text-accent">
              <tr>
                <th className="px-3 py-2 font-semibold">Ratio</th>
                <th className="px-3 py-2 font-semibold">Concentrate</th>
                <th className="px-3 py-2 font-semibold">Solvent</th>
              </tr>
            </thead>
            <tbody>
              {result.chart.map((row) => (
                <tr key={row.ratio} className="border-t border-border">
                  <td className="px-3 py-1.5 tabular-nums">{row.ratio}</td>
                  <td className="px-3 py-1.5 tabular-nums">
                    {row.concentrateDisplay}
                  </td>
                  <td className="px-3 py-1.5 tabular-nums">
                    {row.solventDisplay}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </div>
  );
}
