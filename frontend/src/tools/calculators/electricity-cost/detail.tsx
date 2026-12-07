import type { ToolPageDetail } from '@/tools/page-detail';
import { ElectricityCostGuideArticle } from './ElectricityCostGuideArticle';
import { ELECTRICITY_COST_FAQS, ELECTRICITY_COST_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate electricity cost from watts, usage hours, and kWh rates—with daily to yearly projections, multi-appliance schedules, and optional tariffs.',
  asideAriaLabel: 'Interactive Electricity Cost Calculator',
  tocItems: ELECTRICITY_COST_TOC_ITEMS,
  GuideArticle: ElectricityCostGuideArticle,
  faqs: ELECTRICITY_COST_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

