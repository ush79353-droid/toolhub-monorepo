import type { ToolPageDetail } from '@/tools/page-detail';
import { HotTubCostGuideArticle } from './HotTubCostGuideArticle';
import { HOT_TUB_FAQS, HOT_TUB_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate hot tub electricity use and running costs per day, month, or year—with optional heater heat-up math, pumps, jets, standby, peak/off-peak rates, and savings comparisons.',
  asideAriaLabel: 'Interactive Hot Tub Cost Calculator',
  tocItems: HOT_TUB_TOC_ITEMS,
  GuideArticle: HotTubCostGuideArticle,
  faqs: HOT_TUB_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

