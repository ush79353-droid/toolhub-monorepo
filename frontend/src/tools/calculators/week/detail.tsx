import type { ToolPageDetail } from '@/tools/page-detail';
import { WeekGuideArticle } from './WeekGuideArticle';
import { WEEK_FAQS, WEEK_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate the number of complete weeks and remaining days between any two dates.',
  asideAriaLabel: 'Interactive Week Calculator',
  tocItems: WEEK_TOC_ITEMS,
  GuideArticle: WeekGuideArticle,
  faqs: WEEK_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

