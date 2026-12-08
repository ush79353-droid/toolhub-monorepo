import type { ToolPageDetail } from '@/tools/page-detail';
import { ElectricityGuideArticle } from './ElectricityGuideArticle';
import { ELECTRICITY_FAQS, ELECTRICITY_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate appliance energy use and electricity cost from power, capacity %, operating time, and your tariff per kWh.',
  asideAriaLabel: 'Interactive Electricity Calculator',
  tocItems: ELECTRICITY_TOC_ITEMS,
  GuideArticle: ElectricityGuideArticle,
  faqs: ELECTRICITY_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
