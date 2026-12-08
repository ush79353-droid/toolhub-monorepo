import type { ToolPageDetail } from '@/tools/page-detail';
import { SoilGuideArticle } from './SoilGuideArticle';
import { SOIL_FAQS, SOIL_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate soil volume, weight, and optional PKR cost from dimensions and density.',
  asideAriaLabel: 'Interactive Soil Calculator',
  tocItems: SOIL_TOC,
  GuideArticle: SoilGuideArticle,
  faqs: SOIL_FAQS,
  countryRules: null,
};
