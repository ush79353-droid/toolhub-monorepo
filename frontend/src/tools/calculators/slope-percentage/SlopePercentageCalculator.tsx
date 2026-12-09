'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { SlopePercentageForm } from './SlopePercentageForm';
import {
  createBlankInput,
  createDefaultInput,
  type SlopeDriver,
  type SlopePercentageFieldErrors,
  type SlopePercentageInput,
  type SlopePercentageResult,
} from './types';
import { evaluateSlopePercentage } from './validation';

const DERIVED_FIELDS: readonly SlopeDriver[] = [
  'rise',
  'run',
  'angle',
  'percent',
] as const;

function withDerived(
  input: SlopePercentageInput,
  result: SlopePercentageResult | null,
): SlopePercentageInput {
  if (!result) return input;
  const next = { ...input };
  for (const field of DERIVED_FIELDS) {
    if (field === input.lastEdited) continue;
    const v = result.derived[field];
    if (v != null) next[field] = v;
  }
  return next;
}

export function SlopePercentageCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const initialEval = evaluateSlopePercentage(defaults);
  const initial = withDerived(defaults, initialEval.result);

  const [baseline, setBaseline] = React.useState(initial);
  const [input, setInput] = React.useState<SlopePercentageInput>(initial);
  const [errors, setErrors] = React.useState<SlopePercentageFieldErrors>(
    initialEval.errors,
  );
  const [result, setResult] = React.useState<SlopePercentageResult | null>(
    initialEval.result,
  );
  const [incomplete, setIncomplete] = React.useState(initialEval.incomplete);

  const apply = (next: SlopePercentageInput) => {
    const e = evaluateSlopePercentage(next);
    const synced = withDerived(next, e.result);
    setInput(synced);
    setErrors(e.errors);
    setResult(e.result);
    setIncomplete(e.incomplete);
  };

  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary = result
    ? formatResultSummary(result, pageUrl)
    : metadata.title;
  const dirty = JSON.stringify(input) !== JSON.stringify(baseline);

  return (
    <section
      aria-label={`${metadata.title} calculator panel`}
      className={`overflow-hidden rounded-2xl border border-border bg-white ${
        isEmbed
          ? 'shadow-sm'
          : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <div>
          <h2 className="text-[15px] font-semibold text-accent">
            Slope percentage
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Rise · run · angle · % · length units
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <SlopePercentageForm
          input={input}
          errors={errors}
          result={result}
          incomplete={incomplete}
          onChange={apply}
        />

        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText={summary}
          copyText={summary}
          onReload={() => {
            const fresh = createDefaultInput();
            const e = evaluateSlopePercentage(fresh);
            const synced = withDerived(fresh, e.result);
            setBaseline(synced);
            setInput(synced);
            setErrors(e.errors);
            setResult(e.result);
            setIncomplete(e.incomplete);
          }}
          onClear={() => {
            const blank = createBlankInput();
            blank.riseUnit = input.riseUnit;
            blank.runUnit = input.runUnit;
            setBaseline(blank);
            setInput(blank);
            setErrors({});
            setResult(null);
            setIncomplete(true);
          }}
          clearDisabled={!dirty}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
