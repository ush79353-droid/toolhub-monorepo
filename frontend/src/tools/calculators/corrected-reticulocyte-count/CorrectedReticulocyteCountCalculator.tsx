'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { CorrectedReticulocyteCountForm } from './CorrectedReticulocyteCountForm';
import { formatResultSummary } from './calculation';
import {
  createEmptyInput,
  type CorrectedReticulocyteCountFieldErrors,
  type CorrectedReticulocyteCountInput,
  type CorrectedReticulocyteCountResult,
} from './types';
import { validateCorrectedReticulocyteCountInput } from './validation';

export function CorrectedReticulocyteCountCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validateCorrectedReticulocyteCountInput(initial);
  const [input, setInput] = React.useState(initial);
  const [errors, setErrors] = React.useState<CorrectedReticulocyteCountFieldErrors>(initialValidation.errors);
  const [result, setResult] = React.useState<CorrectedReticulocyteCountResult | null>(initialValidation.result);

  const apply = (next: CorrectedReticulocyteCountInput) => {
    const validation = validateCorrectedReticulocyteCountInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const reload = () => {
    const fresh = createEmptyInput();
    const v = validateCorrectedReticulocyteCountInput(fresh);
    setInput(fresh);
    setErrors(v.errors);
    setResult(v.result);
  };

  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary =
    result?.correctedReticulocytePercent != null && Object.keys(errors).length === 0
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
        <CorrectedReticulocyteCountForm input={input} errors={errors} result={result} onChange={apply} />

        <CalculatorActionsBar
          toolSlug={metadata.slug}
          copyText={summary}
          shareText={summary}
          onReload={reload}
          onClear={reload}
          clearDisabled={false}
        />
      </div>
    </section>
  );
}