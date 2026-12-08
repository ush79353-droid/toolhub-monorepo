import type { ToolPageDetail } from '@/tools/page-detail';
import { HeatIndexGuideArticle } from './HeatIndexGuideArticle';
import { HEAT_INDEX_FAQS, HEAT_INDEX_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate feels-like temperature from air temperature plus relative humidity or dew point using NOAA/NWS heat index methodology.',
  asideAriaLabel: 'Interactive Heat Index Calculator',
  tocItems: HEAT_INDEX_TOC_ITEMS,
  GuideArticle: HeatIndexGuideArticle,
  faqs: HEAT_INDEX_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
