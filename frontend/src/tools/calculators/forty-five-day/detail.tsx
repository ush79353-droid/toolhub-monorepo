import type { ToolPageDetail } from '@/tools/page-detail';
import { FortyFiveDayGuideArticle } from './FortyFiveDayGuideArticle';
import { FORTY_FIVE_DAY_FAQS, FORTY_FIVE_DAY_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Find dates 45 days before or after any date, or compare two dates to a 45-day span.',
  asideAriaLabel: 'Interactive 45 Day Calculator',
  tocItems: FORTY_FIVE_DAY_TOC_ITEMS,
  GuideArticle: FortyFiveDayGuideArticle,
  faqs: FORTY_FIVE_DAY_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

