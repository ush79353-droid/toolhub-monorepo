'use client';

import * as React from 'react';
import { Select } from '@/components/ui/select';
import {
  SNAP_FREQUENCY_OPTIONS,
  SNAP_ITEM_COUNT,
  SNAP_QUESTIONS,
} from './calculation';
import type {
  SnapScoreField,
  SnapScoreFieldErrors,
  SnapScoreInput,
  SnapScoreItemScore,
  SnapScoreResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const selectClass = 'h-11 text-sm';

interface Props {
  input: SnapScoreInput;
  errors: SnapScoreFieldErrors;
  result: SnapScoreResult | null;
  answeredCount: number;
  onChange: (input: SnapScoreInput) => void;
}

function ItemSelect({
  id,
  legend,
  value,
  onSelect,
}: {
  id: string;
  legend: string;
  value: SnapScoreItemScore | null;
  onSelect: (value: SnapScoreItemScore | null) => void;
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className={labelClass}>
        {legend}
      </label>
      <Select
        id={id}
        className={selectClass}
        value={value === null ? '' : String(value)}
        onChange={(event) => {
          const raw = event.target.value;
          if (raw === '') {
            onSelect(null);
            return;
          }
          const parsed = Number(raw);
          if (parsed >= 0 && parsed <= 3) {
            onSelect(parsed as SnapScoreItemScore);
          }
        }}
      >
        <option value="">Select</option>
        {SNAP_FREQUENCY_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label} (Points: {opt.value})
          </option>
        ))}
      </Select>
    </div>
  );
}

const SUBSCALE_HEADINGS: Record<
  'inattention' | 'hyperactivity' | 'opposition',
  string
> = {
  inattention: 'Inattention (items 1–9)',
  hyperactivity: 'Hyperactivity/Impulsivity (items 10–18)',
  opposition: 'Opposition/Defiance (items 19–26)',
};

export function SnapScoreForm({
  input,
  errors,
  result,
  answeredCount,
  onChange,
}: Props) {
  const set = (field: SnapScoreField, value: SnapScoreItemScore | null) =>
    onChange({ ...input, [field]: value });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        SNAP-IV 26-Item Teacher and Parent Rating Scale (Swanson, Nolan, and
        Pelham). For each item, choose how well the description fits the child
        or adolescent you are rating. Educational ADHD/ODD screening only — not
        a diagnosis. Nothing you enter here is stored or sent with share links.
      </p>

      <div className="space-y-5">
        {SNAP_QUESTIONS.map((q, index) => {
          const prev = index > 0 ? SNAP_QUESTIONS[index - 1] : null;
          const showHeading = !prev || prev.subscale !== q.subscale;
          return (
            <React.Fragment key={q.field}>
              {showHeading ? (
                <p className="border-b border-border pb-2 text-sm font-semibold text-accent">
                  {SUBSCALE_HEADINGS[q.subscale]}
                </p>
              ) : null}
              <ItemSelect
                id={`snap-${q.field}`}
                legend={`${q.number}. ${q.text}`}
                value={input[q.field]}
                onSelect={(value) => set(q.field, value)}
              />
            </React.Fragment>
          );
        })}
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}

      <div className="space-y-3 rounded-xl border border-border bg-muted/25 p-4">
        <p className="text-sm font-semibold text-accent">Results</p>

        {result ? (
          <div className="space-y-4">
            {[result.inattention, result.hyperactivity, result.opposition].map(
              (sub) => (
                <div
                  key={sub.label}
                  className="rounded-xl border border-border bg-[#fce8ef] px-4 py-4"
                >
                  <p className="text-center text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    {sub.label}
                  </p>
                  <p className="mt-1 text-center text-3xl font-semibold tabular-nums text-accent">
                    {sub.formattedAverage}
                  </p>
                  <p className="mt-1 text-center text-xs text-muted-foreground">
                    Average rating (0–3) · sum {sub.formattedTotal}/{sub.maxTotal}
                  </p>
                  <p className="mt-3 text-center text-sm text-accent">
                    {sub.severityLabel}
                  </p>
                  <p className="mt-2 text-center text-xs text-muted-foreground">
                    Severity uses Swanson/CADDRA subscale sum bands. Symptom
                    count (rated 2–3): {sub.symptomCount}/{sub.symptomCountMax}.
                  </p>
                </div>
              ),
            )}

            <div className="rounded-xl border border-border bg-white px-4 py-4">
              <p className="text-center text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Combined inattention + hyperactivity severity
              </p>
              <p className="mt-1 text-center text-2xl font-semibold tabular-nums text-accent">
                {result.combinedAdhd.formattedTotal}
              </p>
              <p className="mt-1 text-center text-xs text-muted-foreground">
                of {result.combinedAdhd.maxTotal} (excludes opposition items)
              </p>
              <p className="mt-2 text-center text-sm text-accent">
                {result.combinedAdhd.severityLabel}
              </p>
            </div>

            <p className="text-xs leading-relaxed text-muted-foreground">
              {result.screen.adhdScreenLabel}
            </p>
            <p className="text-xs leading-relaxed text-muted-foreground">
              {result.screen.adhdScreenNote}
            </p>
            <p className="text-xs leading-relaxed text-muted-foreground">
              {result.screen.oddScreenLabel}
            </p>
            <p className="text-xs leading-relaxed text-muted-foreground">
              {result.screen.oddScreenNote}
            </p>
            <p className="text-xs leading-relaxed text-muted-foreground">
              {result.combinedAdhd.severityNote}
            </p>
            <p className="text-xs leading-relaxed text-muted-foreground">
              {result.sourceNote}
            </p>
            <p className="text-xs leading-relaxed text-muted-foreground">
              {result.disclaimer}
            </p>
          </div>
        ) : (
          <p className="text-xs text-muted-foreground">
            {answeredCount === 0
              ? 'Choose a rating for each item. No defaults.'
              : `Answered ${answeredCount} of ${SNAP_ITEM_COUNT} — complete all items for subscale scores.`}
          </p>
        )}
      </div>
    </div>
  );
}