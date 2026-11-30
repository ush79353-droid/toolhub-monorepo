'use client';

import * as React from 'react';
import type { SupportedCurrency } from '@/tools/shared/currency';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { EmiForm } from './EmiForm';
import { EmiResults } from './EmiResults';
import {
  createEmptyInput,
  createExampleInput,
  type EmiFieldErrors,
  type EmiInput,
  type EmiResult,
} from './types';
import { validateEmiInput } from './validation';

function inputsEqual(a: EmiInput, b: EmiInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function EmiCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createExampleInput();
  const [baseline, setBaseline] = React.useState<EmiInput>(() => initial);
  const [input, setInput] = React.useState<EmiInput>(() => initial);
  const [errors, setErrors] = React.useState<EmiFieldErrors>({});
  const [result, setResult] = React.useState<EmiResult | null>(() =>
    validateEmiInput(initial).result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: EmiInput) => {
    const validation = validateEmiInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createExampleInput();
    const validation = validateEmiInput(fresh);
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
        'EMI Calculator – Equated Monthly Installment',
        '',
        `Principal: ${result!.formattedPrincipal}`,
        `Rate: ${result!.annualInterestRate}% / year`,
        `Term: ${result!.termLabel}`,
        `Monthly EMI: ${result!.formattedEMI}`,
        `Total interest: ${result!.formattedTotalInterest}`,
        `Total payable: ${result!.formattedTotalPayable}`,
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
            Monthly EMI, interest, and repayment schedule.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <EmiForm
          input={input}
          errors={errors}
          onChange={commit}
          onCurrencyChange={(currency: SupportedCurrency) =>
            commit({ ...input, currency })
          }
          onLoadExample={() => commit(createExampleInput())}
        />
        <EmiResults result={result} />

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
