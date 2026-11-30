'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { fmt } from './calculation';
import { GvwrForm } from './GvwrForm';
import { GvwrResults } from './GvwrResults';
import {
  createEmptyInput,
  type GvwrFieldErrors,
  type GvwrInput,
  type GvwrResult,
} from './types';
import { validateGvwrInputs } from './validation';

function inputsEqual(a: GvwrInput, b: GvwrInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function GvwrCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validateGvwrInputs(initial);
  const [baseline, setBaseline] = React.useState<GvwrInput>(() => initial);
  const [input, setInput] = React.useState<GvwrInput>(() => initial);
  const [errors, setErrors] = React.useState<GvwrFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<GvwrResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: GvwrInput) => {
    const validation = validateGvwrInputs(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const validation = validateGvwrInputs(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    const blank: GvwrInput = {
      ...createEmptyInput(),
      tareWeight: '',
      payloadWeight: '',
      manufacturerGvwr: '',
      actualGrossWeight: '',
      unloadedWeight: '',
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
        'GVWR Calculator | Omega Calculators',
        '',
        result!.grossVehicleWeightKg != null
          ? `Tare plus payload equals an estimated gross vehicle weight of ${fmt(result!.grossVehicleWeightKg)} kg.`
          : null,
        result!.formattedGvw
          ? `Gross vehicle weight (GVW): ${result!.formattedGvw}`
          : null,
        result!.manufacturerGvwrKg != null
          ? `Manufacturer GVWR: ${fmt(result!.manufacturerGvwrKg)} kg`
          : null,
        result!.formattedRemaining
          ? `Remaining capacity: ${result!.formattedRemaining}`
          : null,
        result!.utilizationPercent != null
          ? `Utilization: ${fmt(result!.utilizationPercent)}%`
          : null,
        result!.formattedMaxPayload
          ? `Estimated max payload: ${result!.formattedMaxPayload}`
          : null,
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
            Gross Vehicle Weight
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Tare · payload · GVWR check
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <GvwrForm input={input} errors={errors} onChange={commit} />
        <GvwrResults result={result} />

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
