'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { fmt } from './calculation';
import { TurboSizeForm } from './TurboSizeForm';
import { TurboSizeResults } from './TurboSizeResults';
import {
  createBlankInput,
  createEmptyInput,
  type TurboSizeFieldErrors,
  type TurboSizeInput,
  type TurboSizeResult,
} from './types';
import { validateTurboSizeInputs } from './validation';

function inputsEqual(a: TurboSizeInput, b: TurboSizeInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function TurboSizeCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validateTurboSizeInputs(initial);
  const [baseline, setBaseline] = React.useState<TurboSizeInput>(() => initial);
  const [input, setInput] = React.useState<TurboSizeInput>(() => initial);
  const [errors, setErrors] = React.useState<TurboSizeFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<TurboSizeResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: TurboSizeInput) => {
    const validation = validateTurboSizeInputs(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const validation = validateTurboSizeInputs(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setCopied(false);
    setShared(false);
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

  const summary = shareable
    ? [
        'Turbo Size Calculator | Omega Calculators',
        '',
        `Engine: ${fmt(result!.engineCapacityLiters, 3)} L | Power: ${fmt(result!.desiredHorsepower, 1)} hp | Estimated airflow: ${fmt(result!.requiredAirflowLbMin, 2)} lb/min | Power density: ${fmt(result!.horsepowerPerLiter, 1)} hp/L`,
        '',
        ...result!.formulaSteps,
        '',
        result!.interpretation,
        '',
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
          <h2 className="text-[15px] font-semibold text-accent">
            Turbo Size Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Airflow sizing estimate
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <TurboSizeForm input={input} errors={errors} onChange={commit} />
        <TurboSizeResults result={result} />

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
