import type { ToolPageDetail } from '@/tools/page-detail';
import { TimeInBetweenGuideArticle } from './TimeInBetweenGuideArticle';
import { TIB_FAQS, TIB_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Welcome to the Time in Between Calculator, a tool that lets you calculate how much time in between two events there is. Enter two times to find the elapsed duration in hours, minutes, and seconds.',
  asideAriaLabel: 'Interactive time in between calculator',
  tocItems: TIB_TOC_ITEMS,
  GuideArticle: TimeInBetweenGuideArticle,
  faqs: TIB_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
