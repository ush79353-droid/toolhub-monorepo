import type { ToolPageDetail } from '@/tools/page-detail';
import { HowOldWasIGuideArticle } from './HowOldWasIGuideArticle';
import { HOWI_FAQS, HOWI_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Find out how old you were on any past date—years, months, and days, or total months, weeks, or days.',
  asideAriaLabel: 'Interactive How Old Was I Calculator',
  tocItems: HOWI_TOC_ITEMS,
  GuideArticle: HowOldWasIGuideArticle,
  faqs: HOWI_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

