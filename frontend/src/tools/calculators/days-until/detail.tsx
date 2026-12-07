import type { ToolPageDetail } from '@/tools/page-detail';
import { DaysUntilGuideArticle } from './DaysUntilGuideArticle';
import { DAYS_UNTIL_FAQS, DAYS_UNTIL_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate how many days remain until a future date using our free Days Until Calculator.',
  asideAriaLabel: 'Interactive Days Until Calculator',
  tocItems: DAYS_UNTIL_TOC_ITEMS,
  GuideArticle: DaysUntilGuideArticle,
  faqs: DAYS_UNTIL_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

