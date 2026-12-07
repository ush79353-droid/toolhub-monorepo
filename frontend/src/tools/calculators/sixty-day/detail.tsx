import type { ToolPageDetail } from '@/tools/page-detail';
import { SixtyDayGuideArticle } from './SixtyDayGuideArticle';
import { SIXTY_DAY_FAQS, SIXTY_DAY_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Find dates 60 days before or after any date, or compare two dates to a 60-day span.',
  asideAriaLabel: 'Interactive 60 Day Calculator',
  tocItems: SIXTY_DAY_TOC_ITEMS,
  GuideArticle: SixtyDayGuideArticle,
  faqs: SIXTY_DAY_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

