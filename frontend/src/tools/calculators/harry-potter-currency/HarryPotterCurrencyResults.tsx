'use client';

import type { HarryPotterCurrencyResult } from './types';

interface Props {
  result: HarryPotterCurrencyResult | null;
}

export function HarryPotterCurrencyResults({ result }: Props) {
  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground"
        aria-live="polite"
      >
        Enter nonnegative whole coin counts to see totals and a normalized
        Galleon–Sickle–Knut breakdown.
      </div>
    );
  }

  const n = result.normalized;

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-xl border border-accent/30 bg-accent/5 px-4 py-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Your wizarding money
        </p>
        <p className="mt-1 text-lg font-semibold text-accent sm:text-xl">
          {result.displayNormalized}
        </p>
        <div
          className="mt-3 flex flex-wrap gap-3"
          aria-label="Simple coin markers"
        >
          <CoinChip label="G" count={n.galleons.toString()} title="Galleons" />
          <CoinChip label="S" count={n.sickles.toString()} title="Sickles" />
          <CoinChip label="K" count={n.knuts.toString()} title="Knuts" />
        </div>
      </div>

      <div className="grid gap-2 sm:grid-cols-3">
        <Metric
          label="Total Knuts"
          value={result.totalKnuts.toString()}
          hint="Exact integer base unit"
        />
        <Metric
          label="Total Sickles"
          value={result.totalSicklesExact}
          hint={`≈ ${result.totalSicklesApprox} (display only)`}
        />
        <Metric
          label="Total Galleons"
          value={result.totalGalleonsExact}
          hint={`≈ ${result.totalGalleonsApprox} (display only)`}
        />
      </div>

      <div className="rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4">
        <p className="text-sm font-semibold text-accent">Conversion breakdown</p>
        <ul className="mt-2 space-y-1 text-xs text-muted-foreground sm:text-sm">
          {result.breakdownLines.map((line) => (
            <li key={line} className="font-mono leading-relaxed">
              {line}
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-muted-foreground">{result.modelNote}</p>
      </div>

      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full min-w-[20rem] text-left text-sm">
          <caption className="sr-only">
            Exact wizarding currency conversion ratios
          </caption>
          <thead className="bg-muted/40 text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th scope="col" className="px-3 py-2 font-medium">
                Currency
              </th>
              <th scope="col" className="px-3 py-2 font-medium">
                In Sickles
              </th>
              <th scope="col" className="px-3 py-2 font-medium">
                In Knuts
              </th>
              <th scope="col" className="px-3 py-2 font-medium">
                In Galleons
              </th>
            </tr>
          </thead>
          <tbody className="text-accent">
            <tr className="border-t border-border">
              <th scope="row" className="px-3 py-2 font-medium">
                1 Galleon
              </th>
              <td className="px-3 py-2">17</td>
              <td className="px-3 py-2">493</td>
              <td className="px-3 py-2">1</td>
            </tr>
            <tr className="border-t border-border">
              <th scope="row" className="px-3 py-2 font-medium">
                1 Sickle
              </th>
              <td className="px-3 py-2">1</td>
              <td className="px-3 py-2">29</td>
              <td className="px-3 py-2">1/17</td>
            </tr>
            <tr className="border-t border-border">
              <th scope="row" className="px-3 py-2 font-medium">
                1 Knut
              </th>
              <td className="px-3 py-2">1/29</td>
              <td className="px-3 py-2">1</td>
              <td className="px-3 py-2">1/493</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Metric({
  label,
  value,
  hint,
}: {
  label: string;
  value: string;
  hint: string;
}) {
  return (
    <div className="rounded-xl border border-border bg-white px-3 py-3">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-0.5 break-all text-base font-semibold text-accent">
        {value}
      </p>
      <p className="mt-1 text-[11px] text-muted-foreground">{hint}</p>
    </div>
  );
}

function CoinChip({
  label,
  count,
  title,
}: {
  label: string;
  count: string;
  title: string;
}) {
  return (
    <span
      title={title}
      className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-2.5 py-1 text-xs font-medium text-accent"
    >
      <span
        className="flex h-6 w-6 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-white"
        aria-hidden
      >
        {label}
      </span>
      <span>
        {count} {title}
      </span>
    </span>
  );
}
