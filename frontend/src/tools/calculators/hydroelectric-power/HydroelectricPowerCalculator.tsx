'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { HydroelectricPowerForm } from './HydroelectricPowerForm';
import {
  createDefaultInput,
  createEmptyInput,
  type HydroelectricPowerFieldErrors,
  type HydroelectricPowerInput,
  type HydroelectricPowerResult,
} from './types';
import { validateHydroelectricPowerInput } from './validation';

export function HydroelectricPowerCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const [input, setInput] = React.useState(() => createDefaultInput());
  const [errors, setErrors] = React.useState<HydroelectricPowerFieldErrors>(
    () => validateHydroelectricPowerInput(createDefaultInput()).errors,
  );
  const [result, setResult] = React.useState<HydroelectricPowerResult | null>(
    () => validateHydroelectricPowerInput(createDefaultInput()).result,
  );

  const apply = (next: HydroelectricPowerInput) => {
    const validation = validateHydroelectricPowerInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : `/tools/${metadata.slug}`;

  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        result.interpretation,
        result.disclaimer,
        pageUrl,
      ].join('\n')
    : [`${metadata.title} | Omega Calculators`, pageUrl].join('\n');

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
            Hydro / run-of-river / tidal power & PKR revenue.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>
      <div className="space-y-4 p-4 sm:p-5">
        <HydroelectricPowerForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
        />
        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareText={summary}
          copyText={summary}
          onReload={() => apply(createEmptyInput())}
        />
      </div>
    </section>
  );
}
