import type { ToolPageDetail } from '@/tools/page-detail';
import { TimeDifferenceGuideArticle } from './TimeDifferenceGuideArticle';
import { TD_FAQS, TD_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate the difference between two times in hours, minutes, and seconds with this free online Time Difference Calculator.',
  asideAriaLabel: 'Interactive Time Difference Calculator',
  tocItems: TD_TOC_ITEMS,
  GuideArticle: TimeDifferenceGuideArticle,
  faqs: TD_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

