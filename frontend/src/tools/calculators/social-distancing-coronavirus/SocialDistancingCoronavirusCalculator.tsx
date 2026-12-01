'use client';

import * as React from 'react';
import { Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { SocialDistancingCoronavirusForm } from './SocialDistancingCoronavirusForm';
import { buildSocialDistancingNoticeSummary } from './calculation';
import { createDefaultInput } from './types';
import { validateSocialDistancingCoronavirusInput } from './validation';

export function SocialDistancingCoronavirusCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const notice = validateSocialDistancingCoronavirusInput(
    createDefaultInput(),
    metadata.title,
  );
  const summary =
    notice.result.summaryText ||
    buildSocialDistancingNoticeSummary(metadata.title);
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);
  const [canShare, setCanShare] = React.useState(false);

  React.useEffect(() => {
    setCanShare(typeof navigator.share === 'function');
  }, []);

  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : '/tools/' + metadata.slug;

  const handleReload = () => {
    setCopied(false);
    setShared(false);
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
<SocialDistancingCoronavirusForm />
        <CalculatorActionsBar
          toolSlug={typeof metadata !== 'undefined' ? metadata.slug : undefined}
          shareUrl={typeof window !== 'undefined' ? window.location.href : undefined}
          shareTitle={typeof metadata !== 'undefined' ? metadata.title : undefined}
          onReload={handleReload}
          onClear={handleReload}
          clearDisabled={false}
        />
      </div>
    </section>
  );
}
