'use client';

import * as React from 'react';

import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { VaccineQueueArchiveForm } from './VaccineQueueArchiveForm';
import { buildVaccineQueueArchiveSummary } from './calculation';
import { createDefaultInput } from './types';
import { validateVaccineQueueArchiveInput } from './validation';
import type { VaccineQueueRegionId } from './regions';

export function createVaccineQueueCalculator(regionId: VaccineQueueRegionId) {
  function VaccineQueueRegionCalculator({
    metadata,
    className = '',
    presentation = 'default',
    headerActions,
  }: ToolComponentProps) {
    const isEmbed = presentation === 'embed';
    const notice = validateVaccineQueueArchiveInput(
      createDefaultInput(regionId),
      metadata.title,
    );
    const summary =
      notice.result.summaryText ||
      buildVaccineQueueArchiveSummary(regionId, metadata.title);

    const pageUrl =
      typeof window !== 'undefined'
        ? `${window.location.origin}/tools/${metadata.slug}`
        : '/tools/' + metadata.slug;

    const handleReload = () => {
      // Archive notice is static — reload only resets action-bar ephemeral UI.
    };

    return (
    <section
      aria-label={`${metadata.title} calculator panel`}
      className={`overflow-hidden rounded-2xl border border-border bg-white ${
        isEmbed ? 'shadow-sm' : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
    <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
      <h2 className="text-[15px] font-semibold text-accent">Calculator</h2>
      {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
    </div>
      <div className="space-y-4 p-4 sm:p-5">
        <VaccineQueueArchiveForm regionId={regionId} />
        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText={summary}
          copyText={summary}
          onReload={handleReload}
          onClear={handleReload}
          clearDisabled
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
    );
  }

  VaccineQueueRegionCalculator.displayName = `VaccineQueueCalculator(${regionId})`;
  return VaccineQueueRegionCalculator;
}
