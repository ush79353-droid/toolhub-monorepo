import type { ToolPageDetail } from '@/tools/page-detail';
import { ApplianceWattageGuideArticle } from './ApplianceWattageGuideArticle';
import {
  APPLIANCE_WATTAGE_FAQS,
  APPLIANCE_WATTAGE_TOC_ITEMS,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate watts, daily and monthly kWh, and operating cost for up to 10 household appliances with duty cycle and tariff settings.',
  asideAriaLabel: 'Interactive Appliance Wattage Calculator',
  tocItems: APPLIANCE_WATTAGE_TOC_ITEMS,
  GuideArticle: ApplianceWattageGuideArticle,
  faqs: APPLIANCE_WATTAGE_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

