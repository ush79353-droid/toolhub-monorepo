import type { ToolPageDetail } from '@/tools/page-detail';
import { ReadingSpeedGuideArticle } from './ReadingSpeedGuideArticle';
import { RS_FAQS, RS_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Measure reading speed from a timed sample and estimate daily pages or words and books per year.',
  asideAriaLabel: 'Interactive Reading Speed Calculator',
  tocItems: RS_TOC_ITEMS,
  GuideArticle: ReadingSpeedGuideArticle,
  faqs: RS_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

