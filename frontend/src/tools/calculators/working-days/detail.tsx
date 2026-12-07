import type { ToolPageDetail } from '@/tools/page-detail';
import { WorkingDaysGuideArticle } from './WorkingDaysGuideArticle';
import { WORKING_DAYS_FAQS, WORKING_DAYS_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate working days between two dates. Exclude weekends, Sundays, and up to 50 custom holidays.',
  asideAriaLabel: 'Interactive Working Days Calculator',
  tocItems: WORKING_DAYS_TOC_ITEMS,
  GuideArticle: WorkingDaysGuideArticle,
  faqs: WORKING_DAYS_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

