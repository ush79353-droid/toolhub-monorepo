'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { MaintenanceCalorieForm } from './MaintenanceCalorieForm';
import {
  createDefaultInput,
  createEmptyInput,
  inputsEqual,
  type MaintenanceCalorieFieldErrors,
  type MaintenanceCalorieInput,
  type MaintenanceCalorieResult,
} from './types';
import { validateMaintenanceCalorieInput } from './validation';

export function MaintenanceCalorieCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState(defaults);
  const [input, setInput] = React.useState<MaintenanceCalorieInput>(defaults);
  const [errors, setErrors] = React.useState<MaintenanceCalorieFieldErrors>({});
  const [result, setResult] = React.useState<MaintenanceCalorieResult | null>(
    null,
  );
  const [shared, setShared] = React.useState(false);

  const recompute = (next: MaintenanceCalorieInput) => {
    const coreReady =
      next.heightValue.trim() !== '' &&
      next.weightValue.trim() !== '' &&
      next.ageYears.trim() !== '';
    if (!coreReady) {
      setErrors({});
      setResult(null);
      return;
    }
    const validation = validateMaintenanceCalorieInput(next);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleChange = (next: MaintenanceCalorieInput) => {
    setInput(next);
    recompute(next);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const handleClear = () => {
    setInput(createEmptyInput());
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : '/tools/' + metadata.slug;

  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Maintenance: ${result.formattedMaintenance} ${result.energyUnit}/day`,
        `PAL ${result.pal} (${result.activityLabel})`,
        result.disclaimer,
        '',
        `Calculator: ${pageUrl}`,
      ].join('\n')
    : '';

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
            Mifflin–St Jeor maintenance calories with optional macros and goals.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <MaintenanceCalorieForm
          input={input}
          errors={errors}
          result={result}
          onChange={handleChange}
        />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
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
