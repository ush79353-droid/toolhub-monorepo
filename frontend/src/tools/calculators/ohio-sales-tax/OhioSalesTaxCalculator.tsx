'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { OhioSalesTaxForm } from './OhioSalesTaxForm';
import { OhioSalesTaxResults } from './OhioSalesTaxResults';
import {
  createDefaultInput,
  inputsEqual,
  type OhioSalesTaxFieldErrors,
  type OhioSalesTaxInput,
  type OhioSalesTaxResult,
} from './types';
import { validateOhioSalesTaxInput } from './validation';

export function OhioSalesTaxCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<OhioSalesTaxInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<OhioSalesTaxInput>(() => defaults);
  const [errors, setErrors] = React.useState<OhioSalesTaxFieldErrors>({});
  const [result, setResult] = React.useState<OhioSalesTaxResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const applyDraft = (next: OhioSalesTaxInput) => {
    setInput(next);
    const validation = validateOhioSalesTaxInput(next);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const summary = result ? result.summaryText : '';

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
            Ohio ZIP check · fixed USD · rates not invented
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-xl border border-border bg-muted/15 p-3.5 sm:p-4">
            <OhioSalesTaxForm
              input={input}
              errors={errors}
              onChange={applyDraft}
            />
          </div>
          <OhioSalesTaxResults result={result} />
        </div>

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}
          shareTitle={metadata.title}
          shareText={metadata.title}
          copyText={summary}
          onReload={handleReset}
          onClear={handleReset}
          clearDisabled={!dirty}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
