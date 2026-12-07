import type { ToolPageDetail } from '@/tools/page-detail';
import { FuelMileageGuideArticle } from './FuelMileageGuideArticle';
import { FM_FAQS, FM_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate fuel mileage from distance traveled and fuel used—convert km/L, MPG, and L/100 km.',
  asideAriaLabel: 'Interactive Fuel Mileage Calculator',
  tocItems: FM_TOC_ITEMS,
  GuideArticle: FuelMileageGuideArticle,
  faqs: FM_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

