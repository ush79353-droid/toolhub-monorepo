import type { ToolPageDetail } from '@/tools/page-detail';
import { GasVsElectricDryerGuideArticle } from './GasVsElectricDryerGuideArticle';
import { DRYER_FAQS, DRYER_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Compare gas and electric dryer operating costs per load, week, month, and year using cycle time, power or measured energy, electricity and natural-gas prices, plus optional long-term and purchase payback estimates.',
  asideAriaLabel: 'Interactive Gas vs Electric Dryer Calculator',
  tocItems: DRYER_TOC_ITEMS,
  GuideArticle: GasVsElectricDryerGuideArticle,
  faqs: DRYER_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

