import type { ToolPageDetail } from '@/tools/page-detail';
import { PlasticFootprintGuideArticle } from './PlasticFootprintGuideArticle';
import { PLASTIC_FOOTPRINT_FAQS, PLASTIC_FOOTPRINT_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate your yearly and lifetime plastic mass from everyday packaging and disposables.',
  asideAriaLabel: 'Interactive Plastic Footprint Calculator',
  tocItems: PLASTIC_FOOTPRINT_TOC,
  GuideArticle: PlasticFootprintGuideArticle,
  faqs: PLASTIC_FOOTPRINT_FAQS,
  countryRules: null,
};
