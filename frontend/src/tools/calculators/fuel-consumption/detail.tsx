import type { ToolPageDetail } from '@/tools/page-detail';
import { FuelConsumptionGuideArticle } from './FuelConsumptionGuideArticle';
import { FC_FAQS, FC_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate fuel consumption, fuel economy, and trip fuel costs across L/100 km, km/L, and US or Imperial mpg.',
  asideAriaLabel: 'Interactive Fuel Consumption Calculator',
  tocItems: FC_TOC_ITEMS,
  GuideArticle: FuelConsumptionGuideArticle,
  faqs: FC_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

