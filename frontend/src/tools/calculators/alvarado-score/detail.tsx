import type { ToolPageDetail } from '@/tools/page-detail';
import { AlvaradoScoreGuideArticle } from './AlvaradoScoreGuideArticle';
import { ALVARADO_FAQS, ALVARADO_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Educational Alvarado (MANTRELS) appendicitis score from signs, symptoms, and labs — not a diagnosis.',
  asideAriaLabel: 'Interactive Alvarado Score Calculator',
  tocItems: ALVARADO_TOC_ITEMS,
  GuideArticle: AlvaradoScoreGuideArticle,
  faqs: ALVARADO_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

