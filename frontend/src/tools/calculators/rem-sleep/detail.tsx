import type { ToolPageDetail } from '@/tools/page-detail';
import { RemSleepGuideArticle } from './RemSleepGuideArticle';
import { REM_FAQS, REM_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Schedule wake time and illustrative REM-end markers from bedtime, latency, and average sleep cycles. Educational — not a sleep-stage prediction.',
  asideAriaLabel: 'Interactive REM Sleep Calculator',
  tocItems: REM_TOC_ITEMS,
  GuideArticle: RemSleepGuideArticle,
  faqs: REM_FAQS,
  countryRules: null,
};
