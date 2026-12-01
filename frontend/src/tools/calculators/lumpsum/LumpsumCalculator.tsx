'use client';

import * as React from 'react';
import type { SupportedCurrency } from '@/tools/shared/currency';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { LumpsumForm } from './LumpsumForm';
import { LumpsumResults } from './LumpsumResults';
import {
  createEmptyInput,
  createExampleInput,
  type LumpsumFieldErrors,
  type LumpsumInput,
  type LumpsumResult,
} from './types';
import { validateLumpsumInput } from './validation';

function inputsEqual(a: LumpsumInput, b: LumpsumInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function LumpsumCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createExampleInput();
  const [baseline, setBaseline] = React.useState<LumpsumInput>(() => initial);
  const [input, setInput] = React.useState<LumpsumInput>(() => initial);
  const [errors, setErrors] = React.useState<LumpsumFieldErrors>({});
  const [result, setResult] = React.useState<LumpsumResult | null>(() =>
    validateLumpsumInput(initial).result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: LumpsumInput) => {
    const validation = validateLumpsumInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createExampleInput();
    const validation = validateLumpsumInput(fresh);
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
        'Lumpsum Calculator – Calculate Investment Returns',
        '',
        `${result!.primaryLabel}: ${result!.formattedPrimary}`,
        `Opening: ${result!.formattedInitial}`,
        `Final balance: ${result!.formattedFinalBalance}`,
        `Returns: ${result!.formattedReturns}`,
        `Nominal / EAR: ${result!.nominalAnnualReturn}% / ${result!.effectiveAnnualReturn.toFixed(4)}%`,
        `Real (infl.-adj.) balance: ${result!.formattedRealBalance}`,
        `Term: ${result!.investmentTermYears.toFixed(4)} years · End: ${result!.endDate}`,
        `Compounding: ${result!.compoundingFrequency}`,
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
 Lumpsum Inputs; future value, capital, rate, or term.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <LumpsumForm
          input={input}
          errors={errors}
          onChange={commit}
          onCurrencyChange={(currency: SupportedCurrency) =>
            commit({ ...input, currency })
          }
          onLoadExample={() => commit(createExampleInput())}
        />
        <LumpsumResults result={result} />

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
