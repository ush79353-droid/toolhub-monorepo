import type { ToolPageDetail } from '@/tools/page-detail';
import { DaysOldGuideArticle } from './DaysOldGuideArticle';
import { DAYS_OLD_FAQS, DAYS_OLD_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate how many days old you are using your date of birth and current date.',
  asideAriaLabel: 'Interactive Days Old Calculator',
  tocItems: DAYS_OLD_TOC_ITEMS,
  GuideArticle: DaysOldGuideArticle,
  faqs: DAYS_OLD_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

