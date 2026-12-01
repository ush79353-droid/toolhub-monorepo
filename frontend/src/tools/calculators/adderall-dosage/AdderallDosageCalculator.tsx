'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { AdderallDosageForm } from './AdderallDosageForm';
import { AdderallDosageResults } from './AdderallDosageResults';
import {
  createDefaultInput,
  createEmptyInput,
  inputsEqual,
  type AdderallDosageFieldErrors,
  type AdderallDosageInput,
  type AdderallDosageResult,
} from './types';
import { validateAdderallDosageInput } from './validation';

function shareText(
  pageUrl: string,
  result: AdderallDosageResult | null,
): string {
  const lines = [
    'Adderall Dosage Calculator | Omega Calculators',
    '',
    'Educational IR label reference and/or prescribed-dose tablet arithmetic — not a prescription.',
  ];
  if (result?.outcome === 'custom_tablet_quantity' && result.tabletQuantity != null) {
    lines.push(
      `Tablet quantity for entered prescribed dose: ${result.tabletQuantity}`,
    );
  } else if (
    result?.outcome === 'label_reference' &&
    result.educationalStartingDoseMg != null
  ) {
    lines.push(
      `Educational IR teaching start shown: ${result.educationalStartingDoseMg} mg (not a prescription).`,
    );
  }
  lines.push(pageUrl);
  return lines.join('\n');
}

export function AdderallDosageCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState(defaults);
  const [input, setInput] = React.useState(defaults);
  const [errors, setErrors] = React.useState<AdderallDosageFieldErrors>({});
  const [result, setResult] = React.useState<AdderallDosageResult | null>(() =>
    validateAdderallDosageInput(defaults).result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const apply = (next: AdderallDosageInput) => {
    const validation = validateAdderallDosageInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(validateAdderallDosageInput(fresh).result);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setErrors({});
    setResult(validateAdderallDosageInput(fresh).result);
    setCopied(false);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : '/tools/' + metadata.slug;
  const summary = shareText(pageUrl, result);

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
        isEmbed
          ? 'shadow-sm'
          : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <div>
          <h2 className="text-[15px] font-semibold text-accent">Calculator</h2>
          <p className="text-xs font-normal text-muted-foreground">
            IR educational charts + prescribed tablet arithmetic (not XR).
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <AdderallDosageForm input={input} errors={errors} onChange={apply} />
        <AdderallDosageResults result={result} />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText="Adderall Dosage Calculator | Omega Calculators"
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

export default AdderallDosageCalculator;
