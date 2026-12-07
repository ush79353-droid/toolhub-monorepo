import type { ToolPageDetail } from '@/tools/page-detail';
import { BusinessDaysGuideArticle } from './BusinessDaysGuideArticle';
import { BIZ_FAQS, BIZ_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate the number of working days between two dates. Exclude weekends, Sundays, and custom holidays to determine your actual business days.',
  asideAriaLabel: 'Interactive Business Days Calculator',
  tocItems: BIZ_TOC_ITEMS,
  GuideArticle: BusinessDaysGuideArticle,
  faqs: BIZ_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

