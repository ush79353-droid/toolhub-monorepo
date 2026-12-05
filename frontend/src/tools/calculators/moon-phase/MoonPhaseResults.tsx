'use client';

import type { MoonPhaseResult } from './types';
import { MoonPhaseVisual } from './MoonPhaseVisual';

interface Props {
  result: MoonPhaseResult | null;
  displayMore: boolean;
  hasDate: boolean;
}

export function MoonPhaseResults({ result, displayMore, hasDate }: Props) {
  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/20 px-4 py-6 text-sm text-muted-foreground"
        role="status"
      >
        {hasDate
          ? 'Please select a valid date to calculate the Moon phase.'
          : 'Select a date to calculate the Moon phase.'}
      </div>
    );
  }

  const illPct = `${(result.illumination * 100).toFixed(1)}%`;
  const trend =
    result.phaseName === 'New Moon' || result.phaseName === 'Full Moon'
      ? 'Transition'
      : result.isWaxing
        ? 'Waxing'
        : 'Waning';

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-2xl border border-border bg-muted/20 p-4">
        <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
          Moon phase on {result.selectedDateLabel}
        </p>
        <div className="mt-3 flex flex-col items-center gap-3 sm:flex-row sm:items-start">
          <MoonPhaseVisual
            phaseAngle={result.phaseAngle}
            phaseName={result.phaseName}
            illumination={result.illumination}
          />
          <div className="min-w-0 flex-1 text-center sm:text-left">
            <p className="text-2xl font-semibold text-accent">
              {result.phaseName}
            </p>
            <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
              <li>Illumination: {illPct}</li>
              <li>Moon age: {result.ageInDays.toFixed(2)} days</li>
              <li>Phase: {trend}</li>
              <li>
                {result.focusedEventLabel}: {result.focusedEventIso}
              </li>
            </ul>
          </div>
        </div>
      </div>

      {displayMore ? (
        <div className="rounded-xl border border-border bg-white px-4 py-3 text-sm text-muted-foreground">
          <p className="font-medium text-accent">Additional information</p>
          <ul className="mt-2 space-y-1">
            <li>Phase angle: {result.phaseAngle.toFixed(1)}°</li>
            <li>Previous New Moon: {result.previousNewMoonIso}</li>
            <li>Next New Moon: {result.nextNewMoonIso}</li>
            <li>Previous Full Moon: {result.previousFullMoonIso}</li>
            <li>Next Full Moon: {result.nextFullMoonIso}</li>
          </ul>
        </div>
      ) : null}

      <p className="text-xs text-muted-foreground">{result.modelNote}</p>
      <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
    </div>
  );
}
