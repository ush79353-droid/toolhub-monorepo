'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { EcgHeartRateForm } from './EcgHeartRateForm';
import {
  createEmptyInput,
  createExampleInput,
  inputsEqual,
  type EcgHeartRateFieldErrors,
  type EcgHeartRateInput,
  type EcgHeartRateResult,
} from './types';
import { validateEcgHeartRateInput } from './validation';

export function EcgHeartRateCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const [baseline, setBaseline] = React.useState<EcgHeartRateInput>(
    () => initial
  );
  const [input, setInput] = React.useState<EcgHeartRateInput>(() => initial);
  const [errors, setErrors] = React.useState<EcgHeartRateFieldErrors>({});
  const [result, setResult] = React.useState<EcgHeartRateResult | null>(null);
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const apply = (next: EcgHeartRateInput) => {
    const validation = validateEcgHeartRateInput(next);
    const syncedInput: EcgHeartRateInput = {
      ...next,
      intervalValue:
        validation.synced.intervalValue !== undefined &&
        next.lastEdited === 'boxes'
          ? validation.synced.intervalValue
          : next.intervalValue,
      boxesValue:
        validation.synced.boxesValue !== undefined &&
        next.lastEdited === 'interval'
          ? validation.synced.boxesValue
          : next.boxesValue,
    };
    setInput(syncedInput);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(null);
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

  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : '/tools/' + metadata.slug;

  const summary = [
    'ECG Heart Rate Calculator',
    '',
    'Educational single R–R interval → BPM worksheet.',
    'Not for irregular rhythms alone. Not medical advice.',
    '',
    pageUrl,
    '',
    'Omega Calculators',
  ].join('\n');

  const handleCopy = async () => {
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
            Educational R–R interval → BPM.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <EcgHeartRateForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onLoadExample={() => apply(createExampleInput())}
        />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText="ECG Heart Rate Calculator on Omega Calculators"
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
