import type { ToolPageDetail } from '@/tools/page-detail';
import { StreamingBitrateGuideArticle } from './StreamingBitrateGuideArticle';
import { SB_FAQS, SB_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate total streaming bitrate, network overhead, and required vs recommended upload speed for Twitch, YouTube Live, and other platforms—with clear suitability guidance.',
  asideAriaLabel: 'Interactive Streaming Bitrate Calculator',
  tocItems: SB_TOC_ITEMS,
  GuideArticle: StreamingBitrateGuideArticle,
  faqs: SB_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

