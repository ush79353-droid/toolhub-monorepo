import type { ToolPageDetail } from '@/tools/page-detail';
import { ThirtyMinGuideArticle } from './ThirtyMinGuideArticle';
import { THIRTY_MIN_FAQS, THIRTY_MIN_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Add multiple time durations, mix units, and calculate total time instantly.',
  asideAriaLabel: 'Interactive 30 Min Calculator',
  tocItems: THIRTY_MIN_TOC_ITEMS,
  GuideArticle: ThirtyMinGuideArticle,
  faqs: THIRTY_MIN_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

