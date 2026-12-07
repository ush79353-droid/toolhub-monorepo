import type { ToolPageDetail } from '@/tools/page-detail';
import { AddTimeGuideArticle } from './AddTimeGuideArticle';
import { AT_FAQS, AT_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Add hours, minutes, and seconds together to calculate the total time instantly—normalize large minute/second values and view decimal hours without wrapping at 24 hours.',
  asideAriaLabel: 'Interactive Add Time Calculator',
  tocItems: AT_TOC_ITEMS,
  GuideArticle: AddTimeGuideArticle,
  faqs: AT_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

