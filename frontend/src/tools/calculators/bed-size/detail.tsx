import type { ToolPageDetail } from '@/tools/page-detail';
import { BedSizeGuideArticle } from './BedSizeGuideArticle';
import { BED_SIZE_FAQS, BED_SIZE_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Find a suitable mattress size from your height, sleeper count, legroom preference, and regional bed charts.',
  asideAriaLabel: 'Interactive Bed Size Calculator',
  tocItems: BED_SIZE_TOC_ITEMS,
  GuideArticle: BedSizeGuideArticle,
  faqs: BED_SIZE_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

