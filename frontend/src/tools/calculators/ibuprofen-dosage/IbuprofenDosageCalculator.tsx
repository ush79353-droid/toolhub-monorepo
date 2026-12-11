'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { IbuprofenDosageForm } from './IbuprofenDosageForm';
import { IbuprofenDosageResults } from './IbuprofenDosageResults';
import { formatResultSummary } from './calculation';
import { createDefaultInput, type IbuprofenDosageInput } from './types';
import { validateIbuprofenDosageInput } from './validation';

function inputsEqual(a: IbuprofenDosageInput, b: IbuprofenDosageInput): boolean {
  return (
    a.isSixMonthsOrOlder === b.isSixMonthsOrOlder &&
    a.weightText === b.weightText &&
    a.weightUnit === b.weightUnit
  );
}

export function IbuprofenDosageCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = React.useMemo(() => createDefaultInput(), []);
  const [baseline] = React.useState<IbuprofenDosageInput>(() => defaults);
  const [input, setInput] = React.useState<IbuprofenDosageInput>(() => defaults);

  const validation = React.useMemo(
    () => validateIbuprofenDosageInput(input),
    [input],
  );

  const handleReload = () => {
    setInput(defaults);
  };

  const handleClear = () => {
    setInput({
      ...defaults,
      weightText: '',
      isSixMonthsOrOlder: true,
      weightUnit: 'kg',
    });
  };

  const handleLoadExample = (kg: number) => {
    setInput({
      isSixMonthsOrOlder: true,
      weightText: String(kg),
      weightUnit: 'kg',
    });
  };

  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : `/tools/${metadata.slug}`;
  const summary = formatResultSummary(
    metadata.title,
    input,
    validation.result,
    pageUrl,
  );

  const dirty = !inputsEqual(input, baseline);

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
            US OTC MOTRIN® oral suspension by weight
          </p>
        </div>
        {headerActions ? (
          <div className="ml-auto flex shrink-0 items-center justify-end gap-2">
            {headerActions}
          </div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <IbuprofenDosageForm
          input={input}
          errors={validation.errors}
          onChange={setInput}
          onLoadExample={handleLoadExample}
        />

        <IbuprofenDosageResults result={validation.result} />

        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          copyText={summary}
          shareText={summary}
          onReload={handleReload}
          onClear={handleClear}
          clearDisabled={!dirty}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
