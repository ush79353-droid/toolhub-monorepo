'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { shareDreamComeTrueText } from './calculation';
import { DreamComeTrueForm } from './DreamComeTrueForm';
import {
  createDefaultInput,
  createExampleInput,
  type DreamComeTrueFieldErrors,
  type DreamComeTrueInput,
  type DreamComeTrueResult,
} from './types';
import { validateDreamComeTrueInput } from './validation';

export function DreamComeTrueCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const [input, setInput] = React.useState<DreamComeTrueInput>(() =>
    createDefaultInput(),
  );
  const [errors, setErrors] = React.useState<DreamComeTrueFieldErrors>({});
  const [result, setResult] = React.useState<DreamComeTrueResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const runValidation = (next: DreamComeTrueInput) => {
    const validation = validateDreamComeTrueInput(next);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleCalculate = () => {
    runValidation(input);
  };

  const handleClear = () => {
    setInput({
      ...createDefaultInput(),
      currency: input.currency,
    });
    setErrors({});
    setResult(null);
  };

  const handleReload = () => {
    runValidation(input);
  };

  const handleChange = (next: DreamComeTrueInput) => {
    setInput(next);
    // Live recalculation when form is complete
    const validation = validateDreamComeTrueInput(next);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const summary = result ? shareDreamComeTrueText(result) : '';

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
            Time to fund a goal with savings and monthly compound interest
          </p>
        </div>
        {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <DreamComeTrueForm
          input={input}
          errors={errors}
          result={result}
          onChange={handleChange}
          onCalculate={handleCalculate}
          onClear={handleClear}
          onReload={handleReload}
          onLoadExample={() => {
            const next = createExampleInput();
            setInput(next);
            runValidation(next);
          }}
        />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}
          shareTitle={metadata.title}
          shareText={metadata.title}
          copyText={summary}
          onReload={handleReload}
          onClear={handleClear}
          clearDisabled={false}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
