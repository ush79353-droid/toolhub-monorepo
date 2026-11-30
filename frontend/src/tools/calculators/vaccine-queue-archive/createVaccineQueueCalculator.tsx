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
      <div className={className}>
        {!isEmbed && headerActions ? (
          <div className="mb-3 flex justify-end">{headerActions}</div>
        ) : null}

        <VaccineQueueArchiveForm regionId={regionId} />

        <div className="mt-4">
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
      </div>
    );
  }

  VaccineQueueRegionCalculator.displayName = `VaccineQueueCalculator(${regionId})`;
  return VaccineQueueRegionCalculator;
}
