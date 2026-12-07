import type { ToolPageDetail } from '@/tools/page-detail';
import { NumberOfDaysGuideArticle } from './NumberOfDaysGuideArticle';
import { NOD_FAQS, NOD_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate the number of days between two dates—calendar days, business days, and inclusive or exclusive counting—with Omega’s free Number of Days Calculator.',
  asideAriaLabel: 'Interactive Number of Days Calculator',
  tocItems: NOD_TOC_ITEMS,
  GuideArticle: NumberOfDaysGuideArticle,
  faqs: NOD_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

