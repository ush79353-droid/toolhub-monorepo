import type { ToolPageDetail } from '@/tools/page-detail';
import { ReadingTimeGuideArticle } from './ReadingTimeGuideArticle';
import { RT_FAQS, RT_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate how long a book takes to read and how many days you need at your daily pace.',
  asideAriaLabel: 'Interactive Reading Time Calculator',
  tocItems: RT_TOC_ITEMS,
  GuideArticle: ReadingTimeGuideArticle,
  faqs: RT_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

