import type { ToolPageDetail } from '@/tools/page-detail';
import { AddingHoursAndMinutesGuideArticle } from './AddingHoursAndMinutesGuideArticle';
import {
  ADDING_HOURS_MINUTES_FAQS,
  ADDING_HOURS_MINUTES_TOC_ITEMS,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Add up to 20 hour-and-minute durations and get a total that never wraps at 24 hours.',
  asideAriaLabel: 'Interactive Adding Hours and Minutes Calculator',
  tocItems: ADDING_HOURS_MINUTES_TOC_ITEMS,
  GuideArticle: AddingHoursAndMinutesGuideArticle,
  faqs: ADDING_HOURS_MINUTES_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

