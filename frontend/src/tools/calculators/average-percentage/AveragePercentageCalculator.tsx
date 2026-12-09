'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { AveragePercentageForm } from './AveragePercentageForm';
import {
  createBlankInput,
  createDefaultInput,
  type AveragePercentageFieldErrors,
  type AveragePercentageInput,
  type AveragePercentageResult,
} from './types';
import {
  addPercentageRow,
  evaluateAveragePercentage,
  removePercentageRow,
} from './validation';

function inputsEqual(a: AveragePercentageInput, b: AveragePercentageInput) {
  return (
    a.mode === b.mode &&
    a.precision === b.precision &&
    a.allowOver100 === b.allowOver100 &&
    a.rows.length === b.rows.length &&
    a.rows.every(
      (row, i) =>
        row.percentage === b.rows[i]?.percentage &&
        row.weight === b.rows[i]?.weight,
    )
  );
}

export function AveragePercentageCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const initial = evaluateAveragePercentage(defaults);
  const [baseline, setBaseline] = React.useState(defaults);
  const [input, setInput] = React.useState(defaults);
  const [errors, setErrors] =
    React.useState<AveragePercentageFieldErrors>(initial.errors);
  const [result, setResult] = React.useState<AveragePercentageResult | null>(
    initial.result,
  );
  const [incomplete, setIncomplete] = React.useState(initial.incomplete);

  const apply = (next: AveragePercentageInput) => {
    const evaluation = evaluateAveragePercentage(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
    setIncomplete(evaluation.incomplete);
  };

  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary = result
    ? formatResultSummary(result, pageUrl)
    : metadata.title;
  const dirty = !inputsEqual(input, baseline);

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
            Average percentage calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Simple or weighted average of multiple percentages
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <AveragePercentageForm
          input={input}
          errors={errors}
          result={result}
          incomplete={incomplete}
          onChange={apply}
          onAdd={() => apply(addPercentageRow(input))}
          onRemove={(id) => apply(removePercentageRow(input, id))}
        />

        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText={summary}
          copyText={summary}
          onReload={() => {
            const fresh = createDefaultInput();
            setBaseline(fresh);
            apply(fresh);
          }}
          onClear={() => {
            const blank = createBlankInput(input.mode);
            setBaseline(blank);
            apply(blank);
          }}
          clearDisabled={!dirty}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
