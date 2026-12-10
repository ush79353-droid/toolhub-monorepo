'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { TdeeForm } from './TdeeForm';
import {
  createEmptyInput,
  inputsEqual,
  type TdeeFieldErrors,
  type TdeeInput,
  type TdeeResult,
} from './types';
import { formatResultSummary } from './calculation';
import { validateTdeeInput } from './validation';

export function TdeeCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validateTdeeInput(initial);
  const [baseline, setBaseline] = React.useState(initial);
  const [input, setInput] = React.useState(initial);
  const [errors, setErrors] = React.useState<TdeeFieldErrors>(initialValidation.errors);
  const [result, setResult] = React.useState<TdeeResult | null>(initialValidation.result);

  const apply = (next: TdeeInput) => {
    const validation = validateTdeeInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const reload = () => {
    const fresh = createEmptyInput();
    const v = validateTdeeInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(v.errors);
    setResult(v.result);
  };

  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary =
    result?.tdeeKcal != null
      ? formatResultSummary(metadata.title, input, result, pageUrl)
      : '';

  return (
    <section
      aria-label={`${metadata.title} calculator panel`}
      className={`overflow-hidden rounded-2xl border border-border bg-white ${
        isEmbed ? 'shadow-sm' : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <h2 className="text-[15px] font-semibold text-accent">Calculator</h2>
        {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <TdeeForm input={input} errors={errors} result={result} onChange={apply} />

        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          copyText={summary}
          shareText={summary}
          onReload={reload}
          onClear={reload}
          clearDisabled={inputsEqual(input, baseline)}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
