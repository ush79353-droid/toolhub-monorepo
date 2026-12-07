import type { ToolPageDetail } from '@/tools/page-detail';
import { BdpGuideArticle } from './BdpGuideArticle';
import { BDP_FAQS, BDP_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate bandwidth-delay product from link rate and RTT—with SI decimal bit/byte units for TCP window and path capacity planning.',
  asideAriaLabel: 'Interactive Bandwidth Delay Product Calculator',
  tocItems: BDP_TOC_ITEMS,
  GuideArticle: BdpGuideArticle,
  faqs: BDP_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

