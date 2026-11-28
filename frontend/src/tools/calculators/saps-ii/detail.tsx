import type { ToolPageDetail } from '@/tools/page-detail';
import { SapsIiGuideArticle } from './SapsIiGuideArticle';
import { SAPS_II_FAQS, SAPS_II_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate ICU severity with the Simplified Acute Physiology Score II (SAPS II) and Le Gall mortality equation.',
  asideAriaLabel: 'Interactive SAPS II calculator',
  tocItems: SAPS_II_TOC_ITEMS,
  GuideArticle: SapsIiGuideArticle,
  faqs: SAPS_II_FAQS,
  countryRules: null,
};
