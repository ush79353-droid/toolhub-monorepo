'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { shareEstateTaxResult } from './calculation';
import { EstateTaxForm } from './EstateTaxForm';
import { EstateTaxResults } from './EstateTaxResults';
import {
  createDefaultInput,
  type EstateTaxFieldErrors,
  type EstateTaxInput,
  type EstateTaxResult,
} from './types';
import { validateEstateTaxInput } from './validation';

function inputsEqual(a: EstateTaxInput, b: EstateTaxInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function EstateTaxCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline] = React.useState<EstateTaxInput>(() => defaults);
  const [input, setInput] = React.useState<EstateTaxInput>(() => defaults);
  const [errors, setErrors] = React.useState<EstateTaxFieldErrors>({});
  const [result, setResult] = React.useState<EstateTaxResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const dirty = !inputsEqual(input, baseline);

  const handleCalculate = () => {
    const validation = validateEstateTaxInput(input);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleClear = () => {
    const fresh = createDefaultInput();
    setInput(fresh);
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const handleReload = () => {
    handleClear();
  };

  const summary = result ? shareEstateTaxResult(result) : '';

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
            Federal estate tax estimate · 2026 BEA · fixed USD · Calculate to update
          </p>
        </div>
        {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <EstateTaxForm
          input={input}
          errors={errors}
          onChange={(next) => {
            setInput(next);
            setResult(null);
          }}
          onCalculate={handleCalculate}
          onClear={handleClear}
        />

        {result ? <EstateTaxResults result={result} /> : null}

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}
          shareTitle={metadata.title}
          shareText={metadata.title}
          copyText={summary}
          onReload={handleReload}
          onClear={handleClear}
          clearDisabled={!dirty && !result}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
