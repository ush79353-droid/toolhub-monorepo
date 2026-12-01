'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import {
  convertPopulationDisplay,
  formatPopulationInput,
} from './calculation';
import { NaturalUnemploymentForm } from './NaturalUnemploymentForm';
import {
  createDefaultInput,
  type NaturalUnemploymentFieldErrors,
  type NaturalUnemploymentInput,
  type NaturalUnemploymentResult,
  type PopulationUnit,
} from './types';
import { validateNaturalUnemploymentInput } from './validation';

function inputsEqual(a: NaturalUnemploymentInput, b: NaturalUnemploymentInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

function parseOptionalAmount(raw: string): number | null {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return null;
  const value = Number(cleaned);
  return Number.isFinite(value) ? value : null;
}

export function NaturalUnemploymentCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const initial = validateNaturalUnemploymentInput(defaults);
  const [baseline, setBaseline] = React.useState<NaturalUnemploymentInput>(() => defaults);
  const [input, setInput] = React.useState<NaturalUnemploymentInput>(() => defaults);
  const [errors, setErrors] = React.useState<NaturalUnemploymentFieldErrors>(
    () => initial.errors
  );
  const [result, setResult] = React.useState<NaturalUnemploymentResult | null>(
    () => initial.result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: NaturalUnemploymentInput) => {
    const validation = validateNaturalUnemploymentInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleUnitChange = (
    field: 'frictionalUnit' | 'structuralUnit' | 'laborForceUnit',
    unit: PopulationUnit
  ) => {
    if (unit === input[field]) return;

    const amountField =
      field === 'frictionalUnit'
        ? 'frictional'
        : field === 'structuralUnit'
          ? 'structural'
          : 'laborForce';
    const fromUnit = input[field];
    const amount = parseOptionalAmount(input[amountField]);

    if (amount === null) {
      apply({ ...input, [field]: unit });
      return;
    }

    const converted = convertPopulationDisplay(amount, fromUnit, unit);
    apply({
      ...input,
      [field]: unit,
      [amountField]: formatPopulationInput(converted),
    });
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateNaturalUnemploymentInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);

  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Natural rate of unemployment: ${result.formattedNaturalRate}%`,
        `Natural unemployed: ${result.naturalUnemployedPeople.toLocaleString('en-US')} people`,
        `Labor force: ${result.laborForcePeople.toLocaleString('en-US')} people`,
        'Simplified model: (frictional + structural) ÷ labor force × 100. Cyclical unemployment excluded.',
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
            Enter frictional and structural unemployment and the labor force. Population units
            convert to people before dividing; the rate is a percent.
          </p>
        </div>
        {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <NaturalUnemploymentForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onUnitChange={handleUnitChange}
        />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}
          shareTitle={metadata.title}
          shareText={metadata.title}
          copyText={summary}
          onReload={handleReset}
          onClear={handleReset}
          clearDisabled={!dirty}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
