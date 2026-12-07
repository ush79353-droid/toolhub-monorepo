import type { ToolPageDetail } from '@/tools/page-detail';
import { RoofTrussGuideArticle } from './RoofTrussGuideArticle';
import { ROOF_TRUSS_FAQS, ROOF_TRUSS_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate roof truss count and PKR cost, or calculate rafter length from rise or pitch.',
  asideAriaLabel: 'Interactive Roof Truss Calculator',
  tocItems: ROOF_TRUSS_TOC,
  GuideArticle: RoofTrussGuideArticle,
  faqs: ROOF_TRUSS_FAQS,
  countryRules: null,
};
