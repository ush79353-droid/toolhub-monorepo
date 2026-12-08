import type { ToolPageDetail } from '@/tools/page-detail';
import { SleepGuideArticle } from './SleepGuideArticle';
import { SLEEP_FAQS, SLEEP_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Use this calculator to determine when to go to bed or get up to wake up refreshed between sleep cycles. Click Settings to change sleep cycle length or the time you take to fall asleep for your specific situation.',
  asideAriaLabel: 'Interactive sleep calculator',
  tocItems: SLEEP_TOC_ITEMS,
  GuideArticle: SleepGuideArticle,
  faqs: SLEEP_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
