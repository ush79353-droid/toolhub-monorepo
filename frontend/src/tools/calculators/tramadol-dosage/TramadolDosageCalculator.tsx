'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { syncInputFromResult } from './calculation';
import { TramadolDosageForm } from './TramadolDosageForm';
import {
  createEmptyInput,
  createExampleInput,
  inputsEqual,
  type TramadolDosageFieldErrors,
  type TramadolDosageInput,
  type TramadolDosageResult,
} from './types';
import { validateTramadolDosageInput } from './validation';

export function TramadolDosageCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const [baseline, setBaseline] = React.useState<TramadolDosageInput>(
    () => initial,
  );
  const [input, setInput] = React.useState<TramadolDosageInput>(() => initial);
  const [errors, setErrors] = React.useState<TramadolDosageFieldErrors>({});
  const [result, setResult] = React.useState<TramadolDosageResult>(() =>
    validateTramadolDosageInput(initial).result,
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: TramadolDosageInput) => {
    const validation = validateTramadolDosageInput(next);
    const synced = {
      ...next,
      ...syncInputFromResult(next, validation.result),
    };
    // Re-validate after sync so display strings match derived values.
    const final = validateTramadolDosageInput(synced);
    setInput(synced);
    setErrors(final.errors);
    setResult(final.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(validateTramadolDosageInput(fresh).result);
    setShared(false);
  };

  const handleClear = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setErrors({});
    setResult(validateTramadolDosageInput(fresh).result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : '/tools/' + metadata.slug;

  const summary = [
    metadata.title,
    '',
    'Educational tramadol tablet conversion on Omega Calculators.',
    pageUrl,
  ].join('\n');

  return (
    <section
      aria-label={`${metadata.title} calculator panel`}
      className={`overflow-hidden rounded-2xl border border-border bg-white ${
        isEmbed
          ? 'shadow-sm'
          : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <div>
          <h2 className="text-[15px] font-semibold text-accent">Calculator</h2>
          <p className="text-xs font-normal text-muted-foreground">
            Convert a prescribed tramadol daily amount to whole ER tablets.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <TramadolDosageForm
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
          shareText="Tramadol Dosage Calculator | Omega Calculators"
          copyText={summary}
          onReload={handleReload}
          onClear={handleClear}
          clearDisabled={!dirty}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
