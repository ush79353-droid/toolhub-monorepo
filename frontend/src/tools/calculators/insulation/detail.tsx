import type { ToolPageDetail } from '@/tools/page-detail';
import { InsulationGuideArticle } from './InsulationGuideArticle';
import { INSULATION_FAQS, INSULATION_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate total R-value / RSI for layered wall materials. Educational estimate only.',
  asideAriaLabel: 'Interactive Insulation Calculator',
  tocItems: INSULATION_TOC,
  GuideArticle: InsulationGuideArticle,
  faqs: INSULATION_FAQS,
  countryRules: null,
};
