import type { ToolPageDetail } from '@/tools/page-detail';
import { BalloonArchGuideArticle } from './BalloonArchGuideArticle';
import { BALLOON_ARCH_FAQS, BALLOON_ARCH_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate balloon arch length, balloon quantity for regular or clustered designs, extra spares, packs, and decoration costs.',
  asideAriaLabel: 'Interactive Balloon Arch Calculator',
  tocItems: BALLOON_ARCH_TOC_ITEMS,
  GuideArticle: BalloonArchGuideArticle,
  faqs: BALLOON_ARCH_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

