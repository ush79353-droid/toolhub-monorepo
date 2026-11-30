'use client';

import * as React from 'react';
import type { SupportedCurrency } from '@/tools/shared/currency';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { GdpDeflatorForm } from './GdpDeflatorForm';
import { GdpDeflatorResults } from './GdpDeflatorResults';
import {
  createDefaultInput,
  createEmptyInput,
  createExampleInput,
  type GdpDeflatorFieldErrors,
  type GdpDeflatorInput,
  type GdpDeflatorResult,
} from './types';
import { validateGdpDeflatorInput } from './validation';

function inputsEqual(a: GdpDeflatorInput, b: GdpDeflatorInput): boolean {
  return (
    a.mode === b.mode &&
    a.currency === b.currency &&
    a.nominalGdp === b.nominalGdp &&
    a.nominalMagnitude === b.nominalMagnitude &&
    a.realGdp === b.realGdp &&
    a.realMagnitude === b.realMagnitude &&
    a.deflator === b.deflator &&
    a.previousDeflator === b.previousDeflator &&
    a.currentDeflator === b.currentDeflator
  );
}

export function GdpDeflatorFormulaCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<GdpDeflatorInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<GdpDeflatorInput>(() => defaults);
  const [errors, setErrors] = React.useState<GdpDeflatorFieldErrors>({});
  const [result, setResult] = React.useState<GdpDeflatorResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: GdpDeflatorInput) => {
    const validation = validateGdpDeflatorInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleCurrencyChange = (currency: SupportedCurrency) => {
    apply({ ...input, currency });
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const handleClear = () => {
    const empty = createEmptyInput('deflator');
    setInput(empty);
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const handleLoadExample = () => {
    apply(createExampleInput());
  };

  const dirty = !inputsEqual(input, baseline);
  const shareable = result != null;

  const summary = shareable
    ? [
        `GDP Deflator Formula Calculator`,
        '',
        `Nominal GDP: ${result!.formattedNominal}`,
        `Real GDP: ${result!.formattedReal}`,
        '',
        `GDP Deflator: ${result!.formattedDeflator}`,
        '',
        `Formula:`,
        result!.formulaBreakdown,
        result!.inflationNote ? `\n${result!.inflationNote}` : '',
        '',
        `Omega Calculators`,
        typeof window !== 'undefined'
          ? window.location.href
          : '/tools/' + metadata.slug,
      ]
        .filter(Boolean)
        .join('\n')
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
            Nominal vs real GDP price-level index.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <GdpDeflatorForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
          onLoadExample={handleLoadExample}
        />
        <GdpDeflatorResults result={result} />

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
