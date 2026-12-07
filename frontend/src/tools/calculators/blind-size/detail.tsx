import type { ToolPageDetail } from '@/tools/page-detail';
import { BlindSizeGuideArticle } from './BlindSizeGuideArticle';
import { BLIND_SIZE_FAQS, BLIND_SIZE_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Measure windows in three places and calculate inside- or outside-mount blind ordering dimensions with clear deduction handling.',
  asideAriaLabel: 'Interactive Blind Size Calculator',
  tocItems: BLIND_SIZE_TOC_ITEMS,
  GuideArticle: BlindSizeGuideArticle,
  faqs: BLIND_SIZE_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

