'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { shareResultText } from './calculation';
import { AmtForm } from './AmtForm';
import {
  createDefaultInput,
  createExampleInput,
  type AmtFieldErrors,
  type AmtInput,
  type AmtResult,
} from './types';
import { validateAmtInput } from './validation';

function inputsEqual(a: AmtInput, b: AmtInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function AmtCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<AmtInput>(() => defaults);
  const [input, setInput] = React.useState<AmtInput>(() => defaults);
  const [errors, setErrors] = React.useState<AmtFieldErrors>({});
  const [result, setResult] = React.useState<AmtResult | null>(null);
  const [incomeOpen, setIncomeOpen] = React.useState(true);
  const [taxableOpen, setTaxableOpen] = React.useState(true);
  const [shared, setShared] = React.useState(false);

  const apply = (next: AmtInput) => {
    const validation = validateAmtInput(next);
    setInput(validation.syncedInput);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateAmtInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setIncomeOpen(true);
    setTaxableOpen(true);
    setShared(false);
  };

  const handleClear = () => {
    const cleared = createDefaultInput();
    setInput(cleared);
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const summary = result ? shareResultText(result) : '';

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
            Historical AMT · tax years 2022 &amp; 2023 · fixed USD
          </p>
        </div>
        {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <AmtForm
          input={input}
          errors={errors}
          result={result}
          incomeOpen={incomeOpen}
          taxableOpen={taxableOpen}
          dirty={dirty}
          onChange={apply}
          onToggleIncome={() => setIncomeOpen((open) => !open)}
          onToggleTaxable={() => setTaxableOpen((open) => !open)}
          onLoadExample={() => apply(createExampleInput())}
          onClear={handleClear}
          onReset={handleReset}
        />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}
          shareTitle={metadata.title}
          shareText={metadata.title}
          copyText={summary}
          onReload={handleReset}
          onClear={handleClear}
          clearDisabled={!dirty}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
