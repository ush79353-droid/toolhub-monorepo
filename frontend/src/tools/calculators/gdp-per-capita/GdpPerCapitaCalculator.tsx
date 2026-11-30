'use client';

import * as React from 'react';
import type { SupportedCurrency } from '@/tools/shared/currency';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { GdpPerCapitaForm } from './GdpPerCapitaForm';
import { GdpPerCapitaResults } from './GdpPerCapitaResults';
import {
  createDefaultInput,
  createEmptyInput,
  createExampleInput,
  type GdpPerCapitaFieldErrors,
  type GdpPerCapitaInput,
  type GdpPerCapitaResult,
} from './types';
import { validateGdpPerCapitaInput } from './validation';

function inputsEqual(a: GdpPerCapitaInput, b: GdpPerCapitaInput): boolean {
  return (
    a.mode === b.mode &&
    a.currency === b.currency &&
    a.gdp === b.gdp &&
    a.gdpMagnitude === b.gdpMagnitude &&
    a.population === b.population &&
    a.populationMagnitude === b.populationMagnitude &&
    a.gdpPerCapita === b.gdpPerCapita &&
    a.measureType === b.measureType
  );
}

export function GdpPerCapitaCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<GdpPerCapitaInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<GdpPerCapitaInput>(() => defaults);
  const [errors, setErrors] = React.useState<GdpPerCapitaFieldErrors>({});
  const [result, setResult] = React.useState<GdpPerCapitaResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: GdpPerCapitaInput) => {
    const validation = validateGdpPerCapitaInput(next);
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
    const empty = createEmptyInput('perCapita');
    setInput(empty);
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const shareable = result != null;

  const summary = shareable
    ? [
        `GDP per Capita Calculator | Omega Calculators`,
        '',
        `GDP: ${result!.formattedGdp}`,
        `Population: ${result!.formattedPopulation}`,
        '',
        `GDP per Capita: ${result!.formattedPerCapita}`,
        `Measurement: ${result!.measureLabel}`,
        '',
        `Formula:`,
        `GDP per Capita = GDP / Population`,
        result!.formulaBreakdown,
        '',
        typeof window !== 'undefined'
          ? window.location.href
          : '/tools/' + metadata.slug,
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
            Economic output per person from GDP and population.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <GdpPerCapitaForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
          onLoadExample={() => apply(createExampleInput())}
        />
        <GdpPerCapitaResults result={result} />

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
