'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { DISCLAIMER, formatResultSummary } from './calculation';
import {
  AquariumDetailsModule,
  AquariumPropertiesModule,
  DensityModule,
  GlassDeflectionModule,
  WeightModule,
} from './AquariumGlassModules';
import {
  createBlankInput,
  createDefaultInput,
  type AquariumGlassInput,
  type AquariumGlassResult,
  type FieldErrors,
} from './types';
import {
  clearAquariumGlass,
  evaluateAquariumGlass,
  resetAquariumGlass,
} from './validation';

export function AquariumGlassThicknessCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const [input, setInput] = React.useState<AquariumGlassInput>(() =>
    createDefaultInput(),
  );
  const [errors, setErrors] = React.useState<FieldErrors>({});
  const [result, setResult] = React.useState<AquariumGlassResult | null>(null);

  const run = () => {
    const e = evaluateAquariumGlass(input);
    setErrors(e.errors);
    setResult(e.result);
  };

  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary = result
    ? formatResultSummary(result, pageUrl)
    : metadata.title;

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
          <h2 className="text-[15px] font-semibold text-accent">
            Aquarium Glass Thickness
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Preliminary plate-theory estimates · volume &amp; weight
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-6 p-4 sm:p-5">
        <p className="rounded-lg border border-amber-500/30 bg-amber-50 px-3 py-2 text-xs leading-relaxed text-amber-950">
          Aquarium glass thickness is an important safety consideration. Always
          verify recommendations against engineering standards and your actual
          construction details.
        </p>

        <AquariumDetailsModule
          input={input}
          errors={errors}
          onChange={(next) => {
            setInput(next);
            if (result) setResult(null);
          }}
          onCalculate={run}
          onClear={() => {
            setInput(clearAquariumGlass());
            setErrors({});
            setResult(null);
          }}
          onReset={() => {
            setInput(resetAquariumGlass());
            setErrors({});
            setResult(null);
          }}
        />

        <AquariumPropertiesModule result={result} />

        <GlassDeflectionModule
          result={result}
          open={input.deflectionOpen}
          onToggle={(open) => setInput({ ...input, deflectionOpen: open })}
        />

        <DensityModule
          input={input}
          errors={errors}
          open={input.densitiesOpen}
          onChange={(next) => {
            setInput(next);
            if (result) setResult(null);
          }}
          onToggle={(open) => setInput({ ...input, densitiesOpen: open })}
        />

        <WeightModule result={result} />

        {result?.warnings.length ? (
          <div className="rounded-lg border border-border bg-muted/40 px-3 py-2 text-xs leading-relaxed text-muted-foreground">
            <p className="font-medium text-accent">Engineering notices</p>
            <ul className="mt-1 list-disc space-y-1 pl-4">
              {result.warnings.slice(0, 6).map((w) => (
                <li key={w.slice(0, 48)}>{w}</li>
              ))}
            </ul>
          </div>
        ) : (
          <p className="text-xs leading-relaxed text-muted-foreground">
            {DISCLAIMER}
          </p>
        )}

        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText={summary}
          copyText={summary}
          onReload={() => {
            setInput(createDefaultInput());
            setErrors({});
            setResult(null);
          }}
          onClear={() => {
            setInput(createBlankInput());
            setErrors({});
            setResult(null);
          }}
          clearDisabled={false}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
