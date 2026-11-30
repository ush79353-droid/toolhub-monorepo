'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { CobbDouglasForm } from './CobbDouglasForm';
import { CobbDouglasResults } from './CobbDouglasResults';
import {
  createDefaultInput,
  createEmptyInput,
  createExampleInput,
  type CobbDouglasFieldErrors,
  type CobbDouglasInput,
  type CobbDouglasResult,
} from './types';
import { validateCobbDouglasInput } from './validation';

function inputsEqual(a: CobbDouglasInput, b: CobbDouglasInput): boolean {
  return (
    a.totalFactorProductivity === b.totalFactorProductivity &&
    a.labor === b.labor &&
    a.laborElasticity === b.laborElasticity &&
    a.capital === b.capital &&
    a.capitalElasticity === b.capitalElasticity
  );
}

export function CobbDouglasCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<CobbDouglasInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<CobbDouglasInput>(() => defaults);
  const [errors, setErrors] = React.useState<CobbDouglasFieldErrors>({});
  const [result, setResult] = React.useState<CobbDouglasResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: CobbDouglasInput) => {
    const validation = validateCobbDouglasInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleLoadExample = () => {
    apply(createExampleInput());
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
    const empty = createEmptyInput();
    setInput(empty);
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const shareable = result != null;

  const summary = shareable
    ? [
        `${metadata.title} | Omega Calculators`,
        '',
        `Total factor productivity (A): ${input.totalFactorProductivity}`,
        `Labor (L): ${input.labor}`,
        `Labor elasticity (α): ${input.laborElasticity}`,
        `Capital (K): ${input.capital}`,
        `Capital elasticity (β): ${input.capitalElasticity}`,
        '',
        `Total production (Y): ${result!.formattedTotalProduction} units`,
        `Returns to scale: ${result!.formattedReturnsToScaleType} (α+β = ${result!.formattedReturnsToScaleSum})`,
        result!.formattedMPL
          ? `Marginal product of labor: ${result!.formattedMPL}`
          : null,
        result!.formattedMPK
          ? `Marginal product of capital: ${result!.formattedMPK}`
          : null,
        result!.formattedAPL
          ? `Average product of labor: ${result!.formattedAPL}`
          : null,
        result!.formattedAPK
          ? `Average product of capital: ${result!.formattedAPK}`
          : null,
        '',
        result!.formulaBreakdown,
        '',
        `Calculator: ${typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}`,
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
            Estimate output from labor, capital, and elasticities.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <CobbDouglasForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onLoadExample={handleLoadExample}
        />

        <CobbDouglasResults result={result} />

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
