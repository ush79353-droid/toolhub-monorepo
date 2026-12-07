import type { ToolPageDetail } from '@/tools/page-detail';
import { AdjustedAgeGuideArticle } from './AdjustedAgeGuideArticle';
import { ADJUSTED_AGE_FAQS, ADJUSTED_AGE_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Educational preterm corrected age and 18/22-month milestone dates from gestational age or due date — not a clinical assessment.',
  asideAriaLabel: 'Interactive Adjusted Age Calculator',
  tocItems: ADJUSTED_AGE_TOC_ITEMS,
  GuideArticle: AdjustedAgeGuideArticle,
  faqs: ADJUSTED_AGE_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

