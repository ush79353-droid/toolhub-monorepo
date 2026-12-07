import type { ToolPageDetail } from '@/tools/page-detail';
import { CycleTimeGuideArticle } from './CycleTimeGuideArticle';
import { CYCLE_TIME_FAQS, CYCLE_TIME_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate average production cycle time in simple or weekly modes, compare takt time, estimate capacity and output rate, and analyze multi-period production—without treating pace ratio as OEE.',
  asideAriaLabel: 'Interactive Cycle Time Calculator',
  tocItems: CYCLE_TIME_TOC_ITEMS,
  GuideArticle: CycleTimeGuideArticle,
  faqs: CYCLE_TIME_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

