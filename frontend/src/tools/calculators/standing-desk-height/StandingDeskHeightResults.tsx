'use client';

import type { StandingDeskHeightResult } from './types';

interface Props {
  result: StandingDeskHeightResult | null;
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="font-semibold text-accent">{value}</dd>
    </div>
  );
}

function WorkstationSvg({
  deskCm,
  isEstimate,
}: {
  deskCm: number;
  isEstimate: boolean;
}) {
  return (
    <svg
      viewBox="0 0 320 220"
      className="h-auto w-full max-w-md"
      role="img"
      aria-label={`Workstation diagram showing approximate desk height ${deskCm} cm${isEstimate ? ' (estimate)' : ' (measured elbow)'}.`}
    >
      <rect x="0" y="0" width="320" height="220" fill="#f8faf9" rx="12" />
      <line x1="20" y1="190" x2="300" y2="190" stroke="#163c43" strokeWidth="2" />
      <text x="24" y="208" fill="#64748b" fontSize="10">
        Floor
      </text>
      {/* person stick */}
      <circle cx="90" cy="70" r="12" fill="none" stroke="#163c43" strokeWidth="2" />
      <line x1="90" y1="82" x2="90" y2="130" stroke="#163c43" strokeWidth="2" />
      <line x1="90" y1="100" x2="130" y2="110" stroke="#163c43" strokeWidth="2" />
      <line x1="90" y1="100" x2="70" y2="115" stroke="#163c43" strokeWidth="2" />
      <line x1="90" y1="130" x2="75" y2="175" stroke="#163c43" strokeWidth="2" />
      <line x1="90" y1="130" x2="105" y2="175" stroke="#163c43" strokeWidth="2" />
      {/* desk */}
      <rect
        x="130"
        y="108"
        width="140"
        height="8"
        fill="#2a6f7a"
        rx="2"
      />
      <line x1="145" y1="116" x2="145" y2="190" stroke="#163c43" strokeWidth="3" />
      <line x1="255" y1="116" x2="255" y2="190" stroke="#163c43" strokeWidth="3" />
      {/* keyboard / mouse */}
      <rect x="150" y="100" width="50" height="6" fill="#a8d0d6" rx="1" />
      <circle cx="220" cy="103" r="4" fill="#7eb8c0" />
      {/* monitor */}
      <rect x="175" y="55" width="70" height="45" fill="none" stroke="#163c43" strokeWidth="2" />
      <line x1="210" y1="100" x2="210" y2="108" stroke="#163c43" strokeWidth="2" />
      <text x="140" y="100" fill="#163c43" fontSize="9" fontWeight="600">
        Desk ≈ {deskCm} cm
      </text>
      <text x="140" y="40" fill="#64748b" fontSize="9">
        {isEstimate ? 'Estimated elbow start' : 'Measured elbow start'}
      </text>
      <text x="24" y="100" fill="#64748b" fontSize="9">
        Elbow
      </text>
    </svg>
  );
}

export function StandingDeskHeightResults({ result }: Props) {
  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground"
        role="status"
      >
        Enter your measurements to see a starting desk height and optional
        calorie estimates.
      </div>
    );
  }

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-xl border border-border bg-muted/10 px-4 py-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Recommended standing desk height
        </p>
        <p className="mt-1 text-3xl font-bold tracking-tight text-accent">
          {result.standingDeskCm} cm
        </p>
        <p className="text-sm text-accent">
          {result.standingDeskIn} in · {result.standingFeetInches.feet} ft{' '}
          {result.standingFeetInches.inches} in
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Suggested range {result.standingRangeLowCm}–{result.standingRangeHighCm}{' '}
          cm ·{' '}
          {result.standingIsEstimate
            ? 'Estimated elbow method'
            : 'Measured elbow method'}
        </p>
      </div>

      <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 text-sm sm:grid-cols-2">
        <Metric label="Stature used" value={`${result.adjustedStatureCm} cm`} />
        {result.sittingDeskCm != null ? (
          <Metric
            label="Sitting desk start"
            value={`${result.sittingDeskCm} cm`}
          />
        ) : (
          <Metric label="Method" value={result.standingMethod} />
        )}
      </dl>

      {result.totalStandingKcal != null ? (
        <div className="rounded-xl border border-border bg-white px-4 py-3 text-sm">
          <p className="text-xs font-semibold text-accent">
            Calories burned standing
          </p>
          <p className="mt-1 text-2xl font-bold text-accent">
            {result.totalStandingKcal} kcal
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Which is… about {result.additionalStandingKcal} kcal more than
            sitting for the same time ({result.estimatedSittingKcal} kcal at{' '}
            {result.sittingMet} MET). Standing assumptions: {result.standingMet}{' '}
            MET × {result.weightKg} kg × {result.hoursStanding} h. Total standing
            expenditure is not the same as “extra” calories.
          </p>
          {result.kcalPerHour != null ? (
            <p className="mt-1 text-xs text-muted-foreground">
              ≈ {result.kcalPerHour} kcal/hour standing
            </p>
          ) : null}
        </div>
      ) : null}

      {result.schedule ? (
        <div className="rounded-xl border border-border bg-white px-4 py-3 text-xs text-muted-foreground">
          <p className="font-semibold text-accent">Workday schedule</p>
          <ul className="mt-1 list-inside list-disc">
            <li>
              Sit {result.schedule.sittingHours} h · stand{' '}
              {result.schedule.standingHours} h · breaks{' '}
              {result.schedule.breakHours} h
            </li>
            <li>
              Estimated mixed expenditure {result.schedule.totalKcal} kcal vs
              sitting-only {result.schedule.sittingOnlyKcal} kcal (Δ{' '}
              {result.schedule.differenceKcal} kcal)
            </li>
          </ul>
        </div>
      ) : null}

      <p className="text-xs leading-relaxed text-muted-foreground">
        {result.interpretation}
      </p>

      <div className="rounded-xl border border-border bg-white px-3 py-3">
        <p className="px-1 text-xs font-semibold text-accent">
          Workstation visualization
        </p>
        <WorkstationSvg
          deskCm={result.standingDeskCm}
          isEstimate={result.standingIsEstimate}
        />
      </div>

      <ul className="rounded-xl border border-border bg-white px-4 py-3 text-xs text-muted-foreground list-disc list-inside space-y-1">
        {result.tips.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>

      <div className="overflow-x-auto rounded-xl border border-border bg-white">
        <p className="px-4 pt-3 text-xs font-semibold text-accent">
          Estimated starting height @ ratio 0.63
        </p>
        <table className="mt-2 w-full min-w-[240px] text-left text-xs">
          <thead>
            <tr className="border-b border-border text-muted-foreground">
              <th className="px-4 py-2 font-medium">User height</th>
              <th className="px-4 py-2 font-medium">Estimated start</th>
            </tr>
          </thead>
          <tbody>
            {result.comparisonRows.map((r) => (
              <tr key={r.heightCm}>
                <td className="px-4 py-1.5">{r.heightCm} cm</td>
                <td className="px-4 py-1.5">{r.deskCm} cm</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="px-4 py-2 text-[11px] text-muted-foreground">
          Estimates under the specified ratio—not universal recommendations.
        </p>
      </div>

      <p className="text-[11px] text-muted-foreground">{result.modelNote}</p>
    </div>
  );
}
