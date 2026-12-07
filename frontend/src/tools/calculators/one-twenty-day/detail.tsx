import type { ToolPageDetail } from '@/tools/page-detail';
import { OneTwentyDayGuideArticle } from './OneTwentyDayGuideArticle';
import { ONE_TWENTY_DAY_FAQS, ONE_TWENTY_DAY_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Find the date 120 days before or after any date, with inclusive or exclusive calendar counting.',
  asideAriaLabel: 'Interactive 120 Day Calculator',
  tocItems: ONE_TWENTY_DAY_TOC_ITEMS,
  GuideArticle: OneTwentyDayGuideArticle,
  faqs: ONE_TWENTY_DAY_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

