import type { ToolPageDetail } from '@/tools/page-detail';
import { MeatFootprintGuideArticle } from './MeatFootprintGuideArticle';
import { MEAT_FOOTPRINT_FAQS, MEAT_FOOTPRINT_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate CO₂e, water, land, feed, and protein from weekly meat servings.',
  asideAriaLabel: 'Interactive Meat Footprint Calculator',
  tocItems: MEAT_FOOTPRINT_TOC,
  GuideArticle: MeatFootprintGuideArticle,
  faqs: MEAT_FOOTPRINT_FAQS,
  countryRules: null,
};
