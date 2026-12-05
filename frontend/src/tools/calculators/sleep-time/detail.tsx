import type { ToolPageDetail } from '@/tools/page-detail';
import { SleepTimeGuideArticle } from './SleepTimeGuideArticle';
import { ST_FAQS, ST_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Find bedtimes from your target wake time using average sleep cycles (default 90 min) and fall-asleep latency. Educational schedule — not stage monitoring.',
  asideAriaLabel: 'Interactive Sleep Time Calculator',
  tocItems: ST_TOC_ITEMS,
  GuideArticle: SleepTimeGuideArticle,
  faqs: ST_FAQS,
  countryRules: null,
};
