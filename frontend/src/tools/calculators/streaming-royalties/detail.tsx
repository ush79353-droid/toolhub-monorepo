import type { ToolPageDetail } from '@/tools/page-detail';
import { StreamingRoyaltiesGuideArticle } from './StreamingRoyaltiesGuideArticle';
import { SR_FAQS, SR_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate monthly streaming royalties from listening time and platform assumptions—illustrative rates, not guaranteed pay.',
  asideAriaLabel: "Interactive Streaming Services' Royalties Calculator",
  tocItems: SR_TOC_ITEMS,
  GuideArticle: StreamingRoyaltiesGuideArticle,
  faqs: SR_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

