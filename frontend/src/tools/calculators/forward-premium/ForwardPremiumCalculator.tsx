'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { ForwardPremiumForm } from './ForwardPremiumForm';
import { ForwardPremiumResults } from './ForwardPremiumResults';
import {
  createEmptyInput,
  createExampleInput,
  type ForwardPremiumFieldErrors,
  type ForwardPremiumInput,
  type ForwardPremiumResult,
} from './types';
import { validateForwardPremiumInput } from './validation';

function inputsEqual(a: ForwardPremiumInput, b: ForwardPremiumInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function ForwardPremiumCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createExampleInput();
  const [baseline, setBaseline] = React.useState<ForwardPremiumInput>(
    () => initial,
  );
  const [input, setInput] = React.useState<ForwardPremiumInput>(() => initial);
  const [errors, setErrors] = React.useState<ForwardPremiumFieldErrors>({});
  const [result, setResult] = React.useState<ForwardPremiumResult | null>(() =>
    validateForwardPremiumInput(initial).result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const apply = (next: ForwardPremiumInput) => {
    const validation = validateForwardPremiumInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createExampleInput();
    const validation = validateForwardPremiumInput(fresh);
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
        'Forward Premium Calculator',
        '',
        `Spot rate: ${result!.formattedSpot}`,
        `Forward rate: ${result!.formattedForward}`,
        `Forward premium: ${result!.formattedPremium}`,
        `Duration: ${result!.formattedDuration}`,
        `Annualized forward premium: ${result!.formattedAnnualized}`,
        `Day-count basis: ${result!.dayCountBasis}`,
        '',
        result!.formulaBreakdown,
        '',
        result!.interpretation,
        result!.explanation,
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
            Period and annualized FX forward premium from spot and forward rates.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <ForwardPremiumForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onLoadExample={() => apply(createExampleInput())}
        />
        <ForwardPremiumResults result={result} />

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
