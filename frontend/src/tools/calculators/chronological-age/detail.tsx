import type { ToolPageDetail } from '@/tools/page-detail';
import { ChronologicalAgeGuideArticle } from './ChronologicalAgeGuideArticle';
import { CHR_FAQS, CHR_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate your exact chronological age in years, months, and days using your date of birth and a selected comparison date.',
  asideAriaLabel: 'Interactive Chronological Age Calculator',
  tocItems: CHR_TOC_ITEMS,
  GuideArticle: ChronologicalAgeGuideArticle,
  faqs: CHR_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

