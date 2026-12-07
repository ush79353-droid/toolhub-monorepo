import type { ToolPageDetail } from '@/tools/page-detail';
import { AgeDifferenceGuideArticle } from './AgeDifferenceGuideArticle';
import { AD_FAQS, AD_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate the age difference between two people in years, months, and days using their ages or dates of birth—birth years stay approximate by design.',
  asideAriaLabel: 'Interactive Age Difference Calculator',
  tocItems: AD_TOC_ITEMS,
  GuideArticle: AgeDifferenceGuideArticle,
  faqs: AD_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

