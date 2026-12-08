import type { ToolPageDetail } from '@/tools/page-detail';
import { VeganFootprintGuideArticle } from './VeganFootprintGuideArticle';
import { VEGAN_FOOTPRINT_FAQS, VEGAN_FOOTPRINT_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate illustrative animal, carbon, land, grain, and water savings from vegan days.',
  asideAriaLabel: 'Interactive Vegan Footprint Calculator',
  tocItems: VEGAN_FOOTPRINT_TOC,
  GuideArticle: VeganFootprintGuideArticle,
  faqs: VEGAN_FOOTPRINT_FAQS,
  countryRules: null,
};
