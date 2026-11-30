'use client';

import * as React from 'react';
import { Share2, ThumbsDown, ThumbsUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { ToolComponentProps } from '@/tools/types';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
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
    const [copied, setCopied] = React.useState(false);
    const [shared, setShared] = React.useState(false);
    const [canShare, setCanShare] = React.useState(false);
    const [feedback, setFeedback] = React.useState<'yes' | 'no' | null>(null);

    React.useEffect(() => {
      setCanShare(typeof navigator.share === 'function');
    }, []);

    const pageUrl =
      typeof window !== 'undefined'
        ? `${window.location.origin}/tools/${metadata.slug}`
        : `/tools/${metadata.slug}`;

    const handleReload = () => {
      setCopied(false);
      setShared(false);
      setFeedback(null);
    };

    const handleShare = async () => {
      if (canShare) {
        try {
          await navigator.share({
            title: metadata.title,
            text: summary,
            url: pageUrl,
          });
          setShared(true);
          window.setTimeout(() => setShared(false), 2000);
          return;
        } catch {
          /* fall through */
        }
      }
      if (await copyTextToClipboard(pageUrl)) {
        setShared(true);
        window.setTimeout(() => setShared(false), 2000);
      }
    };

    const handleCopy = async () => {
      if (await copyTextToClipboard(summary)) {
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      }
    };

    return (
      <div className={className}>
        {!isEmbed && headerActions ? (
          <div className="mb-3 flex justify-end">{headerActions}</div>
        ) : null}

        <VaccineQueueArchiveForm regionId={regionId} />

        <div className="mt-4 flex flex-wrap gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleShare}
          >
            <Share2 className="mr-1.5 h-4 w-4" />
            {shared ? 'Link copied' : 'Share result'}
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleReload}
          >
            Reload calculator
          </Button>
          <Button type="button" variant="outline" size="sm" disabled>
            Clear all changes
          </Button>
        </div>

        {!isEmbed ? (
          <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
            <span>Did we solve your problem today?</span>
            <Button
              type="button"
              variant={feedback === 'yes' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFeedback('yes')}
            >
              <ThumbsUp className="mr-1 h-4 w-4" />
              Yes
            </Button>
            <Button
              type="button"
              variant={feedback === 'no' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFeedback('no')}
            >
              <ThumbsDown className="mr-1 h-4 w-4" />
              No
            </Button>
            <Button type="button" variant="ghost" size="sm" onClick={handleCopy}>
              {copied ? 'Copied' : 'Copy summary'}
            </Button>
          </div>
        ) : null}
      </div>
    );
  }

  VaccineQueueRegionCalculator.displayName = `VaccineQueueCalculator(${regionId})`;
  return VaccineQueueRegionCalculator;
}
