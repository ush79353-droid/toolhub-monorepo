import type { ToolPageDetail } from '@/tools/page-detail';
import { WakeUpGuideArticle } from './WakeUpGuideArticle';
import { WU_FAQS, WU_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Find wake times from bedtime or bedtimes from a target wake using average sleep cycles (default 90 min). Educational — not stage monitoring.',
  asideAriaLabel: 'Interactive Wake Up Calculator',
  tocItems: WU_TOC_ITEMS,
  GuideArticle: WakeUpGuideArticle,
  faqs: WU_FAQS,
  countryRules: null,
};
