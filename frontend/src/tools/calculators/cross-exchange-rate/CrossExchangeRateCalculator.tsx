'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { CrossExchangeRateForm } from './CrossExchangeRateForm';
import { CrossExchangeRateResults } from './CrossExchangeRateResults';
import {
  createDefaultInput,
  createEmptyInput,
  createExampleInput,
  type CrossExchangeRateFieldErrors,
  type CrossExchangeRateInput,
  type CrossExchangeRateResult,
} from './types';
import { validateCrossExchangeRateInput } from './validation';

function inputsEqual(
  a: CrossExchangeRateInput,
  b: CrossExchangeRateInput,
): boolean {
  return (
    a.rateAC === b.rateAC &&
    a.rateCA === b.rateCA &&
    a.rateBC === b.rateBC &&
    a.rateCB === b.rateCB
  );
}

export function CrossExchangeRateCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createDefaultInput();
  const [baseline, setBaseline] = React.useState<CrossExchangeRateInput>(
    () => initial,
  );
  const [input, setInput] = React.useState<CrossExchangeRateInput>(
    () => initial,
  );
  const [errors, setErrors] = React.useState<CrossExchangeRateFieldErrors>({});
  const [result, setResult] = React.useState<CrossExchangeRateResult | null>(
    null,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const apply = (next: CrossExchangeRateInput) => {
    const validation = validateCrossExchangeRateInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(null);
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
        'Cross Exchange Rate Calculator',
        '',
        `A/C: ${result!.formattedAC}`,
        `C/A: ${result!.formattedCA}`,
        `B/C: ${result!.formattedBC}`,
        `C/B: ${result!.formattedCB}`,
        `Cross A/B: ${result!.formattedAB}`,
        `Cross B/A: ${result!.formattedBA}`,
        '',
        result!.formulaBreakdown,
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
            Derive A/B from A/C and B/C via bridge currency C.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <CrossExchangeRateForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onLoadExample={() => apply(createExampleInput())}
        />
        <CrossExchangeRateResults result={result} />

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
