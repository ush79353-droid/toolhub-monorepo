'use client';

import {
  formatLikelihoodRatio,
  formatPercent,
  PHQ2_FREQUENCY_OPTIONS,
} from './calculation';
import type {
  Phq2FieldErrors,
  Phq2Input,
  Phq2ItemScore,
  Phq2Result,
} from './types';

const legendClass = 'mb-2 block text-[13px] font-medium text-accent';
const optionClass =
  'flex items-start gap-2 rounded-lg border border-border bg-white px-3 py-2 text-sm text-accent';

interface Props {
  input: Phq2Input;
  errors: Phq2FieldErrors;
  result: Phq2Result | null;
  answeredCount: number;
  onChange: (input: Phq2Input) => void;
}

function FrequencyGroup({
  name,
  legend,
  value,
  onSelect,
}: {
  name: string;
  legend: string;
  value: Phq2ItemScore | null;
  onSelect: (value: Phq2ItemScore) => void;
}) {
  return (
    <fieldset className="mb-5 last:mb-0">
      <legend className={legendClass}>{legend}</legend>
      <div className="space-y-2">
        {PHQ2_FREQUENCY_OPTIONS.map((opt) => (
          <label key={opt.value} className={optionClass}>
            <input
              type="radio"
              className="mt-1 accent-[var(--accent)]"
              name={name}
              checked={value === opt.value}
              onChange={() => onSelect(opt.value)}
            />
            <span>
              {opt.label}{' '}
              <span className="text-muted-foreground">(Points: {opt.value})</span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function StatRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border bg-white px-3 py-2.5">
      <p className="text-xs font-medium text-muted-foreground">{label}</p>
      <p className="mt-1 text-base font-semibold tabular-nums text-accent">
        {value}
      </p>
    </div>
  );
}

export function Phq2Form({
  input,
  errors,
  result,
  answeredCount,
  onChange,
}: Props) {
  const set = (patch: Partial<Phq2Input>) => onChange({ ...input, ...patch });

  const stats = result?.referenceStats;

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Patient Health Questionnaire-2 (PHQ-2). Over the last 2 weeks, how often
        have you been bothered by each problem? Educational screening only — not
        a diagnosis. Nothing you enter here is stored or sent with share links.
      </p>

      <div>
        <p className="mb-3 text-sm font-semibold text-accent">
          Patient Health Questionnaire-2 (PHQ-2)
        </p>
        <p className="mb-4 text-xs leading-relaxed text-muted-foreground">
          Over the last 2 weeks, how often have you been bothered by the
          following problems?
        </p>

        <FrequencyGroup
          name="phq2-interest"
          legend="Little interest or pleasure in doing things"
          value={input.littleInterest}
          onSelect={(littleInterest) => set({ littleInterest })}
        />
        <FrequencyGroup
          name="phq2-down"
          legend="Feeling down, depressed, or hopeless"
          value={input.feelingDown}
          onSelect={(feelingDown) => set({ feelingDown })}
        />
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}

      <div className="space-y-3 rounded-xl border border-border bg-muted/25 p-4">
        <div className="rounded-xl border border-border bg-[#fce8ef] px-4 py-4">
          <p className="text-center text-xs font-medium uppercase tracking-wide text-muted-foreground">
            PHQ-2 score
          </p>
          <p className="mt-1 text-center text-3xl font-semibold tabular-nums text-accent">
            {result ? result.formattedTotal : '—'}
          </p>
          {result ? (
            <p className="mt-3 text-center text-sm text-accent">
              {result.screenLabel}
            </p>
          ) : (
            <p className="mt-3 text-center text-xs text-muted-foreground">
              {answeredCount === 0
                ? 'Select a frequency for each item. No defaults.'
                : `Answered ${answeredCount} of 2 — complete both items for the total (0–6).`}
            </p>
          )}
        </div>

        {result ? (
          <>
            <p className="text-xs leading-relaxed text-muted-foreground">
              {result.screenNote}
            </p>

            <div className="grid gap-2 sm:grid-cols-2">
              <StatRow
                label="Major depressive disorder positive predictive value"
                value={
                  stats
                    ? formatPercent(stats.mddPositivePredictiveValuePercent)
                    : '—'
                }
              />
              <StatRow
                label="Major depressive disorder likelihood ratio"
                value={
                  stats ? formatLikelihoodRatio(stats.mddLikelihoodRatio) : '—'
                }
              />
              <StatRow
                label="Any depressive disorder positive predictive value"
                value={
                  stats
                    ? formatPercent(
                        stats.anyDisorderPositivePredictiveValuePercent,
                      )
                    : '—'
                }
              />
              <StatRow
                label="Any depressive disorder likelihood ratio"
                value={
                  stats
                    ? formatLikelihoodRatio(stats.anyDisorderLikelihoodRatio)
                    : '—'
                }
              />
            </div>

            {stats ? (
              <p className="text-xs leading-relaxed text-muted-foreground">
                {result.referencePopulationNote}
              </p>
            ) : (
              <p className="text-xs leading-relaxed text-muted-foreground">
                Reference PPV and likelihood ratios in Kroenke et al. (2003) are
                reported for totals 1–6. A score of 0 is a valid negative screen
                but has no row in that reference table.
              </p>
            )}

            <p className="text-xs leading-relaxed text-muted-foreground">
              {result.disclaimer}
            </p>
          </>
        ) : null}
      </div>
    </div>
  );
}