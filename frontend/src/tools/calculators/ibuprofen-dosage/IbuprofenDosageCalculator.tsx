'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { IbuprofenDosageForm } from './IbuprofenDosageForm';
import { IbuprofenDosageResults } from './IbuprofenDosageResults';
import {
  createDefaultInput,
  type IbuprofenDosageInput,
} from './types';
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
  const [shared, setShared] = React.useState(false);
  const [canShare, setCanShare] = React.useState(false);

  React.useEffect(() => {
    setCanShare(typeof navigator.share === 'function');
  }, []);

  const validation = React.useMemo(
    () => validateIbuprofenDosageInput(input),
    [input],
  );

  const handleReload = () => {
    setInput(defaults);
    setShared(false);
  };

  const handleClear = () => {
    setInput({
      ...defaults,
      weightText: '',
      isSixMonthsOrOlder: true,
      weightUnit: 'kg',
    });
    setShared(false);
  };

  const handleLoadExample = (kg: number) => {
    setInput({
      isSixMonthsOrOlder: true,
      weightText: String(kg),
      weightUnit: 'kg',
    });
  };

  // Medical privacy: share only the public page URL — never weight or dose.
  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : '/tools/' + metadata.slug;

  const dirty = !inputsEqual(input, baseline);

  return (
    <section
      aria-label={`${metadata.title} calculator panel`}
      className={`overflow-hidden rounded-2xl border border-border bg-white ${
        className
      }`}
    >
      <div className="space-y-4 p-4 sm:p-5">
        {!isEmbed && headerActions ? (
          <div className="flex justify-end">{headerActions}</div>
        ) : null}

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
          shareText={metadata.title}
          copyText={pageUrl}
          onReload={handleReload}
          onClear={handleClear}
          clearDisabled={!dirty}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
