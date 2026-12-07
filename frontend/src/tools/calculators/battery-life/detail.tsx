import type { ToolPageDetail } from '@/tools/page-detail';
import { BatteryLifeGuideArticle } from './BatteryLifeGuideArticle';
import { BL_FAQS, BL_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate how long a battery will last from capacity, discharge safety, and device load—continuous or awake/sleep, current draw or wattage.',
  asideAriaLabel: 'Interactive Battery Life Calculator',
  tocItems: BL_TOC_ITEMS,
  GuideArticle: BatteryLifeGuideArticle,
  faqs: BL_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

