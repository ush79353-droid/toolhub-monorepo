'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { VitaminAForm } from './VitaminAForm';
import { VitaminAResults } from './VitaminAResults';
import {
  createDefaultInput,
  createEmptyInput,
  inputsEqual,
  type VitaminAFieldErrors,
  type VitaminAInput,
  type VitaminAResult,
} from './types';
import { validateVitaminA } from './validation';

export function VitaminACalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createDefaultInput();
  const [baseline, setBaseline] = React.useState(initial);
  const [input, setInput] = React.useState(initial);
  const [errors, setErrors] = React.useState<VitaminAFieldErrors>({});
  const [result, setResult] = React.useState<VitaminAResult | null>(() =>
    validateVitaminA(initial).result
  );

  const apply = (next: VitaminAInput) => {
    const v = validateVitaminA(next);
    setInput(next);
    setErrors(v.errors);
    setResult(v.result);
  };

  const reload = () => {
    const fresh = createDefaultInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(validateVitaminA(fresh).result);
  };

  const clear = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setErrors({});
    setResult(validateVitaminA(fresh).result);
  };

  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : '/tools/' + metadata.slug;

  const invalid = Object.keys(errors).length > 0;
  const summary =
    result && !invalid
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
        <div>
          <h2 className="text-[15px] font-semibold text-accent">Calculator</h2>
          <p className="text-xs font-normal text-muted-foreground">
            NIH ODS vitamin A IU ↔ mcg RAE by source · age/sex RDA
          </p>
        </div>
        {headerActions ? <div className="flex items-center gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <VitaminAForm input={input} errors={errors} result={result} onChange={apply} />

        <VitaminAResults result={result} invalid={invalid} />

        

        {!isEmbed ? (
        <CalculatorActionsBar
          toolSlug={typeof metadata !== 'undefined' ? metadata.slug : undefined}
          shareUrl={typeof window !== 'undefined' ? window.location.href : undefined}
          shareTitle={typeof metadata !== 'undefined' ? metadata.title : undefined}
          copyText={summary}
          shareText={summary}
          onReload={reload}
          onClear={reload}
          clearDisabled={inputsEqual(input, baseline)}
        />
        ) : null}
      </div>
    </section>
  );
}
