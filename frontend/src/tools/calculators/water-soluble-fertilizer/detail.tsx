import type { ToolPageDetail } from '@/tools/page-detail';
import { WaterSolubleFertilizerGuideArticle } from './WaterSolubleFertilizerGuideArticle';
import {
  WATER_SOLUBLE_FERTILIZER_FAQS,
  WATER_SOLUBLE_FERTILIZER_TOC,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert N-P-K labels to elemental nutrients and dose water-soluble fertilizer.',
  asideAriaLabel: 'Interactive Water Soluble Fertilizer Calculator',
  tocItems: WATER_SOLUBLE_FERTILIZER_TOC,
  GuideArticle: WaterSolubleFertilizerGuideArticle,
  faqs: WATER_SOLUBLE_FERTILIZER_FAQS,
  countryRules: null,
};
