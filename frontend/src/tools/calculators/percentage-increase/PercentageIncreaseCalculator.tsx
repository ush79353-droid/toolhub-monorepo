'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { PercentageIncreaseForm } from './PercentageIncreaseForm';
import {
  createBlankInput,
  createDefaultInput,
  type PercentageIncreaseFieldErrors,
  type PercentageIncreaseInput,
  type PercentageIncreaseResult,
} from './types';
import { evaluatePercentageIncrease } from './validation';

export function PercentageIncreaseCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const initial = evaluatePercentageIncrease(defaults);

  const [baseline, setBaseline] = React.useState(defaults);
  const [input, setInput] = React.useState<PercentageIncreaseInput>(defaults);
  const [errors, setErrors] = React.useState<PercentageIncreaseFieldErrors>(
    initial.errors,
  );
  const [result, setResult] = React.useState<PercentageIncreaseResult | null>(
    initial.result,
  );
  const [incomplete, setIncomplete] = React.useState(initial.incomplete);

  const apply = (next: PercentageIncreaseInput) => {
    const e = evaluatePercentageIncrease(next);
    setInput(next);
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
            Percentage increase
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Measure growth · reverse from % · related decrease / change
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <PercentageIncreaseForm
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
            setBaseline(fresh);
            apply(fresh);
          }}
          onClear={() => {
            const blank = createBlankInput();
            blank.openMode = input.openMode;
            blank.precision = input.precision;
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
