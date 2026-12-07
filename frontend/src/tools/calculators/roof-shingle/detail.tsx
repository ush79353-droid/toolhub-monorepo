import type { ToolPageDetail } from '@/tools/page-detail';
import { RoofShingleGuideArticle } from './RoofShingleGuideArticle';
import { ROOF_SHINGLE_FAQS, ROOF_SHINGLE_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate roof shingle area, squares, and bundles from footprint dimensions and pitch.',
  asideAriaLabel: 'Interactive Roof Shingle Calculator',
  tocItems: ROOF_SHINGLE_TOC,
  GuideArticle: RoofShingleGuideArticle,
  faqs: ROOF_SHINGLE_FAQS,
  countryRules: null,
};
