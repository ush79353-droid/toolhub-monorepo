import type { ToolPageDetail } from '@/tools/page-detail';
import { AddMinutesGuideArticle } from './AddMinutesGuideArticle';
import { ADD_MINUTES_FAQS, ADD_MINUTES_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Add or subtract up to 20 time values and display the total in seconds, minutes, hours, or days.',
  asideAriaLabel: 'Interactive Add Minutes Calculator',
  tocItems: ADD_MINUTES_TOC_ITEMS,
  GuideArticle: AddMinutesGuideArticle,
  faqs: ADD_MINUTES_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

