'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { fmt } from './calculation';
import { HorsepowerForm } from './HorsepowerForm';
import { HorsepowerResults } from './HorsepowerResults';
import {
  METHOD_LABELS,
  createEmptyInput,
  type HorsepowerFieldErrors,
  type HorsepowerInput,
  type HorsepowerResult,
} from './types';
import { validateHorsepowerInputs } from './validation';

function inputsEqual(a: HorsepowerInput, b: HorsepowerInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function HorsepowerCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validateHorsepowerInputs(initial);
  const [baseline, setBaseline] = React.useState<HorsepowerInput>(() => initial);
  const [input, setInput] = React.useState<HorsepowerInput>(() => initial);
  const [errors, setErrors] = React.useState<HorsepowerFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<HorsepowerResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: HorsepowerInput) => {
    const validation = validateHorsepowerInputs(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const validation = validateHorsepowerInputs(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    const blank: HorsepowerInput = {
      ...createEmptyInput(),
      vehicleWeight: '',
      quarterMileTime: '',
      trapSpeed: '',
    };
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
        'Horsepower Calculator | Omega Calculators',
        '',
        `Method: ${METHOD_LABELS[result!.method]}`,
        `Weight: ${fmt(result!.vehicleWeightLb)} lb`,
        result!.quarterMileTimeSeconds != null
          ? `ET: ${fmt(result!.quarterMileTimeSeconds, 3)} s`
          : null,
        result!.trapSpeedMph != null
          ? `Trap: ${fmt(result!.trapSpeedMph)} mph`
          : null,
        `Estimated: ${result!.formattedPrimary}`,
        `Mechanical: ${fmt(result!.estimatedHorsepowerHp)} hp`,
        `Metric: ${fmt(result!.metricHorsepowerPs)} PS`,
        `Power: ${fmt(result!.kilowatts)} kW · ${fmt(result!.watts, 2)} W`,
        '',
        ...result!.formulaSteps,
        '',
        result!.interpretation,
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
            Horsepower Estimate
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Quarter-mile ET or trap-speed method
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <HorsepowerForm input={input} errors={errors} onChange={commit} />
        <HorsepowerResults result={result} />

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
