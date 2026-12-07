import type { ToolPageDetail } from '@/tools/page-detail';
import { TimeUntilGuideArticle } from './TimeUntilGuideArticle';
import { TIME_UNTIL_FAQS, TIME_UNTIL_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate exactly how much time remains until any date or event—days, hours, minutes, and seconds.',
  asideAriaLabel: 'Interactive Time Until Calculator',
  tocItems: TIME_UNTIL_TOC_ITEMS,
  GuideArticle: TimeUntilGuideArticle,
  faqs: TIME_UNTIL_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

