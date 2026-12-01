'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatBeta, formatWeightPercent } from './calculation';
import { PortfolioBetaForm } from './PortfolioBetaForm';
import { PortfolioBetaResults } from './PortfolioBetaResults';
import {
  createDefaultInput,
  createEmptyInput,
  type PortfolioBetaFieldErrors,
  type PortfolioBetaInput,
  type PortfolioBetaResult,
} from './types';
import { validatePortfolioBetaInput } from './validation';

function inputsEqual(a: PortfolioBetaInput, b: PortfolioBetaInput): boolean {
  if (a.stocks.length !== b.stocks.length) return false;
  return a.stocks.every(
    (s, i) =>
      s.id === b.stocks[i].id &&
      s.beta === b.stocks[i].beta &&
      s.weight === b.stocks[i].weight
  );
}

export function PortfolioBetaCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<PortfolioBetaInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<PortfolioBetaInput>(() => defaults);
  const [errors, setErrors] = React.useState<PortfolioBetaFieldErrors>({});
  const [result, setResult] = React.useState<PortfolioBetaResult | null>(() =>
    validatePortfolioBetaInput(defaults).result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: PortfolioBetaInput) => {
    const validation = validatePortfolioBetaInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    const validation = validatePortfolioBetaInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const handleClear = () => {
    const empty = createEmptyInput();
    setInput(empty);
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const shareable =
    result != null &&
    result.portfolioBeta != null &&
    result.isFullyAllocated;

  const summary = shareable
    ? [
        `${metadata.title} | Omega Calculators`,
        '',
        ...result!.contributions.flatMap((c, i) => [
          `Stock ${i + 1}`,
          `Beta: ${formatBeta(c.beta)}`,
          `Weight: ${formatWeightPercent(c.weightPercent)}`,
          `Weighted Contribution: ${formatBeta(c.weightedBeta)}`,
          '',
        ]),
        `Total Portfolio Weight: ${result!.formattedTotalWeight}`,
        `Portfolio Beta: ${result!.formattedPortfolioBeta}`,
        '',
        `Calculator: ${typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}`,
      ].join('\n')
    : '';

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
            Weighted portfolio beta from stock betas and allocation weights.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <PortfolioBetaForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
        />

        <PortfolioBetaResults result={result} />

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
