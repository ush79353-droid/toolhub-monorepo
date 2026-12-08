'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { DISCLAIMER } from './calculation';
import {
  ChildHeightModule,
  HeightConverterModule,
  ParentHeightModule,
} from './HeightModules';
import {
  createBlankChildInput,
  createBlankParentInput,
  createDefaultChildInput,
  createDefaultConverterMetric,
  createDefaultConverterUs,
  createDefaultParentInput,
  type ChildFieldErrors,
  type ChildHeightInput,
  type ChildHeightResult,
  type ConverterMetricErrors,
  type ConverterMetricInput,
  type ConverterMetricResult,
  type ConverterUsErrors,
  type ConverterUsInput,
  type ConverterUsResult,
  type ParentFieldErrors,
  type ParentHeightInput,
  type ParentHeightResult,
  type UnitSystem,
} from './types';
import {
  evaluateChildHeight,
  evaluateConverterMetric,
  evaluateConverterUs,
  evaluateParentHeight,
  switchChildUnitSystem,
  switchParentUnitSystem,
} from './validation';

export function HeightCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';

  const [child, setChild] = React.useState<ChildHeightInput>(() =>
    createDefaultChildInput(),
  );
  const [childErr, setChildErr] = React.useState<ChildFieldErrors>({});
  const [childRes, setChildRes] = React.useState<ChildHeightResult | null>(
    null,
  );

  const [parent, setParent] = React.useState<ParentHeightInput>(() =>
    createDefaultParentInput(),
  );
  const [parentErr, setParentErr] = React.useState<ParentFieldErrors>({});
  const [parentRes, setParentRes] = React.useState<ParentHeightResult | null>(
    null,
  );

  const [us, setUs] = React.useState<ConverterUsInput>(() =>
    createDefaultConverterUs(),
  );
  const [metric, setMetric] = React.useState<ConverterMetricInput>(() =>
    createDefaultConverterMetric(),
  );
  const [usErr, setUsErr] = React.useState<ConverterUsErrors>({});
  const [metricErr, setMetricErr] = React.useState<ConverterMetricErrors>({});
  const [usRes, setUsRes] = React.useState<ConverterUsResult | null>(null);
  const [metricRes, setMetricRes] =
    React.useState<ConverterMetricResult | null>(null);

  const runChild = () => {
    const e = evaluateChildHeight(child);
    setChildErr(e.errors);
    setChildRes(e.result);
  };
  const clearChild = () => {
    setChild(createBlankChildInput());
    setChildErr({});
    setChildRes(null);
  };
  const onChildUnits = (v: UnitSystem) => {
    setChild(switchChildUnitSystem(child, v));
    setChildRes(null);
  };

  const runParent = () => {
    const e = evaluateParentHeight(parent);
    setParentErr(e.errors);
    setParentRes(e.result);
  };
  const clearParent = () => {
    setParent(createBlankParentInput());
    setParentErr({});
    setParentRes(null);
  };
  const onParentUnits = (v: UnitSystem) => {
    setParent(switchParentUnitSystem(parent, v));
    setParentRes(null);
  };

  const runUs = () => {
    const e = evaluateConverterUs(us);
    setUsErr(e.errors);
    setUsRes(e.result);
  };
  const runMetric = () => {
    const e = evaluateConverterMetric(metric);
    setMetricErr(e.errors);
    setMetricRes(e.result);
  };

  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const shareParts = [
    childRes?.summaryText,
    parentRes?.summaryText,
    usRes ? `US→metric: ${usRes.display}` : null,
    metricRes ? `Metric→US: ${metricRes.display}` : null,
  ].filter(Boolean);
  const summary = shareParts.length
    ? [...shareParts, pageUrl].join('\n')
    : metadata.title;
  const copyText = childRes?.summaryText ?? parentRes?.summaryText ?? '';

  const handleReload = () => {
    setChild(createDefaultChildInput());
    setChildErr({});
    setChildRes(null);
    setParent(createDefaultParentInput());
    setParentErr({});
    setParentRes(null);
    setUs(createDefaultConverterUs());
    setMetric(createDefaultConverterMetric());
    setUsErr({});
    setMetricErr({});
    setUsRes(null);
    setMetricRes(null);
  };

  const handleClearAll = () => {
    clearChild();
    clearParent();
    setUs(createDefaultConverterUs());
    setMetric(createDefaultConverterMetric());
    setUsErr({});
    setMetricErr({});
    setUsRes(null);
    setMetricRes(null);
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
          <h2 className="text-[15px] font-semibold text-accent">
            Height Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Mid-parental prediction · unit converter
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-8 p-4 sm:p-5">
        <ChildHeightModule
          input={child}
          errors={childErr}
          result={childRes}
          onChange={(next) => {
            setChild(next);
            if (childRes) setChildRes(null);
          }}
          onUnitSystem={onChildUnits}
          onCalculate={runChild}
          onClear={clearChild}
        />
        <ParentHeightModule
          input={parent}
          errors={parentErr}
          result={parentRes}
          onChange={(next) => {
            setParent(next);
            if (parentRes) setParentRes(null);
          }}
          onUnitSystem={onParentUnits}
          onCalculate={runParent}
          onClear={clearParent}
        />
        <HeightConverterModule
          us={us}
          metric={metric}
          usErrors={usErr}
          metricErrors={metricErr}
          usResult={usRes}
          metricResult={metricRes}
          onUsChange={(next) => {
            setUs(next);
            if (usRes) setUsRes(null);
          }}
          onMetricChange={(next) => {
            setMetric(next);
            if (metricRes) setMetricRes(null);
          }}
          onConvertUs={runUs}
          onConvertMetric={runMetric}
          onClearUs={() => {
            setUs(createDefaultConverterUs());
            setUsErr({});
            setUsRes(null);
          }}
          onClearMetric={() => {
            setMetric(createDefaultConverterMetric());
            setMetricErr({});
            setMetricRes(null);
          }}
        />
        <p className="text-xs leading-relaxed text-muted-foreground">
          {DISCLAIMER}
        </p>
        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText={summary}
          copyText={copyText || summary}
          onReload={handleReload}
          onClear={handleClearAll}
          clearDisabled={false}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
