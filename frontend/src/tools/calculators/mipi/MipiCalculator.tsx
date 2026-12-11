'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { MipiForm } from './MipiForm';
import {
  createEmptyInput,
  type MipiFieldErrors,
  type MipiInput,
  type MipiResult,
} from './types';
import { validateMipiInput } from './validation';

export function MipiCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validateMipiInput(initial);
  const [input, setInput] = React.useState(initial);
  const [errors, setErrors] = React.useState<MipiFieldErrors>(initialValidation.errors);
  const [result, setResult] = React.useState<MipiResult | null>(initialValidation.result);

  const apply = (next: MipiInput) => {
    const validation = validateMipiInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const reload = () => {
    const fresh = createEmptyInput();
    const v = validateMipiInput(fresh);
    setInput(fresh);
    setErrors(v.errors);
    setResult(v.result);
  };

  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary =
    result?.score != null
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
        <MipiForm input={input} errors={errors} result={result} onChange={apply} />

        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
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