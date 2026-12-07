import type { ToolPageDetail } from '@/tools/page-detail';
import { FertilizerGuideArticle } from './FertilizerGuideArticle';
import { FERTILIZER_FAQS, FERTILIZER_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate fertilizer kilograms from N-P-K label and target nitrogen rate.',
  asideAriaLabel: 'Interactive Fertilizer Calculator',
  tocItems: FERTILIZER_TOC,
  GuideArticle: FertilizerGuideArticle,
  faqs: FERTILIZER_FAQS,
  countryRules: null,
};
