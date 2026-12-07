import type { ToolPageDetail } from '@/tools/page-detail';
import { DaysUntilFallGuideArticle } from './DaysUntilFallGuideArticle';
import { DAYS_UNTIL_FALL_FAQS, DAYS_UNTIL_FALL_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate how many days, hours, minutes, and seconds remain until the next fall season with our free Days Until Fall Calculator.',
  asideAriaLabel: 'Interactive Days Until Fall Calculator',
  tocItems: DAYS_UNTIL_FALL_TOC_ITEMS,
  GuideArticle: DaysUntilFallGuideArticle,
  faqs: DAYS_UNTIL_FALL_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

