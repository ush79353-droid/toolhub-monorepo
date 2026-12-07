import type { ToolPageDetail } from '@/tools/page-detail';
import { PointBuyGuideArticle } from './PointBuyGuideArticle';
import { PB_FAQS, PB_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Build D&D 5e ability scores with the 27-point buy table, racial ASIs, and ability modifiers—educational SRD-style math.',
  asideAriaLabel: 'Interactive Point Buy Calculator 5e',
  tocItems: PB_TOC_ITEMS,
  GuideArticle: PointBuyGuideArticle,
  faqs: PB_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

