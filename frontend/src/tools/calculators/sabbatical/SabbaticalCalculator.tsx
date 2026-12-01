'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { shareSabbaticalText } from './calculation';
import { SabbaticalForm } from './SabbaticalForm';
import {
  createDefaultInput,
  createEmptyInput,
  type SabbaticalFieldErrors,
  type SabbaticalInput,
  type SabbaticalResult,
} from './types';
import { validateSabbaticalInput } from './validation';

export function SabbaticalCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const [input, setInput] = React.useState<SabbaticalInput>(() => createDefaultInput());
  const [errors, setErrors] = React.useState<SabbaticalFieldErrors>({});
  const [result, setResult] = React.useState<SabbaticalResult | null>(null);
  const [shared, setShared] = React.useState(false);

  React.useEffect(() => {
    const validation = validateSabbaticalInput(createDefaultInput());
    if (validation.isValid) setResult(validation.result);
  }, []);

  const runValidation = (next: SabbaticalInput) => {
    const validation = validateSabbaticalInput(next);
    setErrors(validation.incomplete ? {} : validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleCalculate = () => {
    const validation = validateSabbaticalInput(input);
    if (validation.incomplete) {
      setErrors({
        form: 'Fill in savings and financial details to calculate your sabbatical plan.',
      });
      setResult(null);
      return;
    }
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleClear = () => {
    const next = createEmptyInput(input.currency);
    setInput(next);
    setErrors({});
    setResult(null);
  };

  const handleReload = () => {
    const next = createDefaultInput();
    setInput(next);
    runValidation(next);
    setShared(false);
  };

  const handleChange = (next: SabbaticalInput) => {
    setInput(next);
    const validation = validateSabbaticalInput(next);
    setErrors(validation.incomplete ? {} : validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const summary = result ? shareSabbaticalText(result) : '';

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
            Estimate savings needed and affordable time away for a sabbatical
          </p>
        </div>
        {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <SabbaticalForm
          input={input}
          errors={errors}
          result={result}
          onChange={handleChange}
          onCalculate={handleCalculate}
          onClear={handleClear}
          onReload={handleReload}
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
