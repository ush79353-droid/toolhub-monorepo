'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { formatCurrencyValue } from '@/tools/shared/currency';
import { fmt } from './calculation';
import { LostSocksForm } from './LostSocksForm';
import { LostSocksResults } from './LostSocksResults';
import {
  RISK_LABELS,
  createBlankInput,
  createEmptyInput,
  type LostSocksFieldErrors,
  type LostSocksInput,
  type LostSocksResult,
} from './types';
import { validateLostSocksInputs } from './validation';

function inputsEqual(a: LostSocksInput, b: LostSocksInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function LostSocksCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validateLostSocksInputs(initial);
  const [baseline, setBaseline] = React.useState<LostSocksInput>(() => initial);
  const [input, setInput] = React.useState<LostSocksInput>(() => initial);
  const [errors, setErrors] = React.useState<LostSocksFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<LostSocksResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);
  const [sectionOpen, setSectionOpen] = React.useState({
    habits: true,
    money: false,
  });

  const commit = (next: LostSocksInput) => {
    const validation = validateLostSocksInputs(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const validation = validateLostSocksInputs(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setCopied(false);
    setShared(false);
    setSectionOpen({ habits: true, money: false });
  };

  const handleClear = () => {
    const blank = createBlankInput();
    setInput(blank);
    setErrors({});
    setResult(null);
    setCopied(false);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const shareable = result != null;

  const moneyLine =
    shareable && result!.annualReplacementCost != null
      ? `Annual replacement (est.): ${formatCurrencyValue(result!.annualReplacementCost, input.currency)}`
      : '';

  const summary = shareable
    ? [
        'Lost Socks Calculator | Omega Calculators',
        '',
        `Sock Loss Index: ${fmt(result!.sockLossIndex, 2)}`,
        `Chance of losing a sock: ${fmt(result!.chanceOfLosingSockPercent, 2)}% / wash`,
        `Expected annual sock loss: ${fmt(result!.expectedAnnualLoss, 1)}`,
        `Risk: ${RISK_LABELS[result!.riskCategory]}`,
        moneyLine,
        '',
        result!.explanation,
        '',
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
            Lost Socks Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Sock Loss Index · laundry habits
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <LostSocksForm
          input={input}
          errors={errors}
          onChange={commit}
          sectionOpen={sectionOpen}
          onSectionToggle={(key) =>
            setSectionOpen((s) => ({ ...s, [key]: !s[key] }))
          }
        />
        <LostSocksResults
          result={result}
          currency={input.currency}
          showAdvanced={input.showAdvanced}
          onToggleAdvanced={() =>
            commit({ ...input, showAdvanced: !input.showAdvanced })
          }
        />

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
