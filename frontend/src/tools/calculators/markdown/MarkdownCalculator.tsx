'use client';

import * as React from 'react';
import type { SupportedCurrency } from '@/tools/shared/currency';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { MarkdownForm } from './MarkdownForm';
import { MarkdownResults } from './MarkdownResults';
import {
  createEmptyInput,
  createExampleInput,
  pushAuthoritative,
  type MarkdownFieldErrors,
  type MarkdownInput,
  type MarkdownResult,
  type MarkdownVariable,
} from './types';
import {
  applyResultToInput,
  validateMarkdownInput,
} from './validation';

function inputsEqual(a: MarkdownInput, b: MarkdownInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function MarkdownCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createExampleInput();
  const [baseline, setBaseline] = React.useState<MarkdownInput>(() => initial);
  const [input, setInput] = React.useState<MarkdownInput>(() => initial);
  const [errors, setErrors] = React.useState<MarkdownFieldErrors>({});
  const [result, setResult] = React.useState<MarkdownResult | null>(() =>
    validateMarkdownInput(initial).result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: MarkdownInput) => {
    const validation = validateMarkdownInput(next);
    if (validation.result) {
      const synced = applyResultToInput(next, validation.result);
      setInput(synced);
      setErrors({});
      setResult(validation.result);
      return;
    }
    setInput(next);
    setErrors(validation.errors);
    setResult(null);
  };

  const handleFieldChange = (field: MarkdownVariable, value: string) => {
    const authoritativeFields = pushAuthoritative(
      input.authoritativeFields,
      field,
    );
    commit({
      ...input,
      [field]: value,
      authoritativeFields,
    });
  };

  const handleCurrencyChange = (currency: SupportedCurrency) => {
    commit({ ...input, currency });
  };

  const handleReload = () => {
    const fresh = createExampleInput();
    const validation = validateMarkdownInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    setInput(createEmptyInput());
    setErrors({});
    setResult(null);
    setCopied(false);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const shareable = result != null;

  const summary = shareable
    ? [
        'Markdown Calculator',
        '',
        `Original selling price: ${result!.formattedOriginal}`,
        `Actual selling price: ${result!.formattedActual}`,
        `Markdown: ${result!.formattedMarkdown}`,
        `Markdown percent: ${result!.formattedPercent}`,
        '',
        result!.interpretation,
        '',
        'Omega Calculators',
        typeof window !== 'undefined'
          ? window.location.href
          : '/tools/' + metadata.slug,
      ].join('\n')
    : '';

  const handleCopy = async () => {
    if (!summary) return;
    if (await copyTextToClipboard(summary)) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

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
            Retail price markdown amount and percentage.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <MarkdownForm
          input={input}
          errors={errors}
          onFieldChange={handleFieldChange}
          onCurrencyChange={handleCurrencyChange}
          onLoadExample={() => commit(createExampleInput())}
        />
        <MarkdownResults result={result} />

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
