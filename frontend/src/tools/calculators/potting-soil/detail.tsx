import type { ToolPageDetail } from '@/tools/page-detail';
import { PottingSoilGuideArticle } from './PottingSoilGuideArticle';
import { POTTING_SOIL_FAQS, POTTING_SOIL_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate potting soil volume for rectangular, round, and flower-pot containers.',
  asideAriaLabel: 'Interactive Potting Soil Calculator',
  tocItems: POTTING_SOIL_TOC,
  GuideArticle: PottingSoilGuideArticle,
  faqs: POTTING_SOIL_FAQS,
  countryRules: null,
};
