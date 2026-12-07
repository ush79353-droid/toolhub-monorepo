import type { ToolPageDetail } from '@/tools/page-detail';
import { RainfallGuideArticle } from './RainfallGuideArticle';
import { RF_FAQS, RF_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate theoretical rainfall volume from catchment area and rainfall depth—with length×width or direct area, and multi-unit conversions.',
  asideAriaLabel: 'Interactive Rainfall Calculator',
  tocItems: RF_TOC_ITEMS,
  GuideArticle: RainfallGuideArticle,
  faqs: RF_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

