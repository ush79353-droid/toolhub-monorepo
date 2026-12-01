'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { PomisForm } from './PomisForm';
import { PomisResults } from './PomisResults';
import {
  createEmptyInput,
  createExampleInput,
  type PomisFieldErrors,
  type PomisInput,
  type PomisResult,
} from './types';
import { validatePomisInput } from './validation';

function inputsEqual(a: PomisInput, b: PomisInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function PomisCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createExampleInput();
  const [baseline, setBaseline] = React.useState<PomisInput>(() => initial);
  const [input, setInput] = React.useState<PomisInput>(() => initial);
  const [errors, setErrors] = React.useState<PomisFieldErrors>({});
  const [result, setResult] = React.useState<PomisResult | null>(() =>
    validatePomisInput(initial).result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: PomisInput) => {
    const validation = validatePomisInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createExampleInput();
    const validation = validatePomisInput(fresh);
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
        'Post Office Monthly Income Scheme (POMIS) Calculator',
        '',
        `Account: ${result!.accountType}`,
        `Principal: ${result!.formattedPrincipal}`,
        `Rate used: ${result!.interestRateUsed}% (verify with India Post)`,
        `Monthly income: ${result!.formattedMonthlyIncome}`,
        `Annual income: ${result!.formattedAnnualIncome}`,
        `Total interest (${result!.investmentTermYears}y): ${result!.formattedTotalInterest}`,
        `Total cash received: ${result!.formattedTotalCash}`,
        result!.maturityDate
          ? `Expected maturity: ${result!.maturityDate}`
          : '',
        '',
        result!.interpretation,
        '',
        'Omega Calculators',
        typeof window !== 'undefined'
          ? window.location.href
          : '/tools/' + metadata.slug,
      ]
        .filter(Boolean)
        .join('\n')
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
          <h2 className="text-[15px] font-semibold text-accent">
            Post Office Monthly Income Scheme (POMIS)
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Monthly interest = P × R ÷ 1,200. INR only.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <PomisForm
          input={input}
          errors={errors}
          result={result}
          onChange={commit}
          onLoadExample={() => commit(createExampleInput())}
        />
        <PomisResults result={result} />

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
