'use client';

import { formatLengthDisplay, formatRange } from './calculation';
import { DeskHeightDiagram } from './DeskHeightDiagram';
import type {
  DeskHeightInput,
  DeskHeightResult,
  HeightUnitMode,
} from './types';

interface Props {
  input: DeskHeightInput;
  result: DeskHeightResult | null;
}

export function DeskHeightResults({ input, result }: Props) {
  if (!result) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground">
        Enter a valid height to see workstation estimates.
      </div>
    );
  }

  const mode: HeightUnitMode = input.unitMode;

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-border bg-gradient-to-br from-muted/40 to-white px-4 py-4 sm:px-5">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Recommended workstation setup
        </p>
        <p className="mt-1 text-sm text-accent">
          Position:{' '}
          <span className="font-semibold capitalize">{result.position}</span>
          {' · '}
          Height {formatLengthDisplay(result.statureCm, mode)}
        </p>

        <dl className="mt-3 grid gap-2 sm:grid-cols-2">
          {result.chair ? (
            <Metric
              label="Chair height"
              value={formatRange(result.chair, mode)}
            />
          ) : null}
          <Metric label="Desk height" value={formatRange(result.desk, mode)} />
          <Metric
            label="Monitor top"
            value={formatRange(result.monitorTop, mode)}
          />
          <Metric
            label="Elbow (floor)"
            value={formatRange(result.elbowFloor, mode)}
          />
        </dl>

        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
          {result.footNote}
        </p>
      </div>

      <DeskHeightDiagram result={result} />

      <div className="rounded-xl border border-border bg-white px-3 py-3">
        <p className="text-sm font-semibold text-accent">Ergonomic setup tips</p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-xs leading-relaxed text-foreground/90">
          {result.postureTips.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>

      {result.deskFit ? (
        <div className="rounded-xl border border-border bg-muted/15 px-3 py-3 text-sm text-accent">
          <p className="font-semibold">Desk fit check</p>
          <p className="mt-1 text-xs leading-relaxed text-foreground/90">
            {result.deskFit.message}
          </p>
        </div>
      ) : null}

      {input.viewingDistanceCm.trim() !== '' ||
      input.monitorVisibleCm.trim() !== '' ? (
        <p className="text-xs text-muted-foreground">
          Viewing distance / monitor size fields are planning notes—comfort
          varies with glasses, multi-monitor setups, and visual needs. A common
          starting distance is roughly an arm’s length.
        </p>
      ) : null}

      <ol className="space-y-1 rounded-xl border border-border bg-white px-3 py-3 text-xs text-foreground/90">
        {result.formulaSteps.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ol>

      {result.warnings.length > 0 ? (
        <ul className="space-y-1 text-xs text-amber-800">
          {result.warnings.map((w) => (
            <li key={w}>{w}</li>
          ))}
        </ul>
      ) : null}

      <p className="text-[11px] leading-relaxed text-muted-foreground">
        {result.modelNote}
      </p>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border bg-muted/15 px-3 py-2">
      <dt className="text-[11px] text-muted-foreground">{label}</dt>
      <dd className="text-xs font-semibold leading-snug text-accent">{value}</dd>
    </div>
  );
}
