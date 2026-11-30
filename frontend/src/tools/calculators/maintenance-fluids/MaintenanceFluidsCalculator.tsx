'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { MaintenanceFluidsForm } from './MaintenanceFluidsForm';
import {
  createDefaultInput,
  createEmptyInput,
  inputsEqual,
  type MaintenanceFluidsFieldErrors,
  type MaintenanceFluidsInput,
  type MaintenanceFluidsResult,
} from './types';
import { validateMaintenanceFluidsInput } from './validation';

export function MaintenanceFluidsCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createDefaultInput();
  const initialValidation = validateMaintenanceFluidsInput(initial);
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<MaintenanceFluidsFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<MaintenanceFluidsResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const apply = (next: MaintenanceFluidsInput) => {
    const validation = validateMaintenanceFluidsInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    const validation = validateMaintenanceFluidsInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    const fresh = createEmptyInput();
    const validation = validateMaintenanceFluidsInput(fresh);
    setInput(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setCopied(false);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : '/tools/' + metadata.slug;

  const summary = [
    'Maintenance Fluids Calculator (Holliday–Segar / 4–2–1)',
    '',
    result
      ? [
          `Weight: ${result.weightKg.toFixed(2)} kg`,
          `Daily: ${result.dailyMl} ml/24h`,
          `Flow (4–2–1): ${result.hourly421Ml} ml/h`,
          `Bolus (20 mL/kg educational): ${result.bolus20MlPerKg} ml`,
        ].join('\n')
      : '',
    pageUrl,
    '',
    'Omega Calculators — educational only',
  ].join('\n');

  return (
    <div className={className}>
      {!isEmbed && headerActions ? (
        <div className="mb-3 flex justify-end">{headerActions}</div>
      ) : null}

      <MaintenanceFluidsForm
        input={input}
        errors={errors}
        result={result}
        onChange={apply}
      />

            <CalculatorActionsBar
        toolSlug={metadata.slug}
        shareUrl={pageUrl}
        shareTitle={metadata.title}
        shareText={metadata.title}
        copyText={summary}
        onReload={handleReload}
        onClear={handleClear}
        clearDisabled={!dirty && !copied}
        feedbackStorageKey={`tool-feedback:${metadata.slug}`}
      />
    </div>
  );
}
