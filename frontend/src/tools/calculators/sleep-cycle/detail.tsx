import type { ToolPageDetail } from '@/tools/page-detail';
import { SleepCycleGuideArticle } from './SleepCycleGuideArticle';
import { SC_FAQS, SC_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Suggest bedtimes or wake times from average sleep cycles (default 90 min) and fall-asleep latency. Educational schedule — not stage monitoring.',
  asideAriaLabel: 'Interactive Sleep Cycle Calculator',
  tocItems: SC_TOC_ITEMS,
  GuideArticle: SleepCycleGuideArticle,
  faqs: SC_FAQS,
  countryRules: null,
};
