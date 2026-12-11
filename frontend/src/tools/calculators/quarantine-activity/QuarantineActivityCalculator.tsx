'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { QuarantineActivityForm } from './QuarantineActivityForm';
import { formatResultSummary } from './calculation';
import {
  createDefaultInput,
  createEmptyInput,
  inputsEqual,
  type QuarantineActivityFieldErrors,
  type QuarantineActivityInput,
  type QuarantineActivityResult,
} from './types';
import { validateQuarantineActivityInput } from './validation';

export function QuarantineActivityCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createDefaultInput();
  const [baseline, setBaseline] = React.useState(initial);
  const [input, setInput] = React.useState(initial);
  const [errors, setErrors] = React.useState<QuarantineActivityFieldErrors>({});
  const [result, setResult] = React.useState<QuarantineActivityResult | null>(
    () => validateQuarantineActivityInput(initial).result,
  );
  const [openPersonal, setOpenPersonal] = React.useState(true);
  const [openActivity, setOpenActivity] = React.useState(true);
  const [openRemoved, setOpenRemoved] = React.useState(true);
  const [openAdded, setOpenAdded] = React.useState(true);

  const apply = (next: QuarantineActivityInput) => {
    const v = validateQuarantineActivityInput(next);
    setInput(next);
    setErrors(v.errors);
    setResult(v.result);
  };

  const reload = () => {
    const fresh = createDefaultInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(validateQuarantineActivityInput(fresh).result);
  };

  const clear = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setErrors({});
    setResult(validateQuarantineActivityInput(fresh).result);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary = formatResultSummary(metadata.title, input, result, pageUrl);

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
            Quarantine activity level and maintenance calories (educational).
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <QuarantineActivityForm
          input={input}
          errors={errors}
          result={result}
          openPersonal={openPersonal}
          openActivity={openActivity}
          openRemoved={openRemoved}
          openAdded={openAdded}
          onTogglePersonal={() => setOpenPersonal((v) => !v)}
          onToggleActivity={() => setOpenActivity((v) => !v)}
          onToggleRemoved={() => setOpenRemoved((v) => !v)}
          onToggleAdded={() => setOpenAdded((v) => !v)}
          onChange={apply}
        />

        
        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          copyText={summary}
          shareText={summary}
          onReload={reload}
          onClear={reload}
          clearDisabled={inputsEqual(input, baseline)}
        />
      </div>
    </section>
  );
}
