import type { ToolPageDetail } from '@/tools/page-detail';
import { PlantSpacingGuideArticle } from './PlantSpacingGuideArticle';
import { PLANT_SPACING_FAQS, PLANT_SPACING_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Count plants for garden grids and hedgerows from spacing and borders.',
  asideAriaLabel: 'Interactive Plant Spacing Calculator',
  tocItems: PLANT_SPACING_TOC,
  GuideArticle: PlantSpacingGuideArticle,
  faqs: PLANT_SPACING_FAQS,
  countryRules: null,
};
